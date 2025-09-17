import React from 'react';
import { FoodCategory, FOOD_CATEGORIES, FoodItem } from '../../types';

interface FilterPanelProps {
  selectedCategory: FoodCategory | 'all';
  selectedStatus: FoodItem['status'] | 'all';
  onCategoryChange: (category: FoodCategory | 'all') => void;
  onStatusChange: (status: FoodItem['status'] | 'all') => void;
}

export const FilterPanel: React.FC<FilterPanelProps> = ({
  selectedCategory,
  selectedStatus,
  onCategoryChange,
  onStatusChange
}) => {
  return (
    <div className="mt-4 pt-4 border-t border-gray-200">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Category
          </label>
          <select
            value={selectedCategory}
            onChange={(e) => onCategoryChange(e.target.value as FoodCategory | 'all')}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-colors"
          >
            <option value="all">All Categories</option>
            {FOOD_CATEGORIES.map(category => (
              <option key={category} value={category}>{category}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Status
          </label>
          <select
            value={selectedStatus}
            onChange={(e) => onStatusChange(e.target.value as FoodItem['status'] | 'all')}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-colors"
          >
            <option value="all">All Status</option>
            <option value="fresh">Fresh</option>
            <option value="expiring_soon">Expiring Soon</option>
            <option value="expired">Expired</option>
          </select>
        </div>
      </div>
    </div>
  );
};