import React, { useState, useEffect } from 'react';
import { Users, Briefcase, LogIn, UserCog, Phone, PhoneOff, PhoneCall, UserCheck, Headphones, MessageSquare, HelpCircle } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { PieChart, Pie, Cell } from 'recharts';

const Dashboard = () => {
  const callData = [
    { day: 'Mon', answered: 45, dropped: 12, total: 57 },
    { day: 'Tue', answered: 52, dropped: 15, total: 67 },
    { day: 'Wed', answered: 49, dropped: 10, total: 59 },
    { day: 'Thu', answered: 63, dropped: 8, total: 71 },
    { day: 'Fri', answered: 55, dropped: 14, total: 69 },
    { day: 'Sat', answered: 37, dropped: 7, total: 44 },
    { day: 'Sun', answered: 30, dropped: 5, total: 35 },
  ];

  const pieData = [
    { name: 'Answered Calls', value: 331, color: '#059669' },
    { name: 'Dropped Calls', value: 71, color: '#6B7280' },
  ];

  const totalCalls = pieData.reduce((sum, item) => sum + item.value, 0);
  const recentLoginAgents = [
    { name: "John Smith", role: "Support Agent", time: "10 minutes ago" },
    { name: "Emily Davis", role: "Technical Support", time: "25 minutes ago" },
    { name: "Michael Chen", role: "Customer Service", time: "1 hour ago" }
  ];
  
  const servicesList = [
    { name: "Customer Support", status: "Active", users: 18 },
    { name: "Technical Assistance", status: "Active", users: 12 },
    { name: "Billing Inquiries", status: "Active", users: 8 }
  ];

  const [counts, setCounts] = useState({
    agents: 0,
    services: 0,
    loginAgents: 0,
    supervisors: 0
  });

  const targetCounts = {
    agents: 68,
    services: 24,
    loginAgents: 42,
    supervisors: 12
  };

  useEffect(() => {
    const interval = setInterval(() => {
      setCounts(prev => ({
        agents: prev.agents < targetCounts.agents ? prev.agents + 1 : prev.agents,
        services: prev.services < targetCounts.services ? prev.services + 1 : prev.services,
        loginAgents: prev.loginAgents < targetCounts.loginAgents ? prev.loginAgents + 1 : prev.loginAgents,
        supervisors: prev.supervisors < targetCounts.supervisors ? prev.supervisors + 1 : prev.supervisors
      }));
    }, 50);

    return () => clearInterval(interval);
  }, []);

  const cardData = [
    {
      title: "Total Agents",
      value: counts.agents,
      icon: <Users size={24} />,
      gradient: "from-blue-500 to-blue-600",
      shadowColor: "shadow-blue-500/20",
      iconBg: "bg-white/20"
    },
    {
      title: "Total Services",
      value: counts.services,
      icon: <Briefcase size={24} />,
      gradient: "from-emerald-500 to-emerald-600",
      shadowColor: "shadow-emerald-500/20",
      iconBg: "bg-white/20"
    },
    {
      title: "Login Agents",
      value: counts.loginAgents,
      icon: <LogIn size={24} />,
      gradient: "from-purple-500 to-purple-600",
      shadowColor: "shadow-purple-500/20",
      iconBg: "bg-white/20"
    },
    {
      title: "Total Supervisors",
      value: counts.supervisors,
      icon: <UserCog size={24} />,
      gradient: "from-amber-500 to-amber-600",
      shadowColor: "shadow-amber-500/20",
      iconBg: "bg-white/20"
    }
  ];

  const renderCustomizedLabel = ({ cx, cy, midAngle, innerRadius, outerRadius, percent, index, name }) => {
    const RADIAN = Math.PI / 180;
    const radius = outerRadius * 1.1;
    const x = cx + radius * Math.cos(-midAngle * RADIAN);
    const y = cy + radius * Math.sin(-midAngle * RADIAN);

    return (
      <text
        x={x}
        y={y}
        fill={pieData[index].color}
        textAnchor={x > cx ? 'start' : 'end'}
        dominantBaseline="central"
        fontSize="12"
        fontWeight="500"
      >
        {`${name.split(' ')[0]}: ${(percent * 100).toFixed(0)}%`}
      </text>
    );
  };

  return (
    <div className="max-w-7xl mx-auto min-h-screen">
      {/* Enhanced Top Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {cardData.map((card, index) => (
          <div
            key={index}
            className={`bg-gradient-to-r ${card.gradient} rounded-xl shadow-lg ${card.shadowColor} p-6 transition-all duration-300 hover:shadow-xl hover:-translate-y-2 transform relative overflow-hidden`}
          >
            {/* Background Pattern */}
            <div className="absolute top-0 right-0 w-20 h-20 bg-white/10 rounded-full -translate-y-4 translate-x-4"></div>
            <div className="absolute bottom-0 left-0 w-16 h-16 bg-white/5 rounded-full translate-y-4 -translate-x-4"></div>
            
            <div className="relative z-1">
              <div className="flex items-center justify-between mb-4">
                <h2 className="font-semibold text-white/90 text-sm uppercase tracking-wide">{card.title}</h2>
                <div className={`p-3 rounded-lg ${card.iconBg} backdrop-blur-sm`}>
                  <span className="text-white">{card.icon}</span>
                </div>
              </div>
              <p className="text-2xl font-bold text-white mb-2">{card.value}</p>
              <div className="w-full bg-white/20 rounded-full h-1">
                <div className="bg-white rounded-full h-1 w-3/4 transition-all duration-1000"></div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white rounded-xl shadow-lg p-6 border border-gray-100">
          <h2 className="text-xl font-semibold text-gray-800 mb-6">7 Days Calls Details</h2>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart
                data={callData}
                margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="day" stroke="#6b7280" />
                <YAxis stroke="#6b7280" />
                <Tooltip 
                  contentStyle={{
                    backgroundColor: 'white',
                    border: '1px solid #e5e7eb',
                    borderRadius: '8px',
                    boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
                  }}
                />
                <Legend />
                <Line
                  type="monotone"
                  dataKey="answered"
                  name="Answered Calls"
                  stroke="#059669"
                  strokeWidth={3}
                  activeDot={{ r: 6, fill: '#059669' }}
                />
                <Line
                  type="monotone"
                  dataKey="dropped"
                  name="Dropped Calls"
                  stroke="#6B7280"
                  strokeWidth={3}
                  activeDot={{ r: 6, fill: '#6B7280' }}
                />
                <Line
                  type="monotone"
                  dataKey="total"
                  name="Total Calls"
                  stroke="#1D4ED8"
                  strokeWidth={3}
                  activeDot={{ r: 6, fill: '#1D4ED8' }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
          <h2 className="text-xl font-semibold text-gray-800 mb-6">Total Calls</h2>
          <div className="h-64 flex flex-col items-center justify-center">
            <ResponsiveContainer width="100%" height="80%">
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  fill="#8884d8"
                  paddingAngle={5}
                  dataKey="value"
                  labelLine={false}
                  label={renderCustomizedLabel}
                >
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip 
                  formatter={(value) => [`${value} calls`, '']}
                  contentStyle={{
                    backgroundColor: 'white',
                    border: '1px solid #e5e7eb',
                    borderRadius: '8px',
                    boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
            <div className="flex justify-center space-x-4 mt-2">
              <div className="flex items-center">
                <div className="w-3 h-3 rounded-full bg-emerald-600 mr-2"></div>
                <span className="text-sm text-gray-600 font-medium">Answered</span>
              </div>
              <div className="flex items-center">
                <div className="w-3 h-3 rounded-full bg-gray-500 mr-2"></div>
                <span className="text-sm text-gray-600 font-medium">Dropped</span>
              </div>
              <div className="flex items-center">
                <div className="w-3 h-3 rounded-full bg-blue-700 mr-2"></div>
                <span className="text-sm text-gray-600 font-medium">Total: {totalCalls}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-8">
        <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
          <h2 className="text-xl font-semibold text-gray-800 mb-6">Recent Call Activities</h2>
          <div className="space-y-4">
            <div className="flex items-center p-4 border-b border-gray-100 hover:bg-gray-50 transition-colors rounded-lg">
              <div className="h-12 w-12 rounded-full bg-green-100 flex items-center justify-center text-green-600 mr-4">
                <PhoneCall size={20} />
              </div>
              <div>
                <p className="text-sm font-medium text-gray-800">Customer support call completed</p>
                <p className="text-xs text-gray-500">2 hours ago</p>
              </div>
            </div>
            <div className="flex items-center p-4 border-b border-gray-100 hover:bg-gray-50 transition-colors rounded-lg">
              <div className="h-12 w-12 rounded-full bg-red-100 flex items-center justify-center text-red-600 mr-4">
                <PhoneOff size={20} />
              </div>
              <div>
                <p className="text-sm font-medium text-gray-800">Dropped call from customer</p>
                <p className="text-xs text-gray-500">4 hours ago</p>
              </div>
            </div>
            <div className="flex items-center p-4 hover:bg-gray-50 transition-colors rounded-lg">
              <div className="h-12 w-12 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 mr-4">
                <Phone size={20} />
              </div>
              <div>
                <p className="text-sm font-medium text-gray-800">Incoming call transferred to specialist</p>
                <p className="text-xs text-gray-500">Yesterday</p>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
          <h2 className="text-xl font-semibold text-gray-800 mb-6">Services</h2>
          <div className="space-y-4">
            {servicesList.map((service, index) => (
              <div key={index} className={`flex items-center p-4 hover:bg-gray-50 transition-colors rounded-lg ${index < servicesList.length - 1 ? 'border-b border-gray-100' : ''}`}>
                <div className="h-12 w-12 rounded-full bg-green-100 flex items-center justify-center text-green-600 mr-4">
                  {index === 0 ? <Headphones size={20} /> : 
                   index === 1 ? <HelpCircle size={20} /> : 
                   <MessageSquare size={20} />}
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-gray-800">{service.name}</p>
                  <div className="flex items-center justify-between">
                    <p className="text-xs text-gray-500">{service.status}</p>
                    <span className="text-xs text-green-600 ml-3 font-medium">{service.users} users</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
          <h2 className="text-xl font-semibold text-gray-800 mb-6">Recent Login Agents</h2>
          <div className="space-y-4">
            {recentLoginAgents.map((agent, index) => (
              <div key={index} className={`flex items-center p-4 hover:bg-gray-50 transition-colors rounded-lg ${index < recentLoginAgents.length - 1 ? 'border-b border-gray-100' : ''}`}>
                <div className="h-12 w-12 rounded-full bg-purple-100 flex items-center justify-center text-purple-600 mr-4">
                  <UserCheck size={20} />
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-800">{agent.name}</p>
                  <div className="flex items-center justify-between">
                    <p className="text-xs text-gray-500">{agent.role}</p>
                    <span className="text-xs text-purple-600 ml-3 font-medium">{agent.time}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;