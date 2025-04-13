import Login from "./pages/login/Login";
import Home from "./pages/Home";
import Training from "./pages/Training";
import Support from "./pages/support";
import Questionnaire from "./pages/questionnaire";
import Analytics from "./pages/analytics";
import Result from "./pages/result";
import UserRole from "./pages/userrole";
import TrainingMatirial from "./pages/trainingMatirial";
import ProtectedRoute from "./Components/ProtectedRoute";
import UserList from "./Components/card/ActualTable";
import MuiTable from "./Components/Table";
import Mu from "./Components/CourseCategory";
import Page from "./pages/Page";
import AdminTicketDashboard from "./Components/AdminTicketDashboard";

// Public routes (no authentication required)
export const publicRoutes = [
  { path: "/", element: <Login /> }, { path: "/mui", element: <UserList/>}
];

// Protected routes (authentication required)
const routes = [
  { 
    path: "/home", 
    element: <Home /> 
  },
  {
path: "/page",  
element: <Page/>
  },
  { 
    path: "/training", 
    element:<Training />
  },
  { 
    path: "/questionnaire", 
    element:<Questionnaire />
  },
  
  {
    path:"/table",
    element: <MuiTable/>
  }, {
    path:"/support",
    element: <Support/>
  },
  


  {
    path:"/mu",
    element: <Mu/>

  },

  {
    path:"/muoo",
    element: <AdminTicketDashboard/>

  }
  // { 
  //   path: "support", 
  //   element: <Support />
  // },
  // { 
  //   path: "/analytics", 
  //   element: <ProtectedRoute><Analytics /></ProtectedRoute> 
  // },
  // { 
  //   path: "/result", 
  //   element: <ProtectedRoute><Result /></ProtectedRoute> 
  // },
  // { 
  //   path: "/userrole", 
  //   element: <ProtectedRoute><UserRole /></ProtectedRoute> 
  // },
  // { 
  //   path: "/trainig-material", 
  //   element: <ProtectedRoute><TrainingMatirial /></ProtectedRoute> 
  // },
];

export default routes;
