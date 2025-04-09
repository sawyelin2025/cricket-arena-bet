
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
  ClipboardList,
  UserCircle,
  ShieldAlert,
  Smartphone
} from "lucide-react";
import { InstallPWA } from "@/components/InstallPWA";

interface SidebarItemProps {
  icon: React.ReactNode;
  label: string;
  href: string;
  isActive?: boolean;
  badge?: string | number;
}

function SidebarItem({ icon, label, href, isActive, badge }: SidebarItemProps) {
  return (
    <Link 
      to={href} 
      className={cn(
        "flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition-all hover:text-primary",
        isActive ? "bg-primary/10 text-primary" : "text-muted-foreground"
      )}
    >
      {icon}
      <span className="flex-grow">{label}</span>
      {badge && (
        <span className="bg-primary/20 text-primary text-xs px-2 py-0.5 rounded-full">
          {badge}
        </span>
      )}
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

  // Check if we're on an admin page
  const isAdmin = path.startsWith('/admin');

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
          {isAdmin && <span className="bg-cricket-green text-white px-2 py-0.5 text-xs rounded-full">Admin</span>}
        </Link>

        <div className="mb-3">
          <InstallPWA />
        </div>

        {isAdmin ? (
          // Admin menu
          <div className="space-y-1">
            <div className="py-2">
              <div className="px-3 mb-2 text-xs uppercase font-semibold text-muted-foreground">
                Admin Portal
              </div>
              <SidebarItem 
                icon={<LayoutDashboard className="h-4 w-4" />} 
                label="Admin Dashboard" 
                href="/admin"
                isActive={path === '/admin'}
              />
              <SidebarItem 
                icon={<Signal className="h-4 w-4" />} 
                label="Manage Matches" 
                href="/admin/matches"
                isActive={isActive('/admin/matches')}
              />
              <SidebarItem 
                icon={<UserCircle className="h-4 w-4" />} 
                label="Manage Users" 
                href="/admin/users"
                isActive={isActive('/admin/users')}
              />
              <SidebarItem 
                icon={<Wallet className="h-4 w-4" />} 
                label="Manage Credits" 
                href="/admin/credits"
                isActive={isActive('/admin/credits')}
              />
            </div>
            
            <div className="py-2 mt-6 border-t">
              <div className="px-3 mb-2 text-xs uppercase font-semibold text-muted-foreground">
                Navigation
              </div>
              <SidebarItem 
                icon={<LayoutDashboard className="h-4 w-4" />} 
                label="User Dashboard" 
                href="/user/dashboard"
                isActive={false}
              />
              <SidebarItem 
                icon={<ShieldAlert className="h-4 w-4" />} 
                label="Back to Home" 
                href="/"
                isActive={false}
              />
            </div>
          </div>
        ) : (
          // User menu
          <div className="space-y-1">
            <SidebarItem 
              icon={<LayoutDashboard className="h-4 w-4" />} 
              label="Dashboard" 
              href="/user/dashboard"
              isActive={isActive('/user/dashboard')}
            />
            <SidebarItem 
              icon={<Signal className="h-4 w-4" />} 
              label="Live Scores" 
              href="/user/live"
              isActive={isActive('/user/live')}
              badge="Live"
            />
            <SidebarItem 
              icon={<CalendarDays className="h-4 w-4" />} 
              label="Schedules" 
              href="/user/schedule"
              isActive={isActive('/user/schedule')}
            />
            <SidebarItem 
              icon={<Trophy className="h-4 w-4" />} 
              label="Series" 
              href="/user/series"
              isActive={isActive('/user/series')}
            />
            <SidebarItem 
              icon={<Users className="h-4 w-4" />} 
              label="Teams" 
              href="/user/teams"
              isActive={isActive('/user/teams')}
            />
            <SidebarItem 
              icon={<ClipboardList className="h-4 w-4" />} 
              label="Match Details" 
              href="/user/matches"
              isActive={isActive('/user/matches')}
            />
            <SidebarItem 
              icon={<Wallet className="h-4 w-4" />} 
              label="Wallet" 
              href="/user/wallet"
              isActive={isActive('/user/wallet')}
            />
          </div>
        )}
      </div>
      <div className="mt-auto p-4">
        <div className="space-y-1">
          {!isAdmin && (
            <SidebarItem 
              icon={<ClipboardList className="h-4 w-4" />} 
              label="Admin Panel" 
              href="/admin"
              isActive={isActive('/admin')}
            />
          )}
          <SidebarItem 
            icon={<Settings className="h-4 w-4" />} 
            label="Settings" 
            href="/settings"
            isActive={isActive('/settings')}
          />
          <SidebarItem 
            icon={<Smartphone className="h-4 w-4" />} 
            label="Mobile App" 
            href="/mobile-app"
            isActive={isActive('/mobile-app')}
          />
        </div>
      </div>
    </div>
  );
}
