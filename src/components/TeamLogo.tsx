
import { useEffect, useState } from "react";
import { cricketAPI } from "@/lib/api";

interface TeamLogoProps {
  teamId?: string;
  teamName: string;
  logo?: string;
  size?: "sm" | "md" | "lg";
  className?: string;
}

export default function TeamLogo({ teamId, teamName, logo, size = "md", className = "" }: TeamLogoProps) {
  const [teamLogo, setTeamLogo] = useState<string | undefined>(logo);
  const [isLoading, setIsLoading] = useState<boolean>(!!teamId && !logo);
  const [error, setError] = useState<boolean>(false);
  
  useEffect(() => {
    // Reset state when props change
    setTeamLogo(logo);
    setError(false);
    
    // If logo is already provided, don't fetch
    if (logo) {
      setIsLoading(false);
      return;
    }
    
    // If teamId is provided, fetch the logo
    if (teamId) {
      setIsLoading(true);
      const fetchLogo = async () => {
        try {
          const logoUrl = await cricketAPI.getTeamLogo(teamId);
          if (logoUrl) {
            setTeamLogo(logoUrl);
            setError(false);
          } else {
            setError(true);
          }
        } catch (error) {
          console.error("Error fetching team logo:", error);
          setError(true);
        } finally {
          setIsLoading(false);
        }
      };
      
      fetchLogo();
    } else {
      // No teamId and no logo means we should show the fallback
      setError(true);
      setIsLoading(false);
    }
  }, [teamId, logo, teamName]);

  // Get the size class
  const sizeClass = size === "sm" ? "w-8 h-8" : size === "lg" ? "w-16 h-16" : "w-12 h-12";
  const textSizeClass = size === "sm" ? "text-xs" : size === "lg" ? "text-lg" : "text-base";
  
  return (
    <div className={`${sizeClass} ${className} overflow-hidden flex items-center justify-center rounded-full`}>
      {isLoading ? (
        <div className="w-full h-full bg-muted animate-pulse rounded-full"></div>
      ) : teamLogo && !error ? (
        <img 
          src={teamLogo} 
          alt={teamName} 
          className="w-full h-full object-contain"
          onError={() => setError(true)}
        />
      ) : (
        <div className="w-full h-full flex items-center justify-center bg-cricket-blue text-white rounded-full">
          <span className={textSizeClass}>
            {teamName.substring(0, 2)}
          </span>
        </div>
      )}
    </div>
  );
}
