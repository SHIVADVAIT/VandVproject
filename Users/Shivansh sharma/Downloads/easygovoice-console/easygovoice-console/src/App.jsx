import React, { useEffect } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
  useNavigate,
  useLocation,
} from "react-router-dom";
import './App.css';
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import ForgotPassword from "./pages/ForgotPassword";
import Layout from "./Components/Layout";
import AgentList from "./pages/AgentList";
import AddAgent from "./pages/AddAgent";
import TodayCallReport from "./pages/TodayCallReport";
import HistoricalCalls from "./pages/HistoricalCalls";
import AgentWiseReports from "./pages/AgentWiseReports";
import Click2CallDashboard from "./pages/click2call/Dashboard";
import AuthGuard from "./guards/AuthGuards";
import CallReport from "./pages/click2call/CallReport";
import ExceedCallReport from "./pages/click2call/ExceedCallReport";
import TodayLiveAgents from "./pages/click2call/TodayLiveAgents";
import MisReport from "./pages/click2call/MisReport";
import Profile from "./pages/Profile";
import DeveloperTool from "./pages/DeveloperTool";
import ChangesPassword from "./pages/ChangesPassword";
import SuperAdminDashboard from '../src/pages/superadmin/superAdminDashboard';
import ManageUser from '../src/pages/superadmin/manageUser';
import SuperAdminLiveAgents from '../src/pages/superadmin/superAdminLiveAgents';
import TransactionHistoryReport from "./pages/transaction";
import SearchResults from "./pages/develop";
import SeatAvailability from "./pages/SeatAvailability";
import UserCallReport from "./pages/UserCallReport";
import Practic from "./pages/practic";
import AutoDailerDataAllot from "./pages/prac";
import Home from "./pages/HomePage";
import SearchComponent from "./pages/train";

const LayoutRoute = ({ element }) => {
  return (
    <Layout>
      {element}
    </Layout>
  );
};

const AppWrapper = () => {
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    try {
      const userData = JSON.parse(localStorage.getItem("user_cred"));

      // If user is logged in and on root path, redirect based on user type
      if (userData && userData.user && location.pathname === "/") {
        console.log('userData.user: ', userData.user);
        if (userData.user.userType === "admin") {
          navigate("/click2call/dashboard", { replace: true });
        } else if (userData.user.userType === "user") {
          navigate("/user-dashboard", { replace: true });
        }
         else if (userData.user.userType === "superadmin") {
          navigate("/super-admin", { replace: true });
        }
      }
    } catch (error) {
      console.error("Error parsing user data:", error);
      // Clear corrupted data
      localStorage.removeItem("user_cred");
    }
  }, [navigate, location.pathname]);

  return (
    <Routes>
      {/* Public Routes */}
      <Route path="/" element={<Login />} />
      <Route path="/forgot-password" element={<ForgotPassword />} />

      {/* Protected Routes - All wrapped with AuthGuard */}
      <Route
        path="/dashboard"
        element={
          <AuthGuard>
            <LayoutRoute element={<Dashboard />} />
          </AuthGuard>
        }
      />

      {/* Add user-dashboard route if missing */}
      <Route
        path="/user-dashboard"
        element={
          <AuthGuard>
            <LayoutRoute element={<Dashboard />} />
          </AuthGuard>
        }
      />

      <Route
        path="/profile"
        element={
          <AuthGuard>
            <LayoutRoute element={<Profile />} />
          </AuthGuard>
        }
      />

      <Route
        path="/agents/list"
        element={
          <AuthGuard>
            <LayoutRoute element={<AgentList />} />
          </AuthGuard>
        }
      />

 <Route
        path="/searchs"
        element={
           
            <LayoutRoute element={<SearchResults/>} />
         
        }
      />
      
 <Route
        path="/seatavailablity"
        element={
           
            <LayoutRoute element={<SeatAvailability/>} />
         
        }
      />

      <Route
        path="/practic"
        element={
           
            <LayoutRoute element={<Practic/>} />
         
        }
      />

      <Route
        path="/prachilst"
        element={
           
            <LayoutRoute element={<AutoDailerDataAllot />} />
         
        }
      />
      

       <Route
        path="/cas"
        element={
           
            <LayoutRoute element={<UserCallReport/>} />
         
        }
      />
      
      <Route
        path="/transactions"
        element={
           
            <LayoutRoute element={<TransactionHistoryReport />} />
         
        }
      />

      <Route
        path="/reports/today"
        element={
          <AuthGuard>
            <LayoutRoute element={<TodayCallReport />} />
          </AuthGuard>
        }
      />

      <Route
        path="/reports/call/history"
        element={
          <AuthGuard>
            <LayoutRoute element={<HistoricalCalls />} />
          </AuthGuard>
        }
      />

      <Route
        path="/reports/agent-wise"
        element={
          <AuthGuard>
            <LayoutRoute element={<AgentWiseReports />} />
          </AuthGuard>
        }
      />

      <Route
        path="/click2call/dashboard"
        element={
          <AuthGuard>
            <LayoutRoute element={<Click2CallDashboard />} />
          </AuthGuard>
        }
      />

      <Route
        path="/click2call/calls-report"
        element={
          <AuthGuard>
            <LayoutRoute element={<CallReport />} />
          </AuthGuard>
        }
      />

      <Route
        path="/click2call/exceed-calls-report"
        element={
          <AuthGuard>
            <LayoutRoute element={<ExceedCallReport />} />
          </AuthGuard>
        }
      />

      <Route
        path="/click2call/today-live-agents"
        element={
          <AuthGuard>
            <LayoutRoute element={<TodayLiveAgents />} />
          </AuthGuard>
        }
      />

      <Route
        path="/click2call/mis-report"
        element={
          <AuthGuard>
            <LayoutRoute element={<MisReport />} />
          </AuthGuard>
        }
      />

      <Route
        path="/developer-tool"
        element={
          <AuthGuard>
            <LayoutRoute element={<DeveloperTool />} />
          </AuthGuard>
        }
      />
      <Route
        path="/change-password"
        element={
          <AuthGuard>
            <LayoutRoute element={<ChangesPassword />} />
          </AuthGuard>
        }
      />

      <Route
        path="/home-page"
        element={
             <LayoutRoute element={<Home />} />
         }
      /><Route
        path="/tren"
        element={
             <LayoutRoute element={<SearchComponent />} />
         }
      />

 
      {/* Fallback route */}
      <Route path="*" element={<Navigate to="/" replace />} />


{/* {All Super Admin Routes} */}

  <Route
        path="/super-admin"
        element={
          <AuthGuard>
            <LayoutRoute element={<SuperAdminDashboard />} />
          </AuthGuard>
        }
      />
<Route
        path="/super-admin-live-agents"
        element={
          <AuthGuard>
            <LayoutRoute element={<SuperAdminLiveAgents />} />
          </AuthGuard>
        }
      />

        <Route
        path="/manage-user"
        element={
          <AuthGuard>
            <LayoutRoute element={<ManageUser />} />
          </AuthGuard>
        }
      />



      
    </Routes>



  );
};

// Main App component
function App() {
  return (
    <Router>
      <AppWrapper />
    </Router>
  );
}

export default App;