import React, { useState, useEffect } from 'react';
import { Phone, PhoneCall, PhoneOff, PhoneMissed, UserCheck, Headphones, MessageSquare, HelpCircle } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { PieChart, Pie, Cell } from 'recharts';
import { apiCall } from '../../services/authService';
import {getUserDataFromToken} from "../../utils/userDetails"

const Dashboard = () => {

const [pieData, setPieData] = useState([]);
const [deliveryData,setDeliveryData] =useState([])
const [activeAgents, setActiveAgents] = useState([]);
const [recentLoginAgents,setrecentLoginAgents] = useState([])



const DatadashboardActiveagent = async () => {
  try {
    const { adminId, userId } = getUserDataFromToken();

    const response = await apiCall({
      endpoint: "api/calldashboard/dashobard-active-agents",
      method: "POST",
      payload: { adminId, userId },
    });


    if (response.success && response.data) {
      setActiveAgents(response.data);
    } else {
      console.log("No data found, using fallback data");
      setActiveAgents([
        { id: 1, name: "John Smith", status: "Available", calls: 12, duration: "2h 15m" },
        { id: 2, name: "Emily Davis", status: "On Call", calls: 8, duration: "1h 45m" },
        { id: 3, name: "Michael Chen", status: "Available", calls: 15, duration: "3h 20m" },
        { id: 4, name: "Sarah Wilson", status: "Break", calls: 6, duration: "1h 10m" },
        { id: 5, name: "David Brown", status: "Available", calls: 11, duration: "2h 35m" },
        { id: 6, name: "Lisa Johnson", status: "On Call", calls: 9, duration: "1h 55m" },
      ]);
    }
  } catch (error) {
    console.error("Error fetching active agents:", error);
    // Optional: Fallback to mock data in case of error
 
  }
};




  //  recentLoginAgents = [
  //   { name: "John Smith", role: "Support Agent", time: "10 minutes ago" },
  //   { name: "Emily Davis", role: "Technical Support", time: "25 minutes ago" },
  //   { name: "Michael Chen", role: "Customer Service", time: "1 hour ago" }
  // ];

  let AgentlastCallActive =async ()=>{
    try {

      let response = await apiCall({
        endpoint:"api/calldashboard/dashobard-last-active-agents",
        method:"POST"
      })


      console.log(response,'responseresponse');

      if(response.success){
setrecentLoginAgents(response.data)

      }else{
        console.log("error when fetching data");
      }
      
    } catch (error) {
      console.log('error: ', error);

      
    }
  }


  
  const servicesList = [
    { name: "Customer Support", status: "Active", users: 18 },
    { name: "Technical Assistance", status: "Active", users: 12 },
    { name: "Billing Inquiries", status: "Active", users: 8 }
  ];

  const [counts, setCounts] = useState({
    totalCalls: 0,
    callConnected:0,
    notConnected: 0,
    customerMissed: 0
  });


  const fetchDashboardData = async () => {
    try {
      const { adminId, userId } = getUserDataFromToken();

      const response = await apiCall({
        endpoint: "api/calldashboard/call-dashobard",
        method: "POST",
        payload: { adminId, userId }
      });

      if (response.success) {
        const data = response.data;
        console.log('data: ', data);

        const updatedCounts = {
          totalCalls: data.total_count || 0,
          callConnected: data.connected_count || 0,
          notConnected: data.not_connected_count || 0,
          customerMissed: data.missed_count || 0
        };

        setCounts(updatedCounts);

        const updatedPieData = [
          { name: 'Call Connected', value: updatedCounts.callConnected, color: '#059669' },
          { name: 'Not Connected', value: updatedCounts.notConnected, color: '#DC2626' },
          { name: 'Customer Missed', value: updatedCounts.customerMissed, color: '#F59E0B' }
        ];


         const updateddeliveryData = [
    { category: 'To Call', value: updatedCounts.totalCalls, color: '#3B82F6' },
    { category: 'Call Connected', value: updatedCounts.callConnected, color: '#059669' },
    { category: 'Not Connected', value: updatedCounts.notConnected, color: '#DC2626' },
    { category: 'Customer Missed', value: updatedCounts.customerMissed, color: '#F59E0B' },
  ];

        setPieData(updatedPieData); // <-- set this in state

        setDeliveryData(updateddeliveryData)
      } else {
        console.log("API failed: ", response.message);
      }
    } catch (error) {
      console.log("Error: ", error);
    }
  };

useEffect(() => {

  fetchDashboardData();
  DatadashboardActiveagent()
  AgentlastCallActive()
}, []);



function getTimeAgo(secondsAgo) {
  const now = Date.now();
  const pastTime = now - secondsAgo * 1000;
  const diff = Math.floor((now - pastTime) / 1000); // difference in seconds

  if (diff < 60) return "just now";
  if (diff < 3600) {
    const mins = Math.floor(diff / 60);
    return `${mins} minute${mins > 1 ? "s" : ""} ago`;
  }
  if (diff < 86400) {
    const hrs = Math.floor(diff / 3600);
    return `${hrs} hour${hrs > 1 ? "s" : ""} ago`;
  }
  const days = Math.floor(diff / 86400);
  return `${days} day${days > 1 ? "s" : ""} ago`;
}



  // useEffect(() => {
  //   const interval = setInterval(() => {
  //     setCounts(prev => ({
  //       totalCalls: prev.totalCalls < counts.totalCalls ? prev.totalCalls + 3 : prev.totalCalls,
  //       callConnected: prev.callConnected < counts.callConnected ? prev.callConnected + 1 : prev.callConnected,
  //       notConnected: prev.notConnected < counts.notConnected ? prev.notConnected + 1 : prev.notConnected,
  //       customerMissed: prev.customerMissed < counts.customerMissed ? prev.customerMissed + 1 : prev.customerMissed
  //     }));
  //   }, 50);

  //   return () => clearInterval(interval);
  // }, []);

  const cardData = [
    {
      title: "Total Calls",
      value: counts.totalCalls,
      icon: <Phone size={24} />,
      gradient: "from-blue-500 to-blue-600",
      shadowColor: "shadow-blue-500/20",
      iconBg: "bg-white/20"
    },
    {
      title: "Call Connected",
      value: counts.callConnected,
      icon: <PhoneCall size={24} />,
      gradient: "from-emerald-500 to-emerald-600",
      shadowColor: "shadow-emerald-500/20",
      iconBg: "bg-white/20"
    },
    {
      title: "Not Connected",
      value: counts.notConnected,
      icon: <PhoneOff size={24} />,
      gradient: "from-red-500 to-red-600",
      shadowColor: "shadow-red-500/20",
      iconBg: "bg-white/20"
    },
    {
      title: "Customer Missed",
      value: counts.customerMissed,
      icon: <PhoneMissed size={24} />,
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

  const getStatusColor = (status) => {
    switch (status) {
      case 'Available': return 'text-green-600 bg-green-100';
      case 'On Call': return 'text-blue-600 bg-blue-100';
      case 'Break': return 'text-amber-600 bg-amber-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  return (
    <div className="max-w-7xl mx-auto min-h-screen">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {cardData.map((card, index) => (
          <div
            key={index}
            className={`bg-gradient-to-r ${card.gradient} rounded-xl shadow-lg ${card.shadowColor} p-6 transition-all duration-300 hover:shadow-xl hover:-translate-y-2 transform relative overflow-hidden`}
          >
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

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
          <h2 className="text-xl font-semibold text-gray-800 mb-6">Delivery Report</h2>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={deliveryData}
                margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis 
                  dataKey="category" 
                  stroke="#6b7280"
                  fontSize={12}
                  angle={-45}
                  textAnchor="end"
                  height={80}
                />
                <YAxis stroke="#6b7280" />
                <Tooltip 
                  contentStyle={{
                    backgroundColor: 'white',
                    border: '1px solid #e5e7eb',
                    borderRadius: '8px',
                    boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
                  }}
                />
                <Bar 
                  dataKey="value" 
                  fill="#8884d8"
                  radius={[4, 4, 0, 0]}
                >
                  {deliveryData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Pie Chart */}
        <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
          <h2 className="text-xl font-semibold text-gray-800 mb-6">Call Status</h2>
          <div className="h-80 flex flex-col items-center justify-center">
            <ResponsiveContainer width="100%" height="80%">
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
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
            <div className="flex justify-center flex-wrap gap-4 mt-4">
              <div className="flex items-center">
                <div className="w-3 h-3 rounded-full bg-emerald-600 mr-2"></div>
                <span className="text-sm text-gray-600 font-medium">Connected</span>
              </div>
              <div className="flex items-center">
                <div className="w-3 h-3 rounded-full bg-red-600 mr-2"></div>
                <span className="text-sm text-gray-600 font-medium">Not Connected</span>
              </div>
              <div className="flex items-center">
                <div className="w-3 h-3 rounded-full bg-amber-600 mr-2"></div>
                <span className="text-sm text-gray-600 font-medium">Missed</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
          <h2 className="text-xl font-semibold text-gray-800 mb-6">Active Agents</h2>
          <div className="overflow-hidden">
            <div className="space-y-3 max-h-80 overflow-y-auto">
              {activeAgents.map((agent) => (
                <div key={agent.id} className="flex items-center justify-between p-3 hover:bg-gray-50 transition-colors rounded-lg border border-gray-100">
                  <div className="flex items-center space-x-3">
                    <div className="h-10 w-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-600">
                      <UserCheck size={18} />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-800">{agent.emp_id}</p>
                      <p className="text-xs text-gray-500">{agent.total_calls} calls • {agent.total_call_duration}</p>
                    </div>
                  </div>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(agent.status)}`}>
                    {agent.status}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Services */}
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

        {/* Recent Login Agents */}
        <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
          <h2 className="text-xl font-semibold text-gray-800 mb-6">Recent Login Agents</h2>
          <div className="space-y-4">
            {recentLoginAgents.map((agent, index) => (
              <div key={index} className={`flex items-center p-4 hover:bg-gray-50 transition-colors rounded-lg ${index < recentLoginAgents.length - 1 ? 'border-b border-gray-100' : ''}`}>
                <div className="h-12 w-12 rounded-full bg-purple-100 flex items-center justify-center text-purple-600 mr-4">
                  <UserCheck size={20} />
                </div>
                <div>




                  <p className="text-sm font-medium text-gray-800">{agent.emp_id}</p>
                  <div className="flex items-center justify-between">
                    <p className="text-xs text-gray-500">Customer Service</p>
                    <span className="text-xs text-purple-600 ml-3 font-medium">{getTimeAgo(agent.total_call_duration)}</span>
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