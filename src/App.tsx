
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { MainLayout } from "./components/layout/main-layout";

// Import pages
import Dashboard from "./pages/Dashboard";
import LiveScores from "./pages/LiveScores";
import Schedules from "./pages/Schedules";
import Series from "./pages/Series";
import Teams from "./pages/Teams";
import Players from "./pages/Players";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<MainLayout><Dashboard /></MainLayout>} />
          <Route path="/live" element={<MainLayout><LiveScores /></MainLayout>} />
          <Route path="/schedule" element={<MainLayout><Schedules /></MainLayout>} />
          <Route path="/series" element={<MainLayout><Series /></MainLayout>} />
          <Route path="/series/:seriesId" element={<MainLayout><Series /></MainLayout>} />
          <Route path="/teams" element={<MainLayout><Teams /></MainLayout>} />
          <Route path="/teams/:teamId" element={<MainLayout><Players /></MainLayout>} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
