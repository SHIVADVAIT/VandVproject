import { React, useEffect, useState } from "react";
import { Route, Routes, useLocation, useNavigate } from "react-router-dom";
import "./App.css";
import Sidebar from "./Components/header/Sidebar";
import routes, { publicRoutes } from "./routes";
import { useSelector } from "react-redux";
import { ParentContain } from "./style/Home";
import StudentHome from './Components/student/Home';
import Profile from './Components/student/Profile';
import { Toaster } from 'react-hot-toast';
import NotFound from "./Components/NotFound";

function App() {
  const Drawer = useSelector((state) => state.drawer);
  const location = useLocation();
  const navigate = useNavigate();

  // List of public paths that don't need authentication
  const publicPaths = ["/", "/forgot", "/get-otp", "/send-otp", "/new-password"];
  const showHeaderFooter = !publicPaths.includes(location.pathname);

  const [user, setUser] = useState({
    id: 'user123',
    name: 'Manthan',
    role: 'student',
    email: 'mail@manthanitsolutions.com',
    coursesEnrolled: 0,
    hoursSpent: 0,
    certificates: 0
  });

  useEffect(() => {
    // Removed the authentication checks and redirects
  }, [navigate, location.pathname]);

  return (
    <>
      {showHeaderFooter && <Sidebar />}

      <ParentContain
        className={showHeaderFooter ? (Drawer ? " " : "DrawerOpen") : ""}
      >
        <Routes>
          {/* Public Routes */}
          {publicRoutes.map((route, index) => (
            <Route key={`public-${index}`} path={route.path} element={route.element} />
          ))}

          {/* All Routes are now accessible */}
          {routes.map((route, index) => (
            <Route key={`route-${index}`} path={route.path} element={route.element} />
          ))}

          {/* Direct access to Student Dashboard and Profile */}
          <Route
            path="/student-dashboard"
            element={<StudentHome user={user} setUser={setUser} />}
          />
          <Route
            path="/profile"
            element={<Profile user={user} setUser={setUser} />}
          />

          {/* 404 Not Found Route */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </ParentContain>
      <Toaster position="bottom-right" />
    </>
  );
}

export default App;
