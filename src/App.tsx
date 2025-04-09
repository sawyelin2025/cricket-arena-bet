
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { MainLayout } from "./components/layout/main-layout";

// Import pages
import Index from "./pages/Index";
import Dashboard from "./pages/Dashboard";
import LiveScores from "./pages/LiveScores";
import Schedules from "./pages/Schedules";
import Series from "./pages/Series";
import Teams from "./pages/Teams";
import Players from "./pages/Players";
import NotFound from "./pages/NotFound";
import WalletPage from "./pages/Wallet";
import AdminDashboard from "./pages/admin/Dashboard";
import AdminMatches from "./pages/admin/Matches";
import AdminUsers from "./pages/admin/Users";
import AdminCredits from "./pages/admin/Credits";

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
          <Route path="/" element={<MainLayout><Index /></MainLayout>} />
          <Route path="/dashboard" element={<MainLayout><Dashboard /></MainLayout>} />
          <Route path="/live" element={<MainLayout><LiveScores /></MainLayout>} />
          <Route path="/schedule" element={<MainLayout><Schedules /></MainLayout>} />
          <Route path="/series" element={<MainLayout><Series /></MainLayout>} />
          <Route path="/series/:seriesId" element={<MainLayout><Series /></MainLayout>} />
          <Route path="/teams" element={<MainLayout><Teams /></MainLayout>} />
          <Route path="/teams/:teamId" element={<MainLayout><Players /></MainLayout>} />
          <Route path="/wallet" element={<MainLayout><WalletPage /></MainLayout>} />
          
          {/* Admin Routes */}
          <Route path="/admin" element={<MainLayout><AdminDashboard /></MainLayout>} />
          <Route path="/admin/matches" element={<MainLayout><AdminMatches /></MainLayout>} />
          <Route path="/admin/users" element={<MainLayout><AdminUsers /></MainLayout>} />
          <Route path="/admin/credits" element={<MainLayout><AdminCredits /></MainLayout>} />
          
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
