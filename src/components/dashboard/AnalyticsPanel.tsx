import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

interface AnalyticsData {
  total: number;
  fresh: number;
  expiring_soon: number;
  expired: number;
  wastePercentage: number;
  categoryStats: Record<string, number>;
  wasteByCategory: Record<string, number>;
}

interface AnalyticsPanelProps {
  analytics: AnalyticsData;
}

export const AnalyticsPanel: React.FC<AnalyticsPanelProps> = ({ analytics }) => {
  const categoryData = Object.entries(analytics.categoryStats).map(([category, count]) => ({
    category,
    count,
    waste: analytics.wasteByCategory[category] || 0
  }));

  const statusData = [
    { name: 'Fresh', value: analytics.fresh, color: '#10B981' },
    { name: 'Expiring Soon', value: analytics.expiring_soon, color: '#F59E0B' },
    { name: 'Expired', value: analytics.expired, color: '#EF4444' }
  ];

  const COLORS = ['#10B981', '#F59E0B', '#EF4444'];

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-3 border border-gray-200 rounded-lg shadow-lg">
          <p className="text-sm font-medium text-gray-900">{`${label}`}</p>
          {payload.map((entry: any, index: number) => (
            <p key={index} className="text-sm" style={{ color: entry.color }}>
              {`${entry.dataKey}: ${entry.value}`}
            </p>
          ))}
        </div>
      );
    }
    return null;
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-lg font-semibold text-gray-900">Food Analytics</h2>
        <div className="flex items-center space-x-4 text-sm">
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-emerald-500 rounded-full"></div>
            <span className="text-gray-600">Fresh</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-orange-500 rounded-full"></div>
            <span className="text-gray-600">Expiring Soon</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-red-500 rounded-full"></div>
            <span className="text-gray-600">Expired</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Waste Percentage */}
        <div className="lg:col-span-1">
          <div className="text-center">
            <h3 className="text-sm font-medium text-gray-700 mb-4">Food Waste Rate</h3>
            <div className="relative w-32 h-32 mx-auto">
              <svg className="w-32 h-32 transform -rotate-90" viewBox="0 0 36 36">
                <path
                  className="text-gray-200"
                  strokeDasharray="100, 100"
                  d="M18 2.0845
                    a 15.9155 15.9155 0 0 1 0 31.831
                    a 15.9155 15.9155 0 0 1 0 -31.831"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                />
                <path
                  className="text-red-500"
                  strokeDasharray={`${analytics.wastePercentage}, 100`}
                  d="M18 2.0845
                    a 15.9155 15.9155 0 0 1 0 31.831
                    a 15.9155 15.9155 0 0 1 0 -31.831"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-2xl font-bold text-gray-900">{analytics.wastePercentage}%</span>
              </div>
            </div>
            <p className="text-sm text-gray-600 mt-2">of items expired</p>
          </div>
        </div>

        {/* Status Distribution */}
        <div className="lg:col-span-1">
          <h3 className="text-sm font-medium text-gray-700 mb-4 text-center">Item Status Distribution</h3>
          <ResponsiveContainer width="100%" height={200}>
            <PieChart>
              <Pie
                data={statusData}
                cx="50%"
                cy="50%"
                innerRadius={40}
                outerRadius={80}
                paddingAngle={2}
                dataKey="value"
              >
                {statusData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip 
                formatter={(value: any) => [value, 'Items']}
                labelStyle={{ color: '#374151' }}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Category Breakdown */}
        <div className="lg:col-span-1">
          <h3 className="text-sm font-medium text-gray-700 mb-4">Items by Category</h3>
          <div className="space-y-3 max-h-48 overflow-y-auto">
            {categoryData
              .sort((a, b) => b.count - a.count)
              .map(({ category, count, waste }) => (
                <div key={category} className="flex items-center justify-between">
                  <span className="text-sm text-gray-700 truncate">{category}</span>
                  <div className="flex items-center space-x-2">
                    <span className="text-sm font-medium text-gray-900">{count}</span>
                    {waste > 0 && (
                      <span className="text-xs text-red-600 bg-red-100 px-2 py-0.5 rounded-full">
                        {waste} expired
                      </span>
                    )}
                  </div>
                </div>
              ))}
          </div>
        </div>
      </div>

      {/* Category Chart */}
      {categoryData.length > 0 && (
        <div className="mt-8">
          <h3 className="text-sm font-medium text-gray-700 mb-4">Category Breakdown</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={categoryData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" />
              <XAxis 
                dataKey="category" 
                tick={{ fontSize: 12 }}
                stroke="#6b7280"
                angle={-45}
                textAnchor="end"
                height={60}
              />
              <YAxis tick={{ fontSize: 12 }} stroke="#6b7280" />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="count" fill="#10B981" name="Total Items" radius={[4, 4, 0, 0]} />
              <Bar dataKey="waste" fill="#EF4444" name="Expired Items" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      )}
    </div>
  );
};