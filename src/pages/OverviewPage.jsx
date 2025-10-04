import React from 'react';
import StatsCard from '../components/StatsCard';

const OverviewPage = () => {
  const statsData = [
    { title: 'Total Sales', value: '$30,000', icon: '💸', bgColor: 'bg-stat-green', textColor: 'text-white' }, // Icon updated
    { title: 'Total Customers', value: '300', icon: '👤', bgColor: 'bg-stat-red', textColor: 'text-white' },
    { title: 'Wallet Balance', value: '$2000', icon: '💳', bgColor: 'bg-stat-yellow', textColor: 'text-white' },
  ];
    
  const newOrders = ['#12749954', '#12749954'];

  return (
    <div>
      {/* HEADER SECTION (with main page title) */}
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-gray-800">Overview</h1>
        {/* The notification bell is now part of DashboardLayout as a global element */}
      </div>

      {/* Main Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2"> {/* Main content area */}
          {/* 1. Store Info Card (Elegance) */}
          <div className="bg-white p-6 rounded-xl shadow-card mb-6 flex flex-col sm:flex-row items-start sm:items-center justify-between border-l-4 border-brand-red">
            <div className="flex items-center space-x-4 mb-4 sm:mb-0">
              <div className="w-16 h-16 bg-gray-200 rounded-lg overflow-hidden flex items-center justify-center border border-gray-300">
                <img src="https://via.placeholder.com/64x64/E0E0E0/000000?text=Store" alt="Elegance Store" className="w-full h-full object-cover"/>
              </div>
              <div>
                <h2 className="text-xl font-semibold text-gray-900">Elegance</h2>
                <p className="text-sm font-medium text-stat-green">Online</p> {/* Color confirmed */}
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
                <button className="px-5 py-2 bg-stat-green text-white text-sm font-medium rounded-full hover:bg-green-600 transition shadow-md">
                    Check In
                </button>
                {/* "New order: #22221A" not shown in image 2 next to Check In button */}
            </div>
          </div>

          {/* 2. Stats Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-6">
            {statsData.map((stat, index) => (
              <StatsCard key={index} {...stat} />
            ))}
          </div>

          {/* 3. Placeholder for Charts/Recent Activity */}
          <div className="bg-white p-6 rounded-xl shadow-card">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">Sales Chart (Placeholder)</h3>
            <div className="h-64 flex items-center justify-center bg-gray-50 border border-dashed border-gray-300 rounded">
                <p className="text-gray-400">Monthly Sales Graph</p>
            </div>
          </div>
        </div>

        {/* Notifications Panel (Right sidebar - Matches image) */}
        <div className="lg:col-span-1 bg-white rounded-lg shadow-md p-4 border border-gray-100 h-fit">
            <div className="flex justify-between items-center text-sm font-medium text-gray-700 mb-3">
                <span>New Notifications</span>
                <span className="text-xs text-brand-red">({newOrders.length})</span>
            </div>
            {newOrders.map((orderId, index) => (
                <div key={index} className="flex items-center space-x-2 py-2 px-3 bg-red-50 rounded-lg text-sm text-gray-700 mb-2 hover:bg-red-100 transition duration-100 cursor-pointer">
                    <span className="text-brand-red text-lg">🔔</span>
                    <span className="truncate">New order {orderId}</span>
                </div>
            ))}
        </div>
      </div>
    </div>
  );
};

export default OverviewPage;