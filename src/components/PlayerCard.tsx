
import { Link } from "react-router-dom";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Player } from "@/lib/api";

interface PlayerCardProps {
  player: Player;
  index?: number;
  groupIndex?: number;
}

export default function PlayerCard({ player, index = 0, groupIndex = 0 }: PlayerCardProps) {
  // Ensure we have the correct ID field (some API responses use id, others use player_id)
  const playerId = player.id || player.player_id || "";
  
  // Get player name from title or name property
  const playerName = player.title || player.name || "Player";
  
  // Get player role from Role or role property (with fallback)
  const playerRole = player.Role || player.role || "Player";
  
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
          <p className="text-sm text-muted-foreground">{playerRole}</p>
        </CardContent>
      </Card>
    </Link>
  );
}
