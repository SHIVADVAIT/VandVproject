import React, { useState, useEffect } from 'react';
import { 
  Shield, 
  Users, 
  Activity, 
  TrendingUp, 
  Eye, 
  BarChart3,
  PieChart,
  Clock,
  Phone,
  PhoneCall,
  PhoneOff,
  Filter,
  Download,
  RefreshCw,
  Search,
  MoreVertical,
  ChevronDown,
 
 PhoneMissed
} from 'lucide-react';

import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, LineChart, Line, AreaChart, Area, PieChart as RechartsPieChart, Pie, Cell } from 'recharts';

const SuperAdminDashboard = () => {
  const [activeTab, setActiveTab] = useState('overview');
  const [selectedTimeRange, setSelectedTimeRange] = useState('today');
  const [isLoading, setIsLoading] = useState(false);

  // Sample data - replace with actual API calls
  const [dashboardMetrics, setDashboardMetrics] = useState({
    totalAdmins: 12,
    totalAgents: 156,
    avgCallDuration: 8.5,
    activeUsers: 89,
    totalCalls: 990,
    callConnected: 125,
    notConnected:50,
    customerMissed: 60
  });

  const [adminPerformance, setAdminPerformance] = useState([
    { id: 1, name: 'Admin Rajesh', company: 'TechCorp Ltd', agents: 25, calls: 450, connected: 380, missed: 40, efficiency: 94.5, status: 'Active' },
    { id: 2, name: 'Admin Priya', company: 'BizSolutions', agents: 18, calls: 320, connected: 280, missed: 25, efficiency: 91.2, status: 'Active' },
    { id: 3, name: 'Admin Amit', company: 'GlobalTech', agents: 22, calls: 390, connected: 340, missed: 30, efficiency: 92.8, status: 'Active' },
    { id: 4, name: 'Admin Neha', company: 'DataPro Inc', agents: 15, calls: 280, connected: 245, missed: 20, efficiency: 89.6, status: 'Inactive' },
    { id: 5, name: 'Admin Vikram', company: 'CallCenter Pro', agents: 30, calls: 520, connected: 465, missed: 35, efficiency: 95.2, status: 'Active' }
  ]);

  const [systemMetrics, setSystemMetrics] = useState([
    { time: '00:00', calls: 45, connected: 38, missed: 7 },
    { time: '04:00', calls: 32, connected: 28, missed: 4 },
    { time: '08:00', calls: 89, connected: 78, missed: 11 },
    { time: '12:00', calls: 156, connected: 142, missed: 14 },
    { time: '16:00', calls: 134, connected: 125, missed: 9 },
    { time: '20:00', calls: 98, connected: 87, missed: 11 }
  ]);

  const [regionData, setRegionData] = useState([
    { region: 'Total CallS', admins: 4, agents: 65, calls: 1250, color: '#8B5CF6' },
    { region: 'Total Connected', admins: 3, agents: 48, calls: 890, color: '#06B6D4' },
    { region: 'Not Connected', admins: 3, agents: 52, calls: 980, color: '#10B981' },
    { region: 'Total Missed', admins: 2, agents: 31, calls: 620, color: '#F59E0B' }
  ]);

  const [recentActivities, setRecentActivities] = useState([
    { id: 1, type: 'admin_login', admin: 'Admin Rajesh', action: 'Logged in', time: '2 minutes ago', status: 'success' },
    { id: 2, type: 'system_alert', admin: 'System', action: 'High call volume detected', time: '5 minutes ago', status: 'warning' },
    { id: 3, type: 'agent_status', admin: 'Admin Priya', action: 'Added new agent', time: '12 minutes ago', status: 'info' },
    { id: 4, type: 'call_spike', admin: 'System', action: 'Call spike in North region', time: '18 minutes ago', status: 'alert' },
    { id: 5, type: 'admin_action', admin: 'Admin Vikram', action: 'Updated call routing', time: '25 minutes ago', status: 'success' }
  ]);

  const [topPerformers, setTopPerformers] = useState([
    { rank: 1, name: 'Admin Vikram', company: 'CallCenter Pro', score: 95.2, trend: 'up' },
    { rank: 2, name: 'Admin Rajesh', company: 'TechCorp Ltd', score: 94.5, trend: 'up' },
    { rank: 3, name: 'Admin Amit', company: 'GlobalTech', score: 92.8, trend: 'down' },
    { rank: 4, name: 'Admin Priya', company: 'BizSolutions', score: 91.2, trend: 'up' },
    { rank: 5, name: 'Admin Neha', company: 'DataPro Inc', score: 89.6, trend: 'down' }
  ]);

  const metricCards = [


    {
      title: "Total Calls",
    value: dashboardMetrics.totalCalls,
      icon: <Phone size={24} />,
      gradient: "from-blue-600 to-blue-800",
      shadowColor: "shadow-blue-500/20",
      iconBg: "bg-white/20"
    },
    {
      title: "Call Connected",
      value: dashboardMetrics.callConnected,
      icon: <PhoneCall size={24} />,
      gradient: "from-teal-600 to-teal-800",
      shadowColor: "shadow-emerald-500/20",
      iconBg: "bg-white/20"
    },
    {
      title: "Not Connected",
      value: dashboardMetrics.notConnected,
      icon: <PhoneOff size={24} />,
      gradient: "from-orange-600 to-orange-800",
      shadowColor: "shadow-red-500/20",
      iconBg: "bg-white/20"
    },
    {
      title: "Customer Missed",
      value: dashboardMetrics.customerMissed,
      icon: <PhoneMissed size={24} />,
      gradient: "from-amber-500 to-amber-600",
      shadowColor: "from-rose-600 to-rose-800",
      iconBg: "bg-white/20"
    },
    {
      title: "Total Admins",
      value: dashboardMetrics.totalAdmins,
      icon: <Shield className="w-6 h-6" />,
      gradient: "from-purple-600 to-purple-800",
      change: "+2 this month",
      changeType: "positive"
    },
    {
      title: "Total Agents",
      value: dashboardMetrics.totalAgents,
      icon: <Users className="w-6 h-6" />,
      gradient: "from-blue-600 to-blue-800",
      change: "+15 this week",
      changeType: "positive"
    },
   


      {
      title: "Avg Call Duration",
      value: `${dashboardMetrics.avgCallDuration}min`,
      icon: <Clock className="w-6 h-6" />,
      gradient: "from-emerald-600 to-emerald-800",
      change: "+0.5min improvement",
      changeType: "positive"
    },
    {
      title: "Active Users",
      value: dashboardMetrics.activeUsers,
      icon: <Activity className="w-6 h-6" />,
      gradient: "from-orange-600 to-orange-800",
      change: "Real-time",
      changeType: "neutral"
    },


  ];

  const getStatusBadge = (status) => {
    const statusStyles = {
      'Active': 'bg-emerald-100 text-emerald-800 border-emerald-200',
      'Inactive': 'bg-red-100 text-red-800 border-red-200',
      'Pending': 'bg-yellow-100 text-yellow-800 border-yellow-200'
    };
    return statusStyles[status] || 'bg-gray-100 text-gray-800 border-gray-200';
  };



  const renderOverviewTab = () => (
    <div className="space-y-8">
      {/* Metrics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {metricCards.map((card, index) => (
          <div key={index} className={`bg-gradient-to-br ${card.gradient} rounded-2xl p-6 text-white shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1`}>
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 bg-white/20 rounded-xl backdrop-blur-sm">
                {card.icon}
              </div>
              <div className="text-right">
                <div className="text-2xl font-bold">{card.value}</div>
                <div className="text-sm opacity-90">{card.title}</div>
              </div>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm opacity-75">{card.change}</span>
              {card.changeType === 'positive' && <TrendingUp className="w-4 h-4 opacity-75" />}
            </div>
          </div>
        ))}
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Call Analytics */}
        <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-bold text-gray-800">Call Analytics (24h)</h3>
            <div className="flex items-center space-x-2">
            
            </div>
          </div>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={systemMetrics}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="time" stroke="#6b7280" fontSize={12} />
                <YAxis stroke="#6b7280" fontSize={12} />
                <Tooltip 
                  contentStyle={{
                    backgroundColor: 'white',
                    border: '1px solid #e5e7eb',
                    borderRadius: '12px',
                    boxShadow: '0 10px 25px rgba(0,0,0,0.1)'
                  }}
                />
                <Area 
                  type="monotone" 
                  dataKey="calls" 
                  stackId="1" 
                  stroke="#8B5CF6" 
                  fill="#8B5CF6" 
                  fillOpacity={0.6}
                  name="Total Calls"
                />
                <Area 
                  type="monotone" 
                  dataKey="connected" 
                  stackId="2" 
                  stroke="#10B981" 
                  fill="#10B981" 
                  fillOpacity={0.6}
                  name="Connected"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Regional Performance */}
        <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-bold text-gray-800">Call Status</h3>
      
          </div>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <RechartsPieChart>
                <Pie
                  data={regionData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={120}
                  paddingAngle={5}
                  dataKey="calls"
                >
                  {regionData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip 
                  formatter={(value, name) => [`${value} calls`, name]}
                  contentStyle={{
                    backgroundColor: 'white',
                    border: '1px solid #e5e7eb',
                    borderRadius: '12px',
                    boxShadow: '0 10px 25px rgba(0,0,0,0.1)'
                  }}
                />
              </RechartsPieChart>
            </ResponsiveContainer>
          </div>
          <div className="grid grid-cols-2 gap-4 mt-4">
            {regionData.map((region, index) => (
              <div key={index} className="flex items-center space-x-3">
                <div className="w-3 h-3 rounded-full" style={{ backgroundColor: region.color }}></div>
                <div>
                  <div className="text-sm font-medium text-gray-800">{region.region}</div>
                  <div className="text-xs text-gray-500">{region.calls} calls</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Admin Performance Table */}
      <div className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden">
        <div className="p-6 border-b border-gray-100">
          <div className="flex items-center justify-between">
            <h3 className="text-xl font-bold text-gray-800">Admin Performance Overview</h3>
            <div className="flex items-center space-x-3">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                <input 
                  type="text" 
                  placeholder="Search admins..." 
                  className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                />
              </div>
           
            </div>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Admin</th>
                <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Company</th>
                <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Agents</th>
                <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Calls</th>
                <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Connected</th>
                <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Efficiency</th>
                <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
         
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {adminPerformance.map((admin) => (
                <tr key={admin.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="h-10 w-10 rounded-full bg-gradient-to-r from-purple-400 to-pink-400 flex items-center justify-center text-white font-semibold">
                        {admin.name.split(' ')[1]?.charAt(0)}
                      </div>
                      <div className="ml-4">
                        <div className="text-sm font-medium text-gray-900">{admin.name}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{admin.company}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{admin.agents}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{admin.calls}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{admin.connected}</td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="flex-1 bg-gray-200 rounded-full h-2 mr-2">
                        <div 
                          className="bg-gradient-to-r from-green-400 to-blue-500 h-2 rounded-full" 
                          style={{ width: `${admin.efficiency}%` }}
                        ></div>
                      </div>
                      <span className="text-sm font-medium text-gray-900">{admin.efficiency}%</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full border ${getStatusBadge(admin.status)}`}>
                      {admin.status}
                    </span>
                  </td>
               
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );

  const renderAnalyticsTab = () => (
    <div className="space-y-8">
      {/* Top Performers */}
      <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
        <h3 className="text-xl font-bold text-gray-800 mb-6">Top Performing Admins</h3>
        <div className="space-y-4">
          {topPerformers.map((admin) => (
            <div key={admin.rank} className="flex items-center justify-between p-4 bg-gradient-to-r from-gray-50 to-gray-100 rounded-xl hover:from-purple-50 hover:to-blue-50 transition-all duration-300">
              <div className="flex items-center space-x-4">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-white ${
                  admin.rank === 1 ? 'bg-yellow-500' : 
                  admin.rank === 2 ? 'bg-gray-400' : 
                  admin.rank === 3 ? 'bg-orange-500' : 'bg-purple-500'
                }`}>
                  {admin.rank}
                </div>
                <div>
                  <div className="font-semibold text-gray-800">{admin.name}</div>
                  <div className="text-sm text-gray-600">{admin.company}</div>
                </div>
              </div>
              <div className="flex items-center space-x-4">
                <div className="text-right">
                  <div className="font-bold text-gray-800">{admin.score}%</div>
                  <div className="text-sm text-gray-600">Efficiency</div>
                </div>
                <div className={`p-2 rounded-full ${admin.trend === 'up' ? 'bg-green-100 text-green-600' : 'bg-red-100 text-red-600'}`}>
                  {admin.trend === 'up' ? <TrendingUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Detailed Analytics Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
          <h3 className="text-xl font-bold text-gray-800 mb-6">Call Volume Trends</h3>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={systemMetrics}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="time" stroke="#6b7280" />
                <YAxis stroke="#6b7280" />
                <Tooltip 
                  contentStyle={{
                    backgroundColor: 'white',
                    border: '1px solid #e5e7eb',
                    borderRadius: '12px',
                    boxShadow: '0 10px 25px rgba(0,0,0,0.1)'
                  }}
                />
                <Line type="monotone" dataKey="calls" stroke="#8B5CF6" strokeWidth={3} dot={{ fill: '#8B5CF6', strokeWidth: 2, r: 4 }} />
                <Line type="monotone" dataKey="connected" stroke="#10B981" strokeWidth={3} dot={{ fill: '#10B981', strokeWidth: 2, r: 4 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
          <h3 className="text-xl font-bold text-gray-800 mb-6">Regional Distribution</h3>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={regionData} layout="horizontal">
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis type="number" stroke="#6b7280" />
                <YAxis dataKey="region" type="category" stroke="#6b7280" />
                <Tooltip 
                  contentStyle={{
                    backgroundColor: 'white',
                    border: '1px solid #e5e7eb',
                    borderRadius: '12px',
                    boxShadow: '0 10px 25px rgba(0,0,0,0.1)'
                  }}
                />
                <Bar dataKey="calls" fill="#8B5CF6" radius={[0, 4, 4, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );



  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                      <div className="flex items-center justify-between py-4">
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-gradient-to-r from-purple-600 to-blue-600 rounded-xl">
                  <Shield className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h1 className="text-2xl font-bold text-gray-900">Super Admin Dashboard</h1>
                  <p className="text-sm text-gray-600">Manage all admins, agents and system performance</p>
                </div>
              </div>
            </div>
            
      
          </div>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="flex space-x-8">
            {[
              { id: 'overview', name: 'Overview', icon: <BarChart3 className="w-4 h-4" /> },
              { id: 'analytics', name: 'Analytics', icon: <PieChart className="w-4 h-4" /> },
           
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center space-x-2 py-4 border-b-2 font-medium text-sm transition-colors ${
                  activeTab === tab.id
                    ? 'border-purple-500 text-purple-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                {tab.icon}
                <span>{tab.name}</span>
              </button>
            ))}
          </nav>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {activeTab === 'overview' && renderOverviewTab()}
        {activeTab === 'analytics' && renderAnalyticsTab()}
     
      </div>
    </div>
  );

  // User Management Tab

};


export default SuperAdminDashboard;