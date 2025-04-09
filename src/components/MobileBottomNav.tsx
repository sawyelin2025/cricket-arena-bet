
import { Link, useLocation } from "react-router-dom";
import { Calendar, Home, TrendingUp, Trophy, User, Wallet } from "lucide-react";
import { cn } from "@/lib/utils";

export function MobileBottomNav() {
  const location = useLocation();
  const path = location.pathname;

  const isActive = (href: string) => {
    if (href === "/user/dashboard" && path === "/user/dashboard") return true;
    if (href !== "/user/dashboard" && path.startsWith(href)) return true;
    return false;
  };

  return (
    <div className="fixed bottom-0 left-0 right-0 h-16 bg-background border-t z-50 md:hidden">
      <div className="grid grid-cols-5 h-full">
        <Link 
          to="/user/dashboard" 
          className={cn(
            "flex flex-col items-center justify-center",
            isActive("/user/dashboard") ? "text-cricket-green" : "text-muted-foreground"
          )}
        >
          <Home className="h-5 w-5" />
          <span className="text-xs mt-1">Home</span>
        </Link>
        
        <Link 
          to="/user/live" 
          className={cn(
            "flex flex-col items-center justify-center",
            isActive("/user/live") ? "text-cricket-green" : "text-muted-foreground"
          )}
        >
          <TrendingUp className="h-5 w-5" />
          <span className="text-xs mt-1">Live</span>
        </Link>
        
        <Link 
          to="/user/schedule" 
          className={cn(
            "flex flex-col items-center justify-center",
            isActive("/user/schedule") ? "text-cricket-green" : "text-muted-foreground"
          )}
        >
          <Calendar className="h-5 w-5" />
          <span className="text-xs mt-1">Schedule</span>
        </Link>
        
        <Link 
          to="/user/series" 
          className={cn(
            "flex flex-col items-center justify-center",
            isActive("/user/series") ? "text-cricket-green" : "text-muted-foreground"
          )}
        >
          <Trophy className="h-5 w-5" />
          <span className="text-xs mt-1">Series</span>
        </Link>
        
        <Link 
          to="/user/teams" 
          className={cn(
            "flex flex-col items-center justify-center",
            isActive("/user/teams") ? "text-cricket-green" : "text-muted-foreground"
          )}
        >
          <User className="h-5 w-5" />
          <span className="text-xs mt-1">Teams</span>
        </Link>
      </div>
    </div>
  );
}
