import React, { useState } from 'react'; // <-- Import useState
import { Outlet, Link } from 'react-router-dom';
import Sidebar from './Sidebar';

const DashboardLayout = () => {
  // 1. State to control the mobile sidebar visibility
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  return (
    <div className="flex h-screen bg-gray-50">
      
      {/* 2. SIDEBAR COMPONENT (Desktop & Mobile Overlay) */}
      <div 
        // Desktop: Always visible
        // Mobile: Uses Tailwind fixed position and state for toggling
        className={`fixed inset-y-0 left-0 z-40 h-full w-64 bg-white border-r border-gray-200 
                   transition-transform duration-300 ease-in-out md:static md:translate-x-0 
                   ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'}`
        }
      >
        <Sidebar />
      </div>

      {/* 3. MOBILE OVERLAY (Closes sidebar when clicking outside) */}
      {isSidebarOpen && (
        <div 
          onClick={toggleSidebar}
          className="fixed inset-0 z-30 bg-black opacity-50 md:hidden"
        />
      )}

      {/* Main Content Area */}
      <main className="flex-1 overflow-y-auto relative"> {/* relative is important for the absolute top-bar content */}
        
        {/* 4. TOP BAR for Mobile/Tablet */}
        <div className="sticky top-0 z-20 bg-white border-b border-gray-200 p-4 flex justify-between items-center shadow-sm">
            {/* Menu Button (Visible only on mobile) */}
            <button 
                onClick={toggleSidebar} 
                className="text-2xl text-gray-700 md:hidden hover:text-gray-900 transition"
            >
                {/* Use a menu icon or an X icon based on state */}
                {isSidebarOpen ? '✕' : '☰'} 
            </button>
            
            {/* Logo/Title */}
            <Link to="/overview" className="text-xl font-bold text-gray-800 ml-4 md:ml-0">
                <span className="text-stat-dark-red">MealSection</span>
            </Link>

            {/* User Avatar/Notification Bell (Mobile View - moved here for mobile top bar) */}
            <div className="flex items-center space-x-4">
                <button className="text-gray-600 hover:text-gray-800 text-2xl transition">
                    🔔
                </button>
                <div className="w-8 h-8 bg-brand-red rounded-full flex items-center justify-center text-white font-semibold text-sm cursor-pointer">
                    A
                </div>
            </div>
        </div>

        {/* The actual page content */}
        <div className="p-4 md:p-8">
            <Outlet />
        </div>
      </main>

      {/* 5. USER AVATAR/NOTIFICATION BELL (Desktop View - top right corner) */}
      {/* Note: In a cleaner implementation, the avatar/bell logic should be handled once 
         in the main top bar, but we keep this separate for the absolute positioning 
         in the top-right corner of the desktop view as per your image. */}
      <div className="hidden md:flex absolute top-4 right-8 items-center space-x-4 z-10">
        <button className="text-gray-600 hover:text-gray-800 text-2xl transition">
            🔔
        </button>
        <div className="w-10 h-10 bg-brand-red rounded-full flex items-center justify-center text-white font-semibold cursor-pointer">
            A
        </div>
      </div>
    </div>
  );
};

export default DashboardLayout;