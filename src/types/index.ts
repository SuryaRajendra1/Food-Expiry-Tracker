export interface User {
  id: string;
  email: string;
  username: string;
  created_at: string;
}

export interface FoodItem {
  id: string;
  user_id: string;
  item_name: string;
  category: string;
  quantity: number;
  unit: string;
  expiry_date: string;
  image_url?: string;
  status: 'fresh' | 'expiring_soon' | 'expired';
  created_at: string;
  updated_at: string;
}

export interface Profile {
  id: string;
  user_id: string;
  username: string;
  notification_preferences: {
    email: boolean;
    push: boolean;
    days_before_expiry: number;
  };
  created_at: string;
  updated_at: string;
}

export const FOOD_CATEGORIES = [
  'Fruits',
  'Vegetables',
  'Dairy',
  'Meat',
  'Fish',
  'Grains',
  'Beverages',
  'Snacks',
  'Condiments',
  'Frozen',
  'Other'
] as const;

export type FoodCategory = typeof FOOD_CATEGORIES[number];

export const UNITS = [
  'piece',
  'kg',
  'g',
  'lb',
  'oz',
  'liter',
  'ml',
  'cup',
  'tbsp',
  'tsp',
  'pack',
  'bottle',
  'can'
] as const;

export type Unit = typeof UNITS[number];