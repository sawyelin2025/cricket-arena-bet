
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { MainLayout } from "./components/layout/main-layout";

// Import pages
import LandingPage from "./pages/Landing";
import UserDashboard from "./pages/user/Dashboard";
import LiveScores from "./pages/LiveScores";
import Schedules from "./pages/Schedules";
import Series from "./pages/Series";
import Teams from "./pages/Teams";
import Players from "./pages/Players";
import PlayerDetails from "./pages/PlayerDetails";
import MatchDetails from "./pages/MatchDetails";
import NotFound from "./pages/NotFound";
import WalletPage from "./pages/Wallet";
import AdminDashboard from "./pages/admin/Dashboard";
import AdminMatches from "./pages/admin/Matches";
import AdminUsers from "./pages/admin/Users";
import AdminCredits from "./pages/admin/Credits";

// Import template pages
import TemplateExamplePage from "./templates/example/ExamplePage";
import TemplateDashboardPage from "./templates/pages/TemplateDashboardPage";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 60 * 1000, // 1 minute
      refetchOnWindowFocus: true,
      retry: 1,
    },
  },
});

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          {/* Landing Page */}
          <Route path="/" element={<LandingPage />} />
          
          {/* User Routes */}
          <Route path="/user/dashboard" element={<MainLayout><UserDashboard /></MainLayout>} />
          <Route path="/user/live" element={<MainLayout><LiveScores /></MainLayout>} />
          <Route path="/user/schedule" element={<MainLayout><Schedules /></MainLayout>} />
          <Route path="/user/series" element={<MainLayout><Series /></MainLayout>} />
          <Route path="/user/series/:seriesId" element={<MainLayout><Series /></MainLayout>} />
          <Route path="/user/teams" element={<MainLayout><Teams /></MainLayout>} />
          <Route path="/user/teams/:teamId" element={<MainLayout><Players /></MainLayout>} />
          <Route path="/user/players/:playerId" element={<MainLayout><PlayerDetails /></MainLayout>} />
          <Route path="/user/matches/:matchId" element={<MainLayout><MatchDetails /></MainLayout>} />
          <Route path="/user/wallet" element={<MainLayout><WalletPage /></MainLayout>} />
          
          {/* Admin Routes */}
          <Route path="/admin" element={<MainLayout><AdminDashboard /></MainLayout>} />
          <Route path="/admin/matches" element={<MainLayout><AdminMatches /></MainLayout>} />
          <Route path="/admin/users" element={<MainLayout><AdminUsers /></MainLayout>} />
          <Route path="/admin/credits" element={<MainLayout><AdminCredits /></MainLayout>} />
          
          {/* Template Routes */}
          <Route path="/templates" element={<TemplateExamplePage />} />
          <Route path="/templates/dashboard" element={<TemplateDashboardPage />} />
          
          {/* Redirects for legacy routes */}
          <Route path="/dashboard" element={<Navigate to="/user/dashboard" replace />} />
          <Route path="/live" element={<Navigate to="/user/live" replace />} />
          <Route path="/schedule" element={<Navigate to="/user/schedule" replace />} />
          <Route path="/series" element={<Navigate to="/user/series" replace />} />
          <Route path="/teams" element={<Navigate to="/user/teams" replace />} />
          <Route path="/wallet" element={<Navigate to="/user/wallet" replace />} />
          
          {/* Catch-all route */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
