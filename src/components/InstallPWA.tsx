
import { Button } from "@/components/ui/button";
import { Download } from "lucide-react";
import { usePWA } from "@/hooks/usePWA";
import { useEffect, useState } from "react";
import { toast } from "sonner";

export function InstallPWA() {
  const { isInstallable, isInstalled, promptInstall } = usePWA();
  const [isOnline, setIsOnline] = useState(navigator.onLine);
  
  useEffect(() => {
    const handleOnline = () => {
      setIsOnline(true);
      toast.success("You're back online!");
    };
    
    const handleOffline = () => {
      setIsOnline(false);
      toast.error("You're offline. Some features may not work.");
    };
    
    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);
    
    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  if (isInstalled) return null;
  
  return (
    <>
      {!isOnline && (
        <div className="bg-amber-500 text-white text-center py-1 text-sm">
          You're offline. Using cached data.
        </div>
      )}
      
      {isInstallable && (
        <Button
          variant="outline"
          size="sm"
          onClick={async () => {
            const installed = await promptInstall();
            if (installed) {
              toast.success("App installed successfully!");
            }
          }}
          className="flex items-center gap-2"
        >
          <Download className="h-4 w-4" />
          <span>Install App</span>
        </Button>
      )}
    </>
  );
}
