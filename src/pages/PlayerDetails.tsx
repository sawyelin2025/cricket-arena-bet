
import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ArrowLeft, Calendar, MapPin, User } from "lucide-react";
import { format, parseISO } from "date-fns";
import { cricketAPI, PlayerDetail } from "@/lib/api";

export default function PlayerDetails() {
  const { playerId } = useParams<{ playerId: string }>();
  const [player, setPlayer] = useState<PlayerDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchPlayerDetails = async () => {
      if (!playerId) {
        setError("No player ID provided");
        setLoading(false);
        return;
      }

      try {
        const playerData = await cricketAPI.getPlayerInfo(playerId);
        if (playerData) {
          setPlayer(playerData);
        } else {
          setError("Player not found");
        }
      } catch (err) {
        console.error("Error fetching player details:", err);
        setError("Failed to load player details");
      } finally {
        setLoading(false);
      }
    };

    fetchPlayerDetails();
  }, [playerId]);

  // Format date if available
  const formatBirthDate = (dateString: string) => {
    if (!dateString || dateString === "Unknown") return "Unknown";
    try {
      return format(parseISO(dateString), "MMMM d, yyyy");
    } catch (e) {
      return dateString;
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Link to={`/user/teams`}>
          <Button variant="outline" size="icon">
            <ArrowLeft className="h-4 w-4" />
          </Button>
        </Link>
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Player Profile</h1>
          <p className="text-muted-foreground">
            Detailed information about the player
          </p>
        </div>
      </div>

      {loading ? (
        <Card className="animate-pulse">
          <CardHeader className="bg-muted h-32" />
          <CardContent className="p-6 space-y-4">
            <div className="bg-muted h-8 w-3/4 rounded" />
            <div className="bg-muted h-6 w-1/2 rounded" />
            <div className="bg-muted h-32 rounded" />
          </CardContent>
        </Card>
      ) : error ? (
        <Card>
          <CardContent className="p-6 text-center">
            <p className="text-muted-foreground py-8">{error}</p>
            <Link to="/user/teams">
              <Button>Return to Teams</Button>
            </Link>
          </CardContent>
        </Card>
      ) : player ? (
        <div className="space-y-6">
          <Card className="overflow-hidden">
            <CardHeader className="bg-gradient-to-r from-cricket-green to-cricket-blue text-white p-6">
              <div className="flex items-start">
                <Avatar className="h-24 w-24 border-2 border-white">
                  <AvatarImage src={player.image} alt={player.name} />
                  <AvatarFallback className="bg-cricket-blue text-white text-xl">
                    {player.name.split(' ').map(n => n[0]).join('')}
                  </AvatarFallback>
                </Avatar>
                <div className="ml-6">
                  <CardTitle className="text-2xl">{player.name}</CardTitle>
                  <div className="space-y-1 mt-2">
                    <div className="text-sm flex items-center gap-2">
                      <User className="h-3 w-3" />
                      <span>{player.role || "Player"}</span>
                    </div>
                    <div className="text-sm flex items-center gap-2">
                      <MapPin className="h-3 w-3" />
                      <span>{player.country}</span>
                    </div>
                    {player.dateOfBirth && player.dateOfBirth !== "Unknown" && (
                      <div className="text-sm flex items-center gap-2">
                        <Calendar className="h-3 w-3" />
                        <span>{formatBirthDate(player.dateOfBirth)}</span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </CardHeader>
            <CardContent className="p-6">
              <div className="space-y-4">
                <h3 className="font-medium text-lg">Player Information</h3>
                
                <div className="text-sm space-y-2">
                  <div className="grid grid-cols-3 gap-2 py-2 border-b">
                    <div className="font-medium">Full Name</div>
                    <div className="col-span-2">{player.name}</div>
                  </div>
                  
                  <div className="grid grid-cols-3 gap-2 py-2 border-b">
                    <div className="font-medium">Country</div>
                    <div className="col-span-2">{player.country}</div>
                  </div>
                  
                  <div className="grid grid-cols-3 gap-2 py-2 border-b">
                    <div className="font-medium">Role</div>
                    <div className="col-span-2">{player.role}</div>
                  </div>
                  
                  <div className="grid grid-cols-3 gap-2 py-2 border-b">
                    <div className="font-medium">Batting Style</div>
                    <div className="col-span-2">{player.battingStyle}</div>
                  </div>
                  
                  <div className="grid grid-cols-3 gap-2 py-2 border-b">
                    <div className="font-medium">Bowling Style</div>
                    <div className="col-span-2">{player.bowlingStyle}</div>
                  </div>
                  
                  <div className="grid grid-cols-3 gap-2 py-2 border-b">
                    <div className="font-medium">Date of Birth</div>
                    <div className="col-span-2">{formatBirthDate(player.dateOfBirth)}</div>
                  </div>
                  
                  <div className="grid grid-cols-3 gap-2 py-2 border-b">
                    <div className="font-medium">Place of Birth</div>
                    <div className="col-span-2">{player.placeOfBirth}</div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Tabs defaultValue="stats" className="space-y-4">
            <TabsList className="w-full justify-start">
              <TabsTrigger value="stats">Career Stats</TabsTrigger>
              <TabsTrigger value="recent">Recent Performance</TabsTrigger>
            </TabsList>
            
            <TabsContent value="stats">
              <Card>
                <CardContent className="p-6 text-center">
                  <User className="h-8 w-8 mx-auto mb-2 text-muted-foreground" />
                  <p className="text-muted-foreground">
                    Player statistics will be available soon.
                  </p>
                </CardContent>
              </Card>
            </TabsContent>
            
            <TabsContent value="recent">
              <Card>
                <CardContent className="p-6 text-center">
                  <User className="h-8 w-8 mx-auto mb-2 text-muted-foreground" />
                  <p className="text-muted-foreground">
                    Recent performance data is not available for this player.
                  </p>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      ) : null}
    </div>
  );
}
