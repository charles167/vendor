import React from 'react';

const StatsCard = ({ title, value, icon, bgColor, textColor }) => {
  return (
    <div 
      className={`p-5 rounded-xl shadow-card flex items-center justify-between text-white ${bgColor}`}
    >
      <div>
        <div className={`text-3xl font-bold ${textColor}`}>{value}</div>
        <div className="text-sm font-medium text-white opacity-90 mt-1">{title}</div>
      </div>
      <div className="text-4xl opacity-50">{icon}</div>
    </div>
  );
};

export default StatsCard;