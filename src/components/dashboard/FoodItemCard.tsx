import React from 'react';
import { Calendar, Edit2, Trash2, Package, Clock, AlertTriangle } from 'lucide-react';
import { format, differenceInDays, parseISO } from 'date-fns';
import { FoodItem } from '../../types';
import toast from 'react-hot-toast';

interface FoodItemCardProps {
  item: FoodItem;
  onEdit: (item: FoodItem) => void;
  onDelete: (id: string) => Promise<any>;
}

export const FoodItemCard: React.FC<FoodItemCardProps> = ({ 
  item, 
  onEdit, 
  onDelete 
}) => {
  const daysUntilExpiry = differenceInDays(parseISO(item.expiry_date), new Date());
  
  const getStatusConfig = (status: FoodItem['status']) => {
    switch (status) {
      case 'fresh':
        return {
          color: 'bg-emerald-100 text-emerald-800 border-emerald-200',
          icon: <Clock className="w-4 h-4" />,
          text: daysUntilExpiry > 7 ? `${daysUntilExpiry} days left` : `${daysUntilExpiry} days left`
        };
      case 'expiring_soon':
        return {
          color: 'bg-orange-100 text-orange-800 border-orange-200',
          icon: <AlertTriangle className="w-4 h-4" />,
          text: daysUntilExpiry === 0 ? 'Expires today!' : `${daysUntilExpiry} days left`
        };
      case 'expired':
        return {
          color: 'bg-red-100 text-red-800 border-red-200',
          icon: <AlertTriangle className="w-4 h-4" />,
          text: `Expired ${Math.abs(daysUntilExpiry)} days ago`
        };
      default:
        return {
          color: 'bg-gray-100 text-gray-800 border-gray-200',
          icon: <Clock className="w-4 h-4" />,
          text: 'Unknown status'
        };
    }
  };

  const statusConfig = getStatusConfig(item.status);

  const handleDelete = async () => {
    if (window.confirm(`Are you sure you want to delete "${item.item_name}"?`)) {
      try {
        await onDelete(item.id);
        toast.success('Item deleted successfully');
      } catch (error) {
        toast.error('Error deleting item');
      }
    }
  };

  const getCategoryEmoji = (category: string) => {
    const emojis: Record<string, string> = {
      'Fruits': '🍎',
      'Vegetables': '🥕',
      'Dairy': '🥛',
      'Meat': '🥩',
      'Fish': '🐟',
      'Grains': '🌾',
      'Beverages': '🥤',
      'Snacks': '🍿',
      'Condiments': '🧂',
      'Frozen': '🧊',
      'Other': '📦'
    };
    return emojis[category] || '📦';
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden hover:shadow-md hover:-translate-y-1 transition-all duration-200 group">
      {/* Image */}
      <div className="h-48 bg-gradient-to-br from-emerald-50 to-teal-50 relative overflow-hidden">
        {item.image_url ? (
          <img
            src={item.image_url}
            alt={item.item_name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center">
            <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mb-2 shadow-sm">
              <span className="text-2xl">{getCategoryEmoji(item.category)}</span>
            </div>
            <span className="text-sm text-gray-500 font-medium">{item.category}</span>
          </div>
        )}
        
        {/* Status Badge */}
        <div className={`absolute top-3 right-3 px-3 py-1 rounded-full text-xs font-medium border backdrop-blur-sm ${statusConfig.color}`}>
          <div className="flex items-center space-x-1">
            {statusConfig.icon}
            <span>{item.status.replace('_', ' ').toUpperCase()}</span>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="absolute top-3 left-3 flex space-x-1 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
          <button
            onClick={() => onEdit(item)}
            className="p-2 bg-white bg-opacity-90 text-gray-700 hover:text-emerald-600 hover:bg-white rounded-lg transition-colors shadow-sm"
            title="Edit item"
          >
            <Edit2 className="w-4 h-4" />
          </button>
          <button
            onClick={handleDelete}
            className="p-2 bg-white bg-opacity-90 text-gray-700 hover:text-red-600 hover:bg-white rounded-lg transition-colors shadow-sm"
            title="Delete item"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        <div className="mb-4">
          <h3 className="text-lg font-semibold text-gray-900 truncate mb-1">
            {item.item_name}
          </h3>
          <p className="text-sm text-gray-600">{item.category}</p>
        </div>

        <div className="space-y-3 mb-4">
          <div className="flex items-center justify-between text-sm">
            <span className="text-gray-600">Quantity:</span>
            <span className="font-medium text-gray-900">{item.quantity} {item.unit}</span>
          </div>
          
          <div className="flex items-center justify-between text-sm">
            <span className="text-gray-600">Expires:</span>
            <div className="flex items-center space-x-1">
              <Calendar className="w-3 h-3 text-gray-400" />
              <span className="font-medium text-gray-900">
                {format(parseISO(item.expiry_date), 'MMM dd, yyyy')}
              </span>
            </div>
          </div>
        </div>

        {/* Status */}
        <div className={`w-full py-3 px-4 rounded-lg text-center text-sm font-medium border ${statusConfig.color}`}>
          <div className="flex items-center justify-center space-x-2">
            {statusConfig.icon}
            <span>{statusConfig.text}</span>
          </div>
        </div>
      </div>
    </div>
  );
};