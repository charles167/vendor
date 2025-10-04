import React from 'react';
import StatsCard from '../components/StatsCard';

const newOrdersData = [
  { id: '#18222228', name: 'John Doe', date: '22/09/2025', amount: '$5000.00', payment: 'Wallet', status: 'Pending' },
];

const ongoingOrdersData = [
  { id: '#18222228', name: 'John Doe', date: '22/09/2025', amount: '$5000.00', payment: 'Wallet', status: 'Pending' },
];

const completedOrdersData = [
    { id: '#18222228', name: 'John Doe', date: '22/09/2025', amount: '$5000.00', payment: 'Wallet', status: 'Delivered' },
];

const cancelledOrdersData = [
    { id: '#18222228', name: 'John Doe', date: '22/09/2025', amount: '$5000.00', payment: 'Wallet', status: 'Cancelled' },
];


const OrderTable = ({ title, orders, type }) => (
  <div className="mb-8">
    {/* Title color matches image */}
    <h3 className="text-xl font-semibold text-stat-dark-red mb-4">{title}</h3> 
    <div className="overflow-x-auto bg-white rounded-lg shadow-sm">
      <table className="min-w-full divide-y divide-gray-200">
        <thead className="bg-gray-50">
          <tr>
            {['Order ID', 'Name', 'Date', 'Amount', 'Payment Type', type === 'new' ? 'Actions' : 'Status'].map(header => (
              <th key={header} className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                {header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="bg-white divide-y divide-gray-200">
          {orders.map((order) => (
            <tr key={order.id}>
              <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{order.id}</td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{order.name}</td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{order.date}</td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{order.amount}</td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{order.payment}</td>
              <td className="px-6 py-4 whitespace-nowrap text-sm">
                {type === 'new' ? (
                  <div className="flex space-x-2">
                    {/* Buttons for New Orders - matching colors */}
                    <button className="px-3 py-1 bg-stat-green text-white rounded-md text-xs hover:bg-green-700 transition">Accept</button>
                    <button className="px-3 py-1 bg-brand-red text-white rounded-md text-xs hover:bg-red-700 transition">Decline</button>
                    <button className="px-3 py-1 bg-gray-200 text-gray-700 rounded-md text-xs hover:bg-gray-300 transition">Item Unavailable</button>
                  </div>
                ) : (
                  // Status badges - matching colors
                  <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold ${
                    order.status === 'Pending' ? 'bg-stat-yellow/20 text-stat-yellow' :
                    order.status === 'Delivered' ? 'bg-stat-green/20 text-stat-green' :
                    'bg-brand-red/20 text-brand-red' // For Cancelled
                  }`}>
                      {order.status}
                  </span>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </div>
);

const OrdersPage = () => {
  // Stat cards for Orders page - icons and colors confirmed
  const orderStats = [
    { title: 'Total Orders', value: '300', icon: '📦', bgColor: 'bg-brand-red', textColor: 'text-white' },
    { title: 'Successful Orders', value: '100', icon: '✅', bgColor: 'bg-stat-green', textColor: 'text-white' },
    { title: 'Ongoing Orders', value: '100', icon: '⏳', bgColor: 'bg-stat-yellow', textColor: 'text-white' },
    { title: 'Cancelled Orders', value: '100', icon: '❌', bgColor: 'bg-brand-red', textColor: 'text-white' },
  ];

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-800 mb-6">Orders</h1>

      {/* Orders Stats Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-10">
        {orderStats.map((stat, index) => (
          <StatsCard key={index} {...stat} />
        ))}
      </div>

      {/* Order Tables */}
      <OrderTable title="New Orders" orders={newOrdersData} type="new" />
      <OrderTable title="Ongoing Orders" orders={ongoingOrdersData} type="ongoing" />
      <OrderTable title="Completed Orders" orders={completedOrdersData} type="completed" />
      <OrderTable title="Cancelled Orders" orders={cancelledOrdersData} type="cancelled" />
    </div>
  );
};

export default OrdersPage;