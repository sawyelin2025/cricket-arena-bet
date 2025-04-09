
import { Link, useLocation } from "react-router-dom";
import { cn } from "@/lib/utils";
import { 
  LayoutDashboard, 
  Signal, 
  CalendarDays, 
  Trophy, 
  Users, 
  Wallet, 
  Settings,
  ClipboardList
} from "lucide-react";

interface SidebarItemProps {
  icon: React.ReactNode;
  label: string;
  href: string;
  isActive?: boolean;
}

function SidebarItem({ icon, label, href, isActive }: SidebarItemProps) {
  return (
    <Link 
      to={href} 
      className={cn(
        "flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition-all hover:text-primary",
        isActive ? "bg-primary/10 text-primary" : "text-muted-foreground"
      )}
    >
      {icon}
      {label}
    </Link>
  );
}

export function Sidebar() {
  const location = useLocation();
  const path = location.pathname;

  const isActive = (href: string) => {
    if (href === '/' && path === '/') return true;
    if (href !== '/' && path.startsWith(href)) return true;
    return false;
  };

  return (
    <div className="flex flex-col h-full bg-card border-r">
      <div className="p-4">
        <Link to="/" className="flex items-center gap-2 mb-8">
          <svg 
            width="24" 
            height="24" 
            viewBox="0 0 24 24" 
            fill="none" 
            xmlns="http://www.w3.org/2000/svg"
            className="text-cricket-green" 
          >
            <path 
              d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z" 
              stroke="currentColor" 
              strokeWidth="2" 
              strokeLinecap="round" 
              strokeLinejoin="round"
            />
            <path 
              d="M12 6V12L16 14" 
              stroke="currentColor" 
              strokeWidth="2" 
              strokeLinecap="round" 
              strokeLinejoin="round"
            />
          </svg>
          <span className="font-bold text-lg">Cricket Arena</span>
        </Link>
        <div className="space-y-1">
          <SidebarItem 
            icon={<LayoutDashboard className="h-4 w-4" />} 
            label="Dashboard" 
            href="/"
            isActive={isActive('/')}
          />
          <SidebarItem 
            icon={<Signal className="h-4 w-4" />} 
            label="Live Scores" 
            href="/live"
            isActive={isActive('/live')}
          />
          <SidebarItem 
            icon={<CalendarDays className="h-4 w-4" />} 
            label="Schedules" 
            href="/schedule"
            isActive={isActive('/schedule')}
          />
          <SidebarItem 
            icon={<Trophy className="h-4 w-4" />} 
            label="Series" 
            href="/series"
            isActive={isActive('/series')}
          />
          <SidebarItem 
            icon={<Users className="h-4 w-4" />} 
            label="Teams" 
            href="/teams"
            isActive={isActive('/teams')}
          />
        </div>
      </div>
      <div className="mt-auto p-4">
        <div className="space-y-1">
          <SidebarItem 
            icon={<Wallet className="h-4 w-4" />} 
            label="Wallet" 
            href="/wallet"
            isActive={isActive('/wallet')}
          />
          <SidebarItem 
            icon={<ClipboardList className="h-4 w-4" />} 
            label="Admin Panel" 
            href="/admin"
            isActive={isActive('/admin')}
          />
          <SidebarItem 
            icon={<Settings className="h-4 w-4" />} 
            label="Settings" 
            href="/settings"
            isActive={isActive('/settings')}
          />
        </div>
      </div>
    </div>
  );
}
