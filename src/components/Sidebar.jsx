import React from 'react';
import { NavLink } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const navItems = [
  { name: 'Overview', path: '/overview', icon: '🏠' },
  { name: 'Orders', path: '/orders', icon: '📝' },
  { name: 'Menu Management', path: '/menu', icon: '🍔' },
  { name: 'Earnings', path: '/earnings', icon: '💰' },
];

const Sidebar = () => {
  const { logout } = useAuth();
  
  const baseLinkClasses = "flex items-center space-x-3 p-3 text-sm font-medium rounded-lg transition duration-150 ease-in-out hover:bg-gray-100";
  
  const getNavLinkClass = ({ isActive }) => 
    isActive 
      ? `${baseLinkClasses} bg-nav-active-bg text-nav-active-text` 
      : `${baseLinkClasses} text-gray-600`;

  return (
    // Fixed width for desktop/tablet view
    <div className="w-64 h-full bg-white border-r border-gray-200 flex-shrink-0 relative">
      {/* Logo/Store Name Section */}
      <div className="p-5 border-b border-gray-200">
        <h1 className="text-xl font-bold text-stat-dark-red">
            <span className='mr-1'>+</span>MealSection
        </h1>
      </div>

      {/* Navigation Links */}
      <nav className="p-4 space-y-1">
        {navItems.map((item) => (
          <NavLink
            key={item.name}
            to={item.path}
            className={getNavLinkClass}
          >
            <span className="text-xl">{item.icon}</span>
            <span>{item.name}</span>
          </NavLink>
        ))}
      </nav>

      {/* Sign Out Button (Fixed at the bottom) */}
      <div className="absolute bottom-4 left-0 w-full p-4 border-t border-gray-200">
        <button 
          onClick={logout}
          className="flex items-center space-x-2 text-sm font-medium text-gray-500 hover:text-red-600 transition duration-150"
        >
          <span className="text-lg">🚪</span>
          <span>Sign Out</span>
        </button>
      </div>
    </div>
  );
};

export default Sidebar;