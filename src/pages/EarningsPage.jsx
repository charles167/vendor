import React from 'react';

const withdrawalHistory = [
  { date: '20-Sept-2025', amount: '$500.00', status: 'Completed' },
];

const transactionHistory = [
  { date: '20-Sept-2025', orderID: '#18367950', amount: '-$5000.00', type: 'Withdrawal' },
  { date: '20-Sept-2025', orderID: '#18367950', amount: '+$2000.00', type: 'Sale' },
];

const HistoryTable = ({ title, headers, data }) => (
    <div className="mb-8">
        <h3 className="text-xl font-semibold text-gray-700 mb-4">{title}</h3>
        <div className="bg-white rounded-xl shadow-card overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                    <tr>
                        {headers.map(header => (
                            <th key={header} className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">{header}</th>
                        ))}
                    </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                    {data.map((row, index) => (
                        <tr key={index}>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{row.date}</td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{row.orderID || row.amount}</td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                                {/* Amount color based on positive/negative */}
                                <span className={row.amount.startsWith('+') ? 'text-stat-green' : 'text-red-600'}>
                                    {row.amount}
                                </span>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm">
                                {/* Status/Type badge colors */}
                                <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold ${
                                    row.status === 'Completed' ? 'bg-stat-green/20 text-stat-green' : // For withdrawal history
                                    row.type === 'Sale' ? 'bg-stat-green/20 text-stat-green' : // For transaction history sale
                                    'bg-brand-red/20 text-brand-red' // For withdrawal transaction
                                }`}>
                                    {row.type || row.status}
                                </span>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    </div>
);

const EarningsPage = () => {
  const handleRequestWithdrawal = () => {
    alert('Initiate Withdrawal Process');
  };

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-800 mb-6">Earnings</h1>

      {/* Current Balance Card - background and button color confirmed */}
      <div className="bg-red-50 p-6 rounded-xl shadow-card mb-8 border-l-4 border-brand-red flex justify-between items-center">
        <div>
          <p className="text-lg text-gray-500 font-medium">Current Balance</p>
          <p className="text-4xl font-extrabold text-gray-900 mt-1">$5,000.00</p>
        </div>
        <button
          onClick={handleRequestWithdrawal}
          className="py-2 px-6 bg-brand-red text-white font-medium rounded-md shadow hover:bg-brand-maroon transition duration-150"
        >
          Request Withdrawal
        </button>
      </div>

      {/* Withdrawal History */}
      <HistoryTable
        title="Withdrawal History"
        headers={['Date', 'Amount', 'Status']}
        data={withdrawalHistory.map(item => ({ date: item.date, amount: item.amount, status: item.status }))}
      />

      {/* Transaction History */}
      <HistoryTable
        title="Transaction History"
        headers={['Date', 'Order ID', 'Amount', 'Type']}
        data={transactionHistory}
      />
    </div>
  );
};

export default EarningsPage;