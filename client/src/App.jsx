import { Routes, Route, useLocation } from "react-router-dom";
import Navbar from "./components/layout/Navbar";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import ProtectedRoute from "./components/auth/ProtectedRoute";
import RoleBasedRoute from "./components/auth/RoleBasedRoute";
import ApplicantDashboard from "./pages/ApplicantDashboard";
import PosterDashboard from "./pages/PosterDashboard";
import CreateTask from "./pages/CreateTask";
import MyTasks from "./pages/MyTasks";
import ExploreTasks from "./pages/ExploreTasks";
import TaskDetails from "./pages/TaskDetails";
import TaskApplications from "./pages/TaskApplications";
import SavedTasks from "./pages/SavedTasks";
import Notifications from "./pages/Notifications";

function App() {
  const location = useLocation();
  const isDashboard =
    location.pathname === "/applicant/dashboard" ||
    location.pathname === "/poster/dashboard";

  return (
    <div className="min-h-screen bg-page text-body">
      {!isDashboard && <Navbar />}

      <div key={location.pathname} className="route-enter">
        <Routes>
          <Route path="/register" element={<Register />} />
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/tasks" element={<ExploreTasks />} />
          <Route path="/tasks/:id" element={<TaskDetails />} />

          <Route element={<ProtectedRoute />}>
            <Route path="/notifications" element={<Notifications />} />

            <Route element={<RoleBasedRoute allowedRole="applicant" />}>
              <Route path="/applicant/dashboard" element={<ApplicantDashboard />} />
              <Route path="/saved-tasks" element={<SavedTasks />} />
            </Route>

            <Route element={<RoleBasedRoute allowedRole="poster" />}>
              <Route path="/poster/dashboard" element={<PosterDashboard />} />
              <Route path="/tasks/create" element={<CreateTask />} />
              <Route path="/tasks/:id/edit" element={<CreateTask />} />
              <Route path="/my-tasks" element={<MyTasks />} />
              <Route path="/poster/tasks/:taskId/applications" element={<TaskApplications />} />
            </Route>
          </Route>
        </Routes>
      </div>
    </div>
  );
}

export default App;
