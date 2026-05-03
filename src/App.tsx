import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider } from "@/contexts/AuthContext";
import ProtectedRoute from "@/components/ProtectedRoute";
import DashboardLayout from "@/components/layout/DashboardLayout";

// Pages
import LoginPage from "./pages/LoginPage";
import AdminDashboard from "./pages/admin/AdminDashboard";
import AddManager from "./pages/admin/AddManager";
import ViewManagers from "./pages/admin/ViewManagers";
import AdminTeams from "./pages/admin/AdminTeams";
import AdminAnalytics from "./pages/admin/AdminAnalytics";
import ManagerDashboard from "./pages/manager/ManagerDashboard";
import ManagerTeams from "./pages/manager/ManagerTeams";
import AssignWork from "./pages/manager/AssignWork";
import ManagerPerformance from "./pages/manager/ManagerPerformance";
import LeaderDashboard from "./pages/leader/LeaderDashboard";
import LeaderTeam from "./pages/leader/LeaderTeam";
import AssignTask from "./pages/leader/AssignTask";
import LeaderApprovals from "./pages/leader/LeaderApprovals";
import LeaderReports from "./pages/leader/LeaderReports";
import EmployeeDashboard from "./pages/employee/EmployeeDashboard";
import EmployeeTasks from "./pages/employee/EmployeeTasks";
import SubmitWork from "./pages/employee/SubmitWork";
import ChatPage from "./pages/shared/ChatPage";
import DocumentsPage from "./pages/shared/DocumentsPage";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <AuthProvider>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Navigate to="/login" replace />} />
            <Route path="/login" element={<LoginPage />} />

            {/* Admin Routes */}
            <Route path="/admin" element={<ProtectedRoute allowedRoles={['admin']}><DashboardLayout /></ProtectedRoute>}>
              <Route path="dashboard" element={<AdminDashboard />} />
              <Route path="add-manager" element={<AddManager />} />
              <Route path="managers" element={<ViewManagers />} />
              <Route path="teams" element={<AdminTeams />} />
              <Route path="analytics" element={<AdminAnalytics />} />
              <Route path="chat" element={<ChatPage />} />
              <Route path="documents" element={<DocumentsPage />} />
            </Route>

            {/* Manager Routes */}
            <Route path="/manager" element={<ProtectedRoute allowedRoles={['manager']}><DashboardLayout /></ProtectedRoute>}>
              <Route path="dashboard" element={<ManagerDashboard />} />
              <Route path="teams" element={<ManagerTeams />} />
              <Route path="assign-work" element={<AssignWork />} />
              <Route path="performance" element={<ManagerPerformance />} />
              <Route path="chat" element={<ChatPage />} />
              <Route path="documents" element={<DocumentsPage />} />
            </Route>

            {/* Team Leader Routes */}
            <Route path="/leader" element={<ProtectedRoute allowedRoles={['leader']}><DashboardLayout /></ProtectedRoute>}>
              <Route path="dashboard" element={<LeaderDashboard />} />
              <Route path="team" element={<LeaderTeam />} />
              <Route path="assign-task" element={<AssignTask />} />
              <Route path="approvals" element={<LeaderApprovals />} />
              <Route path="reports" element={<LeaderReports />} />
              <Route path="chat" element={<ChatPage />} />
              <Route path="documents" element={<DocumentsPage />} />
            </Route>

            {/* Employee Routes */}
            <Route path="/employee" element={<ProtectedRoute allowedRoles={['employee']}><DashboardLayout /></ProtectedRoute>}>
              <Route path="dashboard" element={<EmployeeDashboard />} />
              <Route path="tasks" element={<EmployeeTasks />} />
              <Route path="submit-work" element={<SubmitWork />} />
              <Route path="chat" element={<ChatPage />} />
              <Route path="documents" element={<DocumentsPage />} />
            </Route>

            <Route path="*" element={<Navigate to="/login" replace />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </AuthProvider>
  </QueryClientProvider>
);

export default App;
