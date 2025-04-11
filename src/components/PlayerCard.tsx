
import { Link } from "react-router-dom";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Player } from "@/lib/api";

interface PlayerCardProps {
  player: Player;
  index?: number;
  groupIndex?: number;
  showStats?: boolean;
}

export default function PlayerCard({ player, index = 0, groupIndex = 0, showStats = false }: PlayerCardProps) {
  // Ensure we have the correct ID field (some API responses use id, others use player_id)
  const playerId = player.id || player.player_id || "";
  
  // Get player name from title or name property
  const playerName = player.title || player.name || "Player";
  
  // Get player role from Role or role property (with fallback)
  const playerRole = player.Role || player.role || "Player";
  
  // Mock stats for demonstration (in a real app, these would come from API)
  const mockStats = {
    matches: Math.floor(Math.random() * 150) + 10,
    runs: Math.floor(Math.random() * 5000) + 100,
    wickets: playerRole.toLowerCase().includes("bowl") ? Math.floor(Math.random() * 200) + 10 : Math.floor(Math.random() * 20),
    average: (Math.random() * 50 + 20).toFixed(2)
  };
  
  return (
    <Link 
      to={`/user/players/${playerId}`} 
      className="animate-fade-in"
      style={{ animationDelay: `${(groupIndex * 0.1) + (index * 0.05)}s` }}
    >
      <Card className="match-card h-full hover:shadow-md transition-all">
        <CardContent className="p-4 flex flex-col items-center">
          <Avatar className="w-20 h-20 mb-3">
            <AvatarImage src={player.image} alt={playerName} />
            <AvatarFallback className="bg-cricket-blue text-white text-lg">
              {playerName.split(' ').map(n => n[0]).join('')}
            </AvatarFallback>
          </Avatar>
          <h3 className="font-semibold text-center">{playerName}</h3>
          <div className="flex items-center gap-1.5 mt-1">
            <Badge variant="outline" className="bg-cricket-blue/10 text-xs">
              {playerRole}
            </Badge>
          </div>
          
          {showStats && (
            <div className="w-full mt-3 pt-3 border-t grid grid-cols-2 gap-2 text-center text-xs">
              <div className="flex flex-col">
                <span className="text-muted-foreground">Matches</span>
                <span className="font-semibold">{mockStats.matches}</span>
              </div>
              <div className="flex flex-col">
                <span className="text-muted-foreground">Runs</span>
                <span className="font-semibold">{mockStats.runs}</span>
              </div>
              <div className="flex flex-col">
                <span className="text-muted-foreground">Wickets</span>
                <span className="font-semibold">{mockStats.wickets}</span>
              </div>
              <div className="flex flex-col">
                <span className="text-muted-foreground">Average</span>
                <span className="font-semibold">{mockStats.average}</span>
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </Link>
  );
}
