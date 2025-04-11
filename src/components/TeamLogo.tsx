
import { useEffect, useState } from "react";
import { cricketAPI } from "@/lib/api";

interface TeamLogoProps {
  teamId?: string;
  teamName: string;
  logo?: string;
  size?: "sm" | "md" | "lg";
  className?: string;
  animate?: boolean;
}

export default function TeamLogo({ 
  teamId, 
  teamName, 
  logo, 
  size = "md", 
  className = "",
  animate = false
}: TeamLogoProps) {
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
          const response = await cricketAPI.getTeamLogo(teamId);
          
          // Handle different API response structures
          let logoUrl = "";
          if (response && typeof response === 'object') {
            // Case 1: Response is { teamlogo: "url" }
            if ('teamlogo' in response) {
              logoUrl = response.teamlogo;
            } 
            // Case 2: Response might be an image URL directly
            else if (typeof response === 'string') {
              logoUrl = response;
            }
            // Case 3: Response might have an 'image' property
            else if ('image' in response) {
              logoUrl = response.image;
            }
          }
          
          if (logoUrl) {
            console.log(`Loaded logo for team ${teamName} (ID: ${teamId}): ${logoUrl}`);
            setTeamLogo(logoUrl);
            setError(false);
          } else {
            console.warn(`No logo found for team ${teamName} (ID: ${teamId})`);
            setError(true);
          }
        } catch (error) {
          console.error(`Error fetching team logo for ${teamName} (ID: ${teamId}):`, error);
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
  
  // Animation classes
  const animationClass = animate ? "team-logo-bubble" : "";
  const floatClass = animate ? "float-animation" : "";
  
  // Get team initials for fallback
  const getInitials = (name: string) => {
    const words = name.split(' ');
    if (words.length >= 2) {
      return (words[0][0] + words[1][0]).toUpperCase();
    }
    return name.substring(0, 2).toUpperCase();
  };
  
  return (
    <div className={`${sizeClass} ${className} ${animationClass} overflow-hidden flex items-center justify-center rounded-full relative`}>
      {isLoading ? (
        <div className="w-full h-full bg-muted animate-pulse rounded-full"></div>
      ) : teamLogo && !error ? (
        <div className={`w-full h-full relative ${floatClass}`}>
          <img 
            src={teamLogo} 
            alt={teamName} 
            className="w-full h-full object-contain rounded-full"
            onError={() => setError(true)}
          />
          {/* Subtle glow effect */}
          <div className="absolute inset-0 rounded-full opacity-0 hover:opacity-30 bg-gradient-to-r from-cricket-green to-cricket-blue transition-opacity duration-300"></div>
        </div>
      ) : (
        <div className={`w-full h-full flex items-center justify-center bg-gradient-to-br from-cricket-green to-cricket-blue text-white rounded-full ${floatClass}`}>
          <span className={textSizeClass}>
            {getInitials(teamName)}
          </span>
        </div>
      )}
    </div>
  );
}
