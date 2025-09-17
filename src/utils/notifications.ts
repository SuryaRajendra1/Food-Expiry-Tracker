import { supabase } from '../lib/supabase';
import { differenceInDays, parseISO } from 'date-fns';

interface NotificationPermissionResult {
  granted: boolean;
  error?: string;
}

export class NotificationService {
  static async requestPermission(): Promise<NotificationPermissionResult> {
    if (!('Notification' in window)) {
      return { granted: false, error: 'Notifications not supported' };
    }

    if (Notification.permission === 'granted') {
      return { granted: true };
    }

    if (Notification.permission === 'denied') {
      return { granted: false, error: 'Notifications are blocked' };
    }

    const permission = await Notification.requestPermission();
    return { 
      granted: permission === 'granted',
      error: permission === 'denied' ? 'Permission denied' : undefined
    };
  }

  static async showNotification(title: string, options?: NotificationOptions) {
    const { granted } = await this.requestPermission();
    
    if (granted) {
      new Notification(title, {
        icon: '/favicon.ico',
        badge: '/favicon.ico',
        ...options
      });
    }
  }

  static async checkExpiringItems() {
    try {
      const { data: user } = await supabase.auth.getUser();
      if (!user.user) return;

      // Get user's notification preferences
      const { data: profile } = await supabase
        .from('profiles')
        .select('notification_preferences')
        .eq('user_id', user.user.id)
        .single();

      const daysBefore = profile?.notification_preferences?.days_before_expiry || 3;
      const enabledNotifications = profile?.notification_preferences?.push ?? true;

      if (!enabledNotifications) return;

      // Get expiring items
      const { data: items } = await supabase
        .from('food_items')
        .select('*')
        .eq('user_id', user.user.id);

      if (!items) return;

      const expiringItems = items.filter(item => {
        const daysUntilExpiry = differenceInDays(parseISO(item.expiry_date), new Date());
        return daysUntilExpiry <= daysBefore && daysUntilExpiry >= 0;
      });

      const expiredItems = items.filter(item => {
        const daysUntilExpiry = differenceInDays(parseISO(item.expiry_date), new Date());
        return daysUntilExpiry < 0;
      });

      // Show notifications
      if (expiringItems.length > 0) {
        await this.showNotification(
          `${expiringItems.length} items expiring soon!`,
          {
            body: `${expiringItems.slice(0, 3).map(item => item.item_name).join(', ')}${expiringItems.length > 3 ? ' and more' : ''}`,
            tag: 'expiring-soon'
          }
        );
      }

      if (expiredItems.length > 0) {
        await this.showNotification(
          `${expiredItems.length} items have expired!`,
          {
            body: `Check your food tracker to remove expired items`,
            tag: 'expired'
          }
        );
      }
    } catch (error) {
      console.error('Error checking expiring items:', error);
    }
  }

  static startPeriodicCheck() {
    // Check every hour
    setInterval(() => {
      this.checkExpiringItems();
    }, 60 * 60 * 1000);

    // Initial check
    setTimeout(() => {
      this.checkExpiringItems();
    }, 5000);
  }
}

// Initialize notifications when module loads
if (typeof window !== 'undefined') {
  NotificationService.startPeriodicCheck();
}