
import { Link } from "react-router-dom";
import { cn } from "@/lib/utils";
import { ReactNode } from "react";
import { 
  LayoutDashboard, 
  BarChart2, 
  FileText, 
  Users, 
  Wallet, 
  Settings,
  ShieldAlert
} from "lucide-react";

interface SidebarItemProps {
  icon: ReactNode;
  label: string;
  href: string;
  isActive?: boolean;
}

function TemplateSidebarItem({ icon, label, href, isActive }: SidebarItemProps) {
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

export interface TemplateSidebarProps {
  appName?: string;
  logo?: ReactNode;
  showAdmin?: boolean;
  mainMenuItems?: Array<{
    icon: ReactNode;
    label: string;
    href: string;
  }>;
  adminMenuItems?: Array<{
    icon: ReactNode;
    label: string;
    href: string;
  }>;
}

export function TemplateSidebar({ 
  appName = "Dashboard App",
  logo,
  showAdmin = false,
  mainMenuItems = [
    { icon: <LayoutDashboard className="h-4 w-4" />, label: "Dashboard", href: "/dashboard" },
    { icon: <BarChart2 className="h-4 w-4" />, label: "Analytics", href: "/analytics" },
    { icon: <FileText className="h-4 w-4" />, label: "Reports", href: "/reports" },
    { icon: <Users className="h-4 w-4" />, label: "Users", href: "/users" },
    { icon: <Wallet className="h-4 w-4" />, label: "Billing", href: "/billing" },
  ],
  adminMenuItems = [
    { icon: <LayoutDashboard className="h-4 w-4" />, label: "Admin Dashboard", href: "/admin" },
    { icon: <Users className="h-4 w-4" />, label: "Manage Users", href: "/admin/users" },
    { icon: <Settings className="h-4 w-4" />, label: "Settings", href: "/admin/settings" },
  ]
}: TemplateSidebarProps) {
  return (
    <div className="flex flex-col h-full bg-card border-r">
      <div className="p-4">
        <Link to="/" className="flex items-center gap-2 mb-8">
          {logo ? (
            logo
          ) : (
            <svg 
              width="24" 
              height="24" 
              viewBox="0 0 24 24" 
              fill="none" 
              xmlns="http://www.w3.org/2000/svg"
              className="text-primary" 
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
          )}
          <span className="font-bold text-lg">{appName}</span>
        </Link>

        {showAdmin ? (
          // Admin menu
          <div className="space-y-1">
            <div className="py-2">
              <div className="px-3 mb-2 text-xs uppercase font-semibold text-muted-foreground">
                Admin Portal
              </div>
              {adminMenuItems.map((item, index) => (
                <TemplateSidebarItem 
                  key={index}
                  icon={item.icon} 
                  label={item.label} 
                  href={item.href}
                  isActive={index === 0} // Just for demo, you'd implement actual active state
                />
              ))}
            </div>
            
            <div className="py-2 mt-6 border-t">
              <div className="px-3 mb-2 text-xs uppercase font-semibold text-muted-foreground">
                Navigation
              </div>
              <TemplateSidebarItem 
                icon={<LayoutDashboard className="h-4 w-4" />} 
                label="Main Dashboard" 
                href="/dashboard"
                isActive={false}
              />
              <TemplateSidebarItem 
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
            {mainMenuItems.map((item, index) => (
              <TemplateSidebarItem 
                key={index}
                icon={item.icon} 
                label={item.label} 
                href={item.href}
                isActive={index === 0} // Just for demo, you'd implement actual active state
              />
            ))}
          </div>
        )}
      </div>
      <div className="mt-auto p-4">
        <div className="space-y-1">
          {!showAdmin && (
            <TemplateSidebarItem 
              icon={<ShieldAlert className="h-4 w-4" />} 
              label="Admin Panel" 
              href="/admin"
              isActive={false}
            />
          )}
          <TemplateSidebarItem 
            icon={<Settings className="h-4 w-4" />} 
            label="Settings" 
            href="/settings"
            isActive={false}
          />
        </div>
      </div>
    </div>
  );
}
