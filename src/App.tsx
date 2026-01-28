import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { RoleProvider } from "./contexts/RoleContext";
import { AuthProvider } from "./contexts/AuthContext";
import { ProtectedRoute } from "./components/ProtectedRoute";
import Splash from "./pages/Splash";
import Login from "./pages/Login";
import Blocked from "./pages/Blocked";
import DevicePairing from "./pages/DevicePairing";
import KidHome from "./pages/kid/KidHome";
import KidAllowedApps from "./pages/kid/KidAllowedApps";
import KidProfile from "./pages/kid/KidProfile";
import KidRequestAccess from "./pages/kid/KidRequestAccess";
import ParentDashboard from "./pages/parent/ParentDashboard";
import ParentActivity from "./pages/parent/ParentActivity";
import ParentDevices from "./pages/parent/ParentDevices";
import ParentAccessRequests from "./pages/parent/ParentAccessRequests";
import ParentSettings from "./pages/parent/ParentSettings";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <RoleProvider>
      <AuthProvider>
        <TooltipProvider>
          <Toaster />
          <Sonner />
          <BrowserRouter>
            <Routes>
              <Route path="/" element={<Login />} />
              <Route path="/login" element={<Login />} />
              <Route path="/splash" element={<Splash />} />
              
              {/* Kid Routes */}
              <Route path="/kid/home" element={<ProtectedRoute><KidHome /></ProtectedRoute>} />
              <Route path="/kid/apps" element={<ProtectedRoute><KidAllowedApps /></ProtectedRoute>} />
              <Route path="/kid/profile" element={<ProtectedRoute><KidProfile /></ProtectedRoute>} />
              <Route path="/kid/request" element={<ProtectedRoute><KidRequestAccess /></ProtectedRoute>} />
              <Route path="/kid/blocked" element={<ProtectedRoute><Blocked /></ProtectedRoute>} />
              <Route path="/kid/pairing" element={<ProtectedRoute><DevicePairing /></ProtectedRoute>} />
              
              {/* Redirect old routes to new structure */}
              <Route path="/home" element={<Navigate to="/kid/home" replace />} />
              <Route path="/profile" element={<Navigate to="/kid/profile" replace />} />
              
              {/* Parent Routes */}
              <Route path="/parent/dashboard" element={<ProtectedRoute><ParentDashboard /></ProtectedRoute>} />
              <Route path="/parent/activity" element={<ProtectedRoute><ParentActivity /></ProtectedRoute>} />
              <Route path="/parent/devices" element={<ProtectedRoute><ParentDevices /></ProtectedRoute>} />
              <Route path="/parent/access-requests" element={<ProtectedRoute><ParentAccessRequests /></ProtectedRoute>} />
              <Route path="/parent/settings" element={<ProtectedRoute><ParentSettings /></ProtectedRoute>} />
              
              {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
              <Route path="*" element={<NotFound />} />
            </Routes>
          </BrowserRouter>
        </TooltipProvider>
      </AuthProvider>
    </RoleProvider>
  </QueryClientProvider>
);

export default App;
