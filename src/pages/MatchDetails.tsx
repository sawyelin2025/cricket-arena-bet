
import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ArrowLeft, Calendar, MapPin, Trophy, User } from "lucide-react";
import { format, parseISO } from "date-fns";
import { cricketAPI } from "@/lib/api";

export default function MatchDetails() {
  const { matchId } = useParams<{ matchId: string }>();
  const [match, setMatch] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchMatchDetails = async () => {
      if (!matchId) {
        setError("No match ID provided");
        setLoading(false);
        return;
      }

      try {
        const matchData = await cricketAPI.getMatchDetails(matchId);
        if (matchData) {
          setMatch(matchData);
        } else {
          setError("Match not found");
        }
      } catch (err) {
        console.error("Error fetching match details:", err);
        setError("Failed to load match details");
      } finally {
        setLoading(false);
      }
    };

    fetchMatchDetails();
  }, [matchId]);

  // Format date if available
  const formatMatchDate = (dateString: string) => {
    try {
      return format(parseISO(dateString), "MMMM d, yyyy 'at' h:mm a");
    } catch (e) {
      return dateString;
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Link to="/user/live">
          <Button variant="outline" size="icon">
            <ArrowLeft className="h-4 w-4" />
          </Button>
        </Link>
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Match Details</h1>
          <p className="text-muted-foreground">
            Detailed information about the match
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
            <Link to="/user/live">
              <Button>Return to Live Matches</Button>
            </Link>
          </CardContent>
        </Card>
      ) : match ? (
        <div className="space-y-6">
          <Card className="overflow-hidden">
            <CardHeader className="bg-gradient-to-r from-cricket-green to-cricket-blue text-white p-6">
              <div className="flex justify-between items-center">
                <Badge variant="outline" className="text-white border-white/30">
                  {match.matchType?.toUpperCase() || "Match"}
                </Badge>
                <Badge 
                  variant={match.status.toLowerCase().includes("won") ? "outline" : "secondary"}
                  className={match.status.toLowerCase().includes("won") 
                    ? "border-white/30 text-white" 
                    : match.status.toLowerCase().includes("live") 
                      ? "bg-red-500 text-white"
                      : ""
                  }
                >
                  {match.status.toLowerCase().includes("live") ? "LIVE" : match.status.includes("won") ? "Completed" : "Upcoming"}
                </Badge>
              </div>
              <CardTitle className="text-xl mt-2">{match.name}</CardTitle>
              <div className="text-sm mt-1 opacity-80">
                {match.series_id ? (
                  <Link to={`/user/series/${match.series_id}`} className="hover:underline flex items-center gap-1">
                    <Trophy className="h-3 w-3" />
                    <span>{match.name.split(',')[0]}</span>
                  </Link>
                ) : (
                  <span>{match.name.split(',')[0]}</span>
                )}
              </div>
            </CardHeader>
            <CardContent className="p-6">
              <div className="flex flex-col space-y-6">
                <div className="flex justify-between items-center text-sm text-muted-foreground mb-2">
                  <div className="flex items-center gap-2">
                    <MapPin className="h-4 w-4" />
                    <span>{match.venue}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Calendar className="h-4 w-4" />
                    <span>{formatMatchDate(match.dateTimeGMT)}</span>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-4 py-6 border-y">
                  <div className="flex flex-col items-center justify-center">
                    <Avatar className="h-16 w-16 mb-3">
                      <AvatarImage 
                        src={match.teamLogos?.[0] || match.teams?.[0] ? `https://via.placeholder.com/150?text=${match.teams[0].substring(0, 2)}` : ''} 
                        alt={match.teams?.[0] || "Team 1"} 
                      />
                      <AvatarFallback className="bg-cricket-blue text-white">
                        {match.teams?.[0]?.substring(0, 2) || "T1"}
                      </AvatarFallback>
                    </Avatar>
                    <h3 className="font-medium text-center">{match.teams?.[0] || "Team 1"}</h3>
                    {match.score && match.score[0] && (
                      <p className="text-cricket-accent font-mono text-sm mt-1">
                        {`${match.score[0].r}-${match.score[0].w} (${match.score[0].o})`}
                      </p>
                    )}
                  </div>

                  <div className="flex flex-col items-center justify-center">
                    <div className="text-xs bg-muted rounded-full px-3 py-1 mb-2">VS</div>
                    <div className="text-center text-sm text-cricket-green font-medium">
                      {match.status}
                    </div>
                    {match.tossWinner && (
                      <div className="text-xs text-center mt-2">
                        <span className="font-medium">{match.tossWinner}</span> won toss, chose to {match.tossChoice}
                      </div>
                    )}
                  </div>

                  <div className="flex flex-col items-center justify-center">
                    <Avatar className="h-16 w-16 mb-3">
                      <AvatarImage 
                        src={match.teamLogos?.[1] || match.teams?.[1] ? `https://via.placeholder.com/150?text=${match.teams[1].substring(0, 2)}` : ''} 
                        alt={match.teams?.[1] || "Team 2"} 
                      />
                      <AvatarFallback className="bg-cricket-green text-white">
                        {match.teams?.[1]?.substring(0, 2) || "T2"}
                      </AvatarFallback>
                    </Avatar>
                    <h3 className="font-medium text-center">{match.teams?.[1] || "Team 2"}</h3>
                    {match.score && match.score[1] && (
                      <p className="text-cricket-accent font-mono text-sm mt-1">
                        {`${match.score[1].r}-${match.score[1].w} (${match.score[1].o})`}
                      </p>
                    )}
                  </div>
                </div>

                {match.matchWinner && (
                  <div className="bg-muted/30 p-4 rounded-md text-center">
                    <span className="font-medium text-cricket-green">{match.matchWinner}</span> won the match
                    {match.matchWinMargin && (
                      <span> by {match.matchWinMargin} {match.matchWinningTeam}</span>
                    )}
                  </div>
                )}
              </div>
            </CardContent>
          </Card>

          <Tabs defaultValue="scorecard" className="space-y-4">
            <TabsList className="w-full justify-start">
              <TabsTrigger value="scorecard">Scorecard</TabsTrigger>
              <TabsTrigger value="info">Match Info</TabsTrigger>
              <TabsTrigger value="squads">Squads</TabsTrigger>
            </TabsList>
            
            <TabsContent value="scorecard">
              <Card>
                <CardContent className="p-6">
                  {match.fantasyEnabled ? (
                    <div className="space-y-4">
                      {/* Scorecard would be shown here if available */}
                      <p>Detailed scorecard will be available here.</p>
                    </div>
                  ) : (
                    <div className="text-center py-4">
                      <User className="h-8 w-8 mx-auto mb-2 text-muted-foreground" />
                      <p className="text-muted-foreground">
                        Detailed scorecard is not available for this match.
                      </p>
                    </div>
                  )}
                </CardContent>
              </Card>
            </TabsContent>
            
            <TabsContent value="info">
              <Card>
                <CardContent className="p-6">
                  <div className="space-y-4">
                    <div>
                      <h3 className="font-medium mb-2">Match Information</h3>
                      <div className="text-sm space-y-2">
                        <div className="grid grid-cols-3 gap-2 py-2 border-b">
                          <div className="font-medium">Match Type</div>
                          <div className="col-span-2">{match.matchType || "Not specified"}</div>
                        </div>
                        <div className="grid grid-cols-3 gap-2 py-2 border-b">
                          <div className="font-medium">Venue</div>
                          <div className="col-span-2">{match.venue}</div>
                        </div>
                        <div className="grid grid-cols-3 gap-2 py-2 border-b">
                          <div className="font-medium">Date</div>
                          <div className="col-span-2">{formatMatchDate(match.dateTimeGMT)}</div>
                        </div>
                        {match.tossWinner && (
                          <div className="grid grid-cols-3 gap-2 py-2 border-b">
                            <div className="font-medium">Toss</div>
                            <div className="col-span-2">
                              {match.tossWinner} won and chose to {match.tossChoice}
                            </div>
                          </div>
                        )}
                        {match.matchWinner && (
                          <div className="grid grid-cols-3 gap-2 py-2 border-b">
                            <div className="font-medium">Result</div>
                            <div className="col-span-2">
                              {match.matchWinner} won the match
                              {match.matchWinMargin && (
                                <span> by {match.matchWinMargin} {match.matchWinningTeam}</span>
                              )}
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
            
            <TabsContent value="squads">
              <Card>
                <CardContent className="p-6 text-center">
                  <User className="h-8 w-8 mx-auto mb-2 text-muted-foreground" />
                  <p className="text-muted-foreground">
                    Squad information is not available for this match.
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
