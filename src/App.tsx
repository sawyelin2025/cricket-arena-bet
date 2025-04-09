
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { MainLayout } from "@/components/layout/main-layout";
import Index from "@/pages/Index";
import NotFound from "@/pages/NotFound";
import LiveScores from "@/pages/LiveScores";
import Series from "@/pages/Series";
import Teams from "@/pages/Teams";
import Players from "@/pages/Players";
import Dashboard from "@/pages/Dashboard";
import Wallet from "@/pages/Wallet";
import AdminDashboard from "@/pages/admin/Dashboard";
import AdminMatches from "@/pages/admin/Matches";
import AdminUsers from "@/pages/admin/Users";
import AdminCredits from "@/pages/admin/Credits";
import Schedules from "@/pages/Schedules";
import UserDashboard from "@/pages/user/Dashboard";
import MatchDetail from "@/pages/MatchDetail";
import { Toaster } from "sonner";
import "./App.css";

function App() {
  return (
    <Router>
      <Toaster position="top-right" richColors />
      <Routes>
        {/* Landing page */}
        <Route path="/" element={<MainLayout><Index /></MainLayout>} />
        
        {/* User routes */}
        <Route path="/user/dashboard" element={<MainLayout><UserDashboard /></MainLayout>} />
        <Route path="/user/live" element={<MainLayout><LiveScores /></MainLayout>} />
        <Route path="/user/schedule" element={<MainLayout><Schedules /></MainLayout>} />
        <Route path="/user/series" element={<MainLayout><Series /></MainLayout>} />
        <Route path="/user/teams" element={<MainLayout><Teams /></MainLayout>} />
        <Route path="/user/teams/:teamId" element={<MainLayout><Players /></MainLayout>} />
        <Route path="/user/matches/:matchId" element={<MainLayout><MatchDetail /></MainLayout>} />
        <Route path="/user/wallet" element={<MainLayout><Wallet /></MainLayout>} />
        
        {/* Admin routes */}
        <Route path="/admin" element={<MainLayout><AdminDashboard /></MainLayout>} />
        <Route path="/admin/matches" element={<MainLayout><AdminMatches /></MainLayout>} />
        <Route path="/admin/users" element={<MainLayout><AdminUsers /></MainLayout>} />
        <Route path="/admin/credits" element={<MainLayout><AdminCredits /></MainLayout>} />
        
        {/* Catch-all */}
        <Route path="*" element={<MainLayout><NotFound /></MainLayout>} />
      </Routes>
    </Router>
  );
}

export default App;
