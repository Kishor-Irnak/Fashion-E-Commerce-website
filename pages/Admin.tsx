import React from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { DollarSign, ShoppingBag, Users, Activity } from 'lucide-react';

const data = [
  { name: 'Mon', sales: 4000 },
  { name: 'Tue', sales: 3000 },
  { name: 'Wed', sales: 2000 },
  { name: 'Thu', sales: 2780 },
  { name: 'Fri', sales: 1890 },
  { name: 'Sat', sales: 2390 },
  { name: 'Sun', sales: 3490 },
];

export const Admin: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-2xl font-serif font-bold text-coffee-900 mb-8">Admin Dashboard</h1>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
        <div className="bg-white p-6 rounded-lg shadow-sm border border-coffee-100">
           <div className="flex items-center justify-between">
              <div>
                 <p className="text-sm font-medium text-coffee-500">Total Revenue</p>
                 <p className="text-2xl font-bold text-coffee-900">$45,231</p>
              </div>
              <div className="p-3 bg-green-100 rounded-full text-green-600">
                 <DollarSign size={20} />
              </div>
           </div>
           <p className="text-xs text-green-600 mt-2">+20.1% from last month</p>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-sm border border-coffee-100">
           <div className="flex items-center justify-between">
              <div>
                 <p className="text-sm font-medium text-coffee-500">Orders</p>
                 <p className="text-2xl font-bold text-coffee-900">+2350</p>
              </div>
              <div className="p-3 bg-blue-100 rounded-full text-blue-600">
                 <ShoppingBag size={20} />
              </div>
           </div>
           <p className="text-xs text-blue-600 mt-2">+180.1% from last month</p>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-sm border border-coffee-100">
           <div className="flex items-center justify-between">
              <div>
                 <p className="text-sm font-medium text-coffee-500">Active Users</p>
                 <p className="text-2xl font-bold text-coffee-900">+12,234</p>
              </div>
              <div className="p-3 bg-amber-100 rounded-full text-amber-600">
                 <Users size={20} />
              </div>
           </div>
           <p className="text-xs text-amber-600 mt-2">+19% from last month</p>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-sm border border-coffee-100">
           <div className="flex items-center justify-between">
              <div>
                 <p className="text-sm font-medium text-coffee-500">Active Now</p>
                 <p className="text-2xl font-bold text-coffee-900">+573</p>
              </div>
              <div className="p-3 bg-red-100 rounded-full text-red-600">
                 <Activity size={20} />
              </div>
           </div>
           <p className="text-xs text-coffee-500 mt-2">+201 since last hour</p>
        </div>
      </div>

      {/* Chart */}
      <div className="bg-white p-6 rounded-lg shadow-sm border border-coffee-100 mb-8">
         <h3 className="text-lg font-bold text-coffee-900 mb-6">Weekly Revenue</h3>
         <div className="h-80 w-full">
            <ResponsiveContainer width="100%" height="100%">
               <BarChart data={data}>
                  <XAxis dataKey="name" stroke="#8C6B5D" fontSize={12} tickLine={false} axisLine={false} />
                  <YAxis stroke="#8C6B5D" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(value) => `$${value}`} />
                  <Tooltip 
                    cursor={{fill: '#F5F2EF'}}
                    contentStyle={{ backgroundColor: '#fff', borderColor: '#F5F2EF', borderRadius: '8px' }}
                  />
                  <Bar dataKey="sales" fill="#8C6B5D" radius={[4, 4, 0, 0]} />
               </BarChart>
            </ResponsiveContainer>
         </div>
      </div>
    </div>
  );
};