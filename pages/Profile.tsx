import React from 'react';
import { Package, User, MapPin } from 'lucide-react';
import { MOCK_ORDERS } from '../constants';
import { Button } from '../components/Button';

export const Profile: React.FC = () => {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="flex items-center space-x-4 mb-12">
        <div className="h-16 w-16 bg-coffee-200 rounded-full flex items-center justify-center text-2xl font-serif text-coffee-800">
          JD
        </div>
        <div>
           <h1 className="text-2xl font-serif font-bold text-coffee-900">Jane Doe</h1>
           <p className="text-coffee-500">jane.doe@example.com</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Sidebar Nav (Mock) */}
        <div className="space-y-1">
          <button className="w-full flex items-center space-x-3 px-4 py-3 bg-white border border-coffee-200 rounded-md font-medium text-coffee-900 shadow-sm">
            <Package size={18} /> <span>Orders</span>
          </button>
          <button className="w-full flex items-center space-x-3 px-4 py-3 text-coffee-600 hover:bg-coffee-50 rounded-md transition-colors">
            <MapPin size={18} /> <span>Addresses</span>
          </button>
          <button className="w-full flex items-center space-x-3 px-4 py-3 text-coffee-600 hover:bg-coffee-50 rounded-md transition-colors">
            <User size={18} /> <span>Account Details</span>
          </button>
        </div>

        {/* Content Area */}
        <div className="md:col-span-2 space-y-6">
          <h2 className="text-xl font-bold text-coffee-900">Order History</h2>
          
          <div className="space-y-4">
            {MOCK_ORDERS.map((order) => (
              <div key={order.id} className="bg-white border border-coffee-200 rounded-lg p-6 shadow-sm">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-4 pb-4 border-b border-coffee-50">
                   <div>
                      <p className="font-bold text-coffee-900 text-lg">Order #{order.orderNumber}</p>
                      <p className="text-sm text-coffee-500">{order.date}</p>
                   </div>
                   <div className="mt-2 sm:mt-0 flex items-center space-x-4">
                      <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                        order.status === 'Delivered' ? 'bg-green-100 text-green-800' : 'bg-blue-100 text-blue-800'
                      }`}>
                        {order.status}
                      </span>
                      <span className="font-medium text-coffee-900">${order.total}</span>
                   </div>
                </div>

                <div className="space-y-3">
                   {order.items.map((item, idx) => (
                      <div key={idx} className="flex justify-between text-sm text-coffee-700">
                         <span>{item.title} <span className="text-coffee-400">x{item.quantity}</span></span>
                         <span>${item.price}</span>
                      </div>
                   ))}
                </div>
                
                <div className="mt-6 pt-4 flex justify-end">
                   <Button variant="outline" size="sm">View Details</Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};