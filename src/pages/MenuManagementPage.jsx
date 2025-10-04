import React, { useState } from 'react';

const initialMenuItems = [
  { id: 1, item: 'Jollof Rice', price: '$500.00', stock: 'In Stock', activity: true, availability: true, image: 'https://via.placeholder.com/40x40/FF7F50/FFFFFF?text=JR' },
  { id: 2, item: 'Fried Rice', price: '$500.00', stock: 'In Stock', activity: true, availability: true, image: 'https://via.placeholder.com/40x40/9ACD32/FFFFFF?text=FR' },
];

const MenuManagementPage = () => {
  const [menuItems, setMenuItems] = useState(initialMenuItems);

  const handleToggle = (id, field) => {
    setMenuItems(prevItems =>
      prevItems.map(item =>
        item.id === id ? { ...item, [field]: !item[field] } : item
      )
    );
  };

  const StatusSwitch = ({ id, field, value }) => (
    <label className="relative inline-flex items-center cursor-pointer">
      <input
        type="checkbox" checked={value} onChange={() => handleToggle(id, field)} className="sr-only peer"
      />
      <div className="w-10 h-5 bg-gray-200 peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-brand-red rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] peer-checked:after:bg-white after:bg-white after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-stat-green"></div>
    </label>
  );

  const handleAddItem = () => {
    alert('Placeholder for Add New Item Modal/Form');
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-gray-800">Menu Management</h1>
        <button
          onClick={handleAddItem}
          className="flex items-center space-x-2 py-2 px-4 bg-brand-red text-white font-medium rounded-md shadow hover:bg-brand-maroon transition duration-150"
        >
          <span className="text-lg">+</span>
          <span>Add New Item</span>
        </button>
      </div>

      <div className="bg-white p-6 rounded-xl shadow-card overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              {['Item', 'Price', 'Stock', 'Actions', 'Activity', 'Availability'].map(header => (
                <th key={header} className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">{header}</th>
              ))}
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {menuItems.map((item) => (
              <tr key={item.id}>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                    <div className="flex items-center space-x-3">
                        <img src={item.image} alt={item.item} className="h-10 w-10 rounded-full object-cover border" />
                        <span>{item.item}</span>
                    </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{item.price}</td>
                <td className={`px-6 py-4 whitespace-nowrap text-sm font-medium ${item.stock === 'Out of Stock' ? 'text-red-600' : 'text-stat-green'}`}>
                  {item.stock}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                  <button className="text-blue-600 hover:text-blue-900 mr-3"><span className="text-lg">✏️</span></button>
                  <button className="text-red-600 hover:text-red-900"><span className="text-lg">🗑️</span></button>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm">
                  <StatusSwitch id={item.id} field="activity" value={item.activity} />
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm">
                  <StatusSwitch id={item.id} field="availability" value={item.availability} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default MenuManagementPage;