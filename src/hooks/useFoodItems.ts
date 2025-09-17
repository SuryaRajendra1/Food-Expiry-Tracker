import { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';
import { FoodItem } from '../types';
import { differenceInDays, parseISO } from 'date-fns';

export const useFoodItems = () => {
  const [items, setItems] = useState<FoodItem[]>([]);
  const [loading, setLoading] = useState(true);

  const calculateStatus = (expiryDate: string): FoodItem['status'] => {
    const daysUntilExpiry = differenceInDays(parseISO(expiryDate), new Date());
    
    if (daysUntilExpiry < 0) return 'expired';
    if (daysUntilExpiry <= 3) return 'expiring_soon';
    return 'fresh';
  };

  const fetchItems = async () => {
    try {
      const { data, error } = await supabase
        .from('food_items')
        .select('*')
        .order('expiry_date', { ascending: true });

      if (error) throw error;

      const itemsWithStatus = data?.map(item => ({
        ...item,
        status: calculateStatus(item.expiry_date)
      })) || [];

      setItems(itemsWithStatus);
    } catch (error) {
      console.error('Error fetching food items:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchItems();
  }, []);

  const addItem = async (item: Omit<FoodItem, 'id' | 'user_id' | 'created_at' | 'updated_at' | 'status'>) => {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) throw new Error('User not authenticated');

      const newItem = {
        ...item,
        user_id: user.id
      };

      const { data, error } = await supabase
        .from('food_items')
        .insert([newItem])
        .select()
        .single();

      if (error) throw error;

      setItems(prev => [...prev, { ...data, status: calculateStatus(data.expiry_date) }]);
      return { data, error: null };
    } catch (error) {
      console.error('Error adding food item:', error);
      return { data: null, error };
    }
  };

  const updateItem = async (id: string, updates: Partial<FoodItem>) => {
    try {
      const updatedData = {
        ...updates,
        updated_at: new Date().toISOString()
      };

      // Remove status from updates since it's calculated on frontend
      delete updatedData.status;

      const { data, error } = await supabase
        .from('food_items')
        .update(updatedData)
        .eq('id', id)
        .select()
        .single();

      if (error) throw error;

      setItems(prev => prev.map(item => 
        item.id === id 
          ? { ...data, status: calculateStatus(data.expiry_date) }
          : item
      ));

      return { data, error: null };
    } catch (error) {
      console.error('Error updating food item:', error);
      return { data: null, error };
    }
  };

  const deleteItem = async (id: string) => {
    try {
      const { error } = await supabase
        .from('food_items')
        .delete()
        .eq('id', id);

      if (error) throw error;

      setItems(prev => prev.filter(item => item.id !== id));
      return { error: null };
    } catch (error) {
      console.error('Error deleting food item:', error);
      return { error };
    }
  };

  const getAnalytics = () => {
    const total = items.length;
    const fresh = items.filter(item => item.status === 'fresh').length;
    const expiringSoon = items.filter(item => item.status === 'expiring_soon').length;
    const expired = items.filter(item => item.status === 'expired').length;

    const categoryStats = items.reduce((acc, item) => {
      acc[item.category] = (acc[item.category] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);

    const wasteByCategory = items
      .filter(item => item.status === 'expired')
      .reduce((acc, item) => {
        acc[item.category] = (acc[item.category] || 0) + 1;
        return acc;
      }, {} as Record<string, number>);

    return {
      total,
      fresh,
      expiringSoon,
      expired,
      wastePercentage: total > 0 ? Math.round((expired / total) * 100) : 0,
      categoryStats,
      wasteByCategory
    };
  };

  return {
    items,
    loading,
    addItem,
    updateItem,
    deleteItem,
    refetch: fetchItems,
    analytics: getAnalytics()
  };
};