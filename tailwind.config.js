/** @type {import('tailwindcss').Config} */
module.exports = {
    content: [
      "./src/**/*.{js,jsx,ts,tsx}",
    ],
    theme: {
      extend: {
        colors: {
          // Brand Colors
          'brand-maroon': '#800000',   // Dark red for accents/hover
          'brand-red': '#B22222',      // Main button red
          'brand-bg': '#7A0000',       // Background dark red on Auth pages
          
          // Dashboard Colors (Matching Images)
          'stat-green': '#38A169',     // Deep green/teal for Total Sales, Completed Orders
          'stat-red': '#E53E3E',       // Red for Total Customers, Canceled Orders
          'stat-yellow': '#ECC94B',    // Yellow for Wallet Balance, Pending Orders
          'stat-dark-red': '#990000',  // Darker red for main headers
          
          // Sidebar/Navigation
          'nav-active-bg': '#FEE2E2', // Light pink background for active link
          'nav-active-text': '#B22222', // Red text for active link
        },
        fontFamily: {
          sans: ['Inter', 'sans-serif'],
        },
        boxShadow: {
          'card': '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
        }
      },
    },
    plugins: [],
  }