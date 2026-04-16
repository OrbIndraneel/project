import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AppProvider } from "./context/AppContext";
import { ProtectedRoute } from "./components/shared/ProtectedRoute";
import { PublicRoute } from "./components/shared/PublicRoute";
import { AppLayout } from "./components/layout/AppLayout";
import { Landing } from "./pages/shared/Landing";
import { AuthPage } from "./pages/auth/AuthPage";
import { NgoDashboard } from "./pages/ngo/Dashboard";
import { PostTask } from "./pages/ngo/PostTask";
import { VolunteerDashboard } from "./pages/volunteer/Dashboard";
import { AvailableTasks } from "./pages/volunteer/AvailableTasks";
import { MyTasks } from "./pages/volunteer/MyTasks";
import { Alerts } from "./pages/shared/Alerts";
import { Leaderboard } from "./pages/shared/Leaderboard";

function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<PublicRoute><Landing /></PublicRoute>} />
          <Route path="/login" element={<PublicRoute><AuthPage /></PublicRoute>} />
          <Route path="/register" element={<PublicRoute><AuthPage /></PublicRoute>} />
          
          {/* Protected NGO Routes */}
          <Route path="/ngo" element={
            <ProtectedRoute allowedRoles={['ngo']}>
              <AppLayout><NgoDashboard /></AppLayout>
            </ProtectedRoute>
          } />
          <Route path="/ngo/post" element={
            <ProtectedRoute allowedRoles={['ngo']}>
               <AppLayout><PostTask /></AppLayout>
            </ProtectedRoute>
          } />

          {/* Protected Volunteer Routes */}
          <Route path="/volunteer" element={
            <ProtectedRoute allowedRoles={['volunteer']}>
              <AppLayout><VolunteerDashboard /></AppLayout>
            </ProtectedRoute>
          } />
          <Route path="/volunteer/tasks" element={
            <ProtectedRoute allowedRoles={['volunteer']}>
               <AppLayout><AvailableTasks /></AppLayout>
            </ProtectedRoute>
          } />
          <Route path="/volunteer/my-tasks" element={
            <ProtectedRoute allowedRoles={['volunteer']}>
               <AppLayout><MyTasks /></AppLayout>
            </ProtectedRoute>
          } />

          {/* Shared Protected Routes */}
          <Route path="/alerts" element={
            <ProtectedRoute allowedRoles={['volunteer', 'ngo']}>
               <AppLayout><Alerts /></AppLayout>
            </ProtectedRoute>
          } />
          <Route path="/leaderboard" element={
            <ProtectedRoute allowedRoles={['volunteer', 'ngo']}>
               <AppLayout><Leaderboard /></AppLayout>
            </ProtectedRoute>
          } />
        </Routes>
      </BrowserRouter>
    </AppProvider>
  );
}

export default App;
