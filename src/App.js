import React, { createContext, useContext, useState, useEffect } from 'react';
import { LineChart, Line, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { Menu, RefreshCw, Bell, Settings, TrendingUp, TrendingDown, Users, DollarSign, ShoppingCart, Activity } from 'lucide-react';

// Dashboard Context
const DashboardContext = createContext();

const DashboardProvider = ({ children }) => {
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [lastUpdate, setLastUpdate] = useState(new Date());
  const [metrics, setMetrics] = useState({
    revenue: { value: 45231, change: 12.5, isPositive: true },
    users: { value: 2543, change: 8.3, isPositive: true },
    orders: { value: 1834, change: -3.2, isPositive: false },
    conversion: { value: 3.24, change: 5.7, isPositive: true }
  });

  const refreshData = () => {
    setIsRefreshing(true);
    setTimeout(() => {
      setMetrics({
        revenue: { value: Math.floor(Math.random() * 50000 + 40000), change: (Math.random() * 20 - 5).toFixed(1), isPositive: Math.random() > 0.3 },
        users: { value: Math.floor(Math.random() * 3000 + 2000), change: (Math.random() * 15 - 3).toFixed(1), isPositive: Math.random() > 0.3 },
        orders: { value: Math.floor(Math.random() * 2000 + 1500), change: (Math.random() * 10 - 5).toFixed(1), isPositive: Math.random() > 0.4 },
        conversion: { value: (Math.random() * 2 + 2).toFixed(2), change: (Math.random() * 8 - 2).toFixed(1), isPositive: Math.random() > 0.4 }
      });
      setLastUpdate(new Date());
      setIsRefreshing(false);
    }, 1000);
  };

  return (
    <DashboardContext.Provider value={{ metrics, refreshData, isRefreshing, lastUpdate }}>
      {children}
    </DashboardContext.Provider>
  );
};

const useDashboard = () => useContext(DashboardContext);

// Sample Data
const revenueData = [
  { month: 'Jan', revenue: 4200, target: 4000 },
  { month: 'Feb', revenue: 3800, target: 4200 },
  { month: 'Mar', revenue: 5100, target: 4500 },
  { month: 'Apr', revenue: 4600, target: 4800 },
  { month: 'May', revenue: 5400, target: 5000 },
  { month: 'Jun', revenue: 6200, target: 5500 }
];

const categoryData = [
  { name: 'Electronics', value: 4500 },
  { name: 'Clothing', value: 3200 },
  { name: 'Food', value: 2800 },
  { name: 'Books', value: 1500 },
  { name: 'Other', value: 2000 }
];

const trafficData = [
  { day: 'Mon', visits: 2400 },
  { day: 'Tue', visits: 1398 },
  { day: 'Wed', visits: 9800 },
  { day: 'Thu', visits: 3908 },
  { day: 'Fri', visits: 4800 },
  { day: 'Sat', visits: 3800 },
  { day: 'Sun', visits: 4300 }
];

const COLORS = ['#667eea', '#764ba2', '#f093fb', '#4facfe', '#43e97b'];

// Metric Card Component
const MetricCard = ({ title, value, change, isPositive, icon: Icon, color, isUpdating }) => (
  <div className={`metric-card ${isUpdating ? 'updating' : ''}`} style={{ borderTopColor: color }}>
    <div className="metric-header">
      <span className="metric-title">{title}</span>
      <Icon size={24} color={color} />
    </div>
    <div className="metric-value">{typeof value === 'number' && value > 100 ? value.toLocaleString() : value}</div>
    <div className="metric-change" style={{ color: isPositive ? '#10b981' : '#ef4444' }}>
      {isPositive ? <TrendingUp size={16} /> : <TrendingDown size={16} />}
      <span>{Math.abs(change)}% vs last month</span>
    </div>
  </div>
);

// Dashboard Component
const Dashboard = () => {
  const { metrics, refreshData, isRefreshing, lastUpdate } = useDashboard();

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <div className="header-left">
          <button className="menu-btn">
            <Menu size={24} />
          </button>
          <h1 className="dashboard-title">Analytics Dashboard</h1>
        </div>
        <div className="header-right">
          <span className="last-update">
            Last update: {lastUpdate.toLocaleTimeString()}
          </span>
          <button className="icon-btn" onClick={refreshData}>
            <RefreshCw size={20} className={isRefreshing ? 'spinning' : ''} />
          </button>
          <button className="icon-btn">
            <Bell size={20} />
          </button>
          <button className="icon-btn">
            <Settings size={20} />
          </button>
        </div>
      </div>

      <div className="dashboard-content">
        <div className="metrics-grid">
          <MetricCard
            title="Total Revenue"
            value={metrics.revenue.value}
            change={metrics.revenue.change}
            isPositive={metrics.revenue.isPositive}
            icon={DollarSign}
            color="#0f32ccff"
            isUpdating={isRefreshing}
          />
          <MetricCard
            title="Active Users"
            value={metrics.users.value}
            change={metrics.users.change}
            isPositive={metrics.users.isPositive}
            icon={Users}
            color="#764ba2"
            isUpdating={isRefreshing}
          />
          <MetricCard
            title="Total Orders"
            value={metrics.orders.value}
            change={metrics.orders.change}
            isPositive={metrics.orders.isPositive}
            icon={ShoppingCart}
            color="#d55ee2ff"
            isUpdating={isRefreshing}
          />
          <MetricCard
            title="Conversion Rate"
            value={`${metrics.conversion.value}%`}
            change={metrics.conversion.change}
            isPositive={metrics.conversion.isPositive}
            icon={Activity}
            color="#64b4faff"
            isUpdating={isRefreshing}
          />
        </div>

        <div className="charts-grid">
          <div className="chart-container chart-full">
            <h3 className="chart-title">Revenue vs Target</h3>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={revenueData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Line type="monotone" dataKey="revenue" stroke="#667eea" strokeWidth={3} />
                <Line type="monotone" dataKey="target" stroke="#764ba2" strokeWidth={3} strokeDasharray="5 5" />
              </LineChart>
            </ResponsiveContainer>
          </div>

          <div className="chart-container chart-half">
            <h3 className="chart-title">Sales by Category</h3>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={categoryData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {categoryData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>

          <div className="chart-container chart-half">
            <h3 className="chart-title">Weekly Traffic</h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={trafficData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="day" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="visits" fill="#667eea" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};

// Main App Component
export default function App() {
  return (
    <DashboardProvider>
      <Dashboard />
      <style>{`
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }

        body {
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, sans-serif;
          background: linear-gradient(135deg, #4561deff 0%, #764ba2 100%);
          min-height: 100vh;
        }

        .dashboard {
          min-height: 100vh;
          padding: 20px;
        }

        .dashboard-header {
          background: white;
          border-radius: 16px;
          padding: 20px 30px;
          margin-bottom: 20px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          box-shadow: 0 10px 30px rgba(0,0,0,0.1);
        }

        .header-left {
          display: flex;
          align-items: center;
          gap: 15px;
        }

        .menu-btn {
          background: none;
          border: none;
          cursor: pointer;
          padding: 8px;
          border-radius: 8px;
          transition: background 0.3s;
        }

        .menu-btn:hover {
          background: #f0f0f0;
        }

        .dashboard-title {
          font-size: 28px;
          font-weight: 700;
          background: linear-gradient(135deg, #172c8aff 0%, #764ba2 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .header-right {
          display: flex;
          align-items: center;
          gap: 15px;
        }

        .last-update {
          color: #1a0b0bff;
          font-size: 14px;
          padding: 8px 16px;
          background: #51bfc3ff;
          border-radius: 20px;
        }

        .icon-btn {
          background: none;
          border: none;
          cursor: pointer;
          padding: 10px;
          border-radius: 50%;
          transition: all 0.3s;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .icon-btn:hover {
          background: #f0f0f0;
          transform: scale(1.1);
        }

        .spinning {
          animation: spin 1s linear infinite;
        }

        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }

        .dashboard-content {
          display: flex;
          flex-direction: column;
          gap: 20px;
        }

        .metrics-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 20px;
        }

        .metric-card {
          background: white;
          padding: 25px;
          border-radius: 16px;
          border-top: 4px solid;
          box-shadow: 0 10px 30px rgba(0,0,0,0.1);
          transition: all 0.3s;
        }

        .metric-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 15px 40px rgba(0,0,0,0.15);
        }

        .metric-card.updating {
          animation: pulse 0.5s ease-in-out;
        }

        @keyframes pulse {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.02); }
        }

        .metric-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 15px;
        }

        .metric-title {
          color: #666;
          font-size: 14px;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }

        .metric-value {
          font-size: 32px;
          font-weight: 700;
          color: #333;
          margin-bottom: 10px;
        }

        .metric-change {
          display: flex;
          align-items: center;
          gap: 5px;
          font-size: 14px;
          font-weight: 600;
        }

        .charts-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 20px;
        }

        .chart-full {
          grid-column: span 2;
        }

        .chart-half {
          grid-column: span 1;
        }

        .chart-container {
          background: white;
          padding: 25px;
          border-radius: 16px;
          box-shadow: 0 10px 30px rgba(0,0,0,0.1);
        }

        .chart-title {
          font-size: 18px;
          font-weight: 700;
          color: #333;
          margin-bottom: 20px;
          padding-bottom: 15px;
          border-bottom: 2px solid #f0f0f0;
        }

        @media (max-width: 1024px) {
          .charts-grid {
            grid-template-columns: 1fr;
          }

          .chart-full,
          .chart-half {
            grid-column: span 1;
          }
        }

        @media (max-width: 768px) {
          .dashboard {
            padding: 10px;
          }

          .dashboard-header {
            flex-direction: column;
            gap: 15px;
            padding: 15px;
          }

          .header-right {
            width: 100%;
            justify-content: space-between;
          }

          .dashboard-title {
            font-size: 20px;
          }

          .metrics-grid {
            grid-template-columns: 1fr;
          }

          .last-update {
            font-size: 12px;
          }
        }
      `}</style>
    </DashboardProvider>
  );
}