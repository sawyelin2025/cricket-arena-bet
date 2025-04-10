
import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { ArrowLeft, CalendarDays, Clock, MapPin } from "lucide-react";
import { cricketAPI, LiveMatch, ScheduledMatch } from "@/lib/api";
import { toast } from "sonner";

export default function MatchDetails() {
  const { matchId } = useParams<{ matchId: string }>();
  const [match, setMatch] = useState<LiveMatch | ScheduledMatch | null>(null);
  const [loading, setLoading] = useState(true);
  const [isLiveMatch, setIsLiveMatch] = useState(false);

  useEffect(() => {
    const fetchMatchData = async () => {
      if (!matchId) return;
      
      try {
        setLoading(true);
        
        // Try to find in live matches first
        const liveMatches = await cricketAPI.getLiveScores();
        const liveMatch = liveMatches.find(m => m.matchId === matchId);
        
        if (liveMatch) {
          setMatch(liveMatch);
          setIsLiveMatch(true);
        } else {
          // If not live, check upcoming matches
          const upcomingMatches = await cricketAPI.getUpcomingMatches();
          const scheduledMatch = upcomingMatches.find(m => m.matchId === matchId);
          
          if (scheduledMatch) {
            setMatch(scheduledMatch);
            setIsLiveMatch(false);
          } else {
            // If not found in either, show error
            toast.error("Match not found");
          }
        }
      } catch (error) {
        console.error("Error fetching match details:", error);
        toast.error("Failed to load match details");
      } finally {
        setLoading(false);
      }
    };

    fetchMatchData();
  }, [matchId]);

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="flex items-center gap-4">
          <Link to="/user/live">
            <Button variant="outline" size="icon">
              <ArrowLeft className="h-4 w-4" />
            </Button>
          </Link>
          <div className="animate-pulse">
            <div className="h-8 bg-muted rounded w-64 mb-2" />
            <div className="h-4 bg-muted rounded w-40" />
          </div>
        </div>
        
        <Card className="animate-pulse">
          <CardContent className="p-8">
            <div className="h-40 bg-muted rounded" />
          </CardContent>
        </Card>
      </div>
    );
  }

  if (!match) {
    return (
      <div className="space-y-6">
        <div className="flex items-center gap-4">
          <Link to="/user/live">
            <Button variant="outline" size="icon">
              <ArrowLeft className="h-4 w-4" />
            </Button>
          </Link>
          <h1 className="text-3xl font-bold">Match Not Found</h1>
        </div>
        
        <Card>
          <CardContent className="p-8 text-center">
            <p className="text-muted-foreground">The match you're looking for could not be found.</p>
            <Link to="/user/live">
              <Button className="mt-4">
                View Live Matches
              </Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <ScrollArea className="h-[calc(100vh-140px)]">
      <div className="space-y-6 pr-4">
        <div className="flex items-center gap-4">
          <Link to={isLiveMatch ? "/user/live" : "/user/schedule"}>
            <Button variant="outline" size="icon">
              <ArrowLeft className="h-4 w-4" />
            </Button>
          </Link>
          <div>
            <h1 className="text-3xl font-bold tracking-tight">{match.matchTitle}</h1>
            <p className="text-muted-foreground flex items-center gap-2">
              {match.seriesName}
            </p>
          </div>
        </div>

        <Card className="overflow-hidden">
          <CardHeader className="pb-2 bg-card border-b">
            <div className="flex justify-between items-center">
              <CardTitle className="text-xl flex items-center gap-2">
                <Clock className="h-5 w-5 text-cricket-green" />
                Match Info
              </CardTitle>
              {isLiveMatch && (
                <Badge variant="destructive" className="animate-pulse-red">Live</Badge>
              )}
            </div>
          </CardHeader>
          <CardContent className="p-6">
            <div className="space-y-6">
              {/* Match details */}
              <div className="flex flex-col space-y-2">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <MapPin className="h-4 w-4" />
                  <span>{(match as LiveMatch).matchVenue || (match as ScheduledMatch).venue || "Venue not specified"}</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <CalendarDays className="h-4 w-4" />
                  <span>
                    {(match as LiveMatch).matchDate || (match as ScheduledMatch).matchDate || "Date not specified"} 
                    {' '}
                    {(match as LiveMatch).matchTime || (match as ScheduledMatch).matchTime || ""}
                  </span>
                </div>
                {(match as LiveMatch).matchFormat && (
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Badge variant="outline">{(match as LiveMatch).matchFormat}</Badge>
                  </div>
                )}
              </div>

              {/* Live match scorecard */}
              {isLiveMatch && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-4">
                  <Card className="border border-cricket-green/20">
                    <CardContent className="p-6">
                      <div className="flex items-center gap-4 mb-4">
                        <div className="w-16 h-16">
                          {(match as LiveMatch).teamOne.logo ? (
                            <img src={(match as LiveMatch).teamOne.logo} alt={(match as LiveMatch).teamOne.name} className="w-full h-full object-contain" />
                          ) : (
                            <div className="w-full h-full flex items-center justify-center bg-cricket-blue text-white rounded-full">
                              <span className="text-lg font-bold">{(match as LiveMatch).teamOne.name.substring(0, 2)}</span>
                            </div>
                          )}
                        </div>
                        <div>
                          <h3 className="font-bold text-xl">{(match as LiveMatch).teamOne.name}</h3>
                          <p className="text-lg font-mono font-semibold">{(match as LiveMatch).teamOne.score}</p>
                        </div>
                      </div>
                      <Button variant="outline" className="w-full">
                        {(match as LiveMatch).teamOne.status === "bat" ? "Batting" : "Bowling"}
                      </Button>
                    </CardContent>
                  </Card>

                  <Card className="border border-cricket-accent/20">
                    <CardContent className="p-6">
                      <div className="flex items-center gap-4 mb-4">
                        <div className="w-16 h-16">
                          {(match as LiveMatch).teamTwo.logo ? (
                            <img src={(match as LiveMatch).teamTwo.logo} alt={(match as LiveMatch).teamTwo.name} className="w-full h-full object-contain" />
                          ) : (
                            <div className="w-full h-full flex items-center justify-center bg-cricket-accent text-white rounded-full">
                              <span className="text-lg font-bold">{(match as LiveMatch).teamTwo.name.substring(0, 2)}</span>
                            </div>
                          )}
                        </div>
                        <div>
                          <h3 className="font-bold text-xl">{(match as LiveMatch).teamTwo.name}</h3>
                          <p className="text-lg font-mono font-semibold">{(match as LiveMatch).teamTwo.score}</p>
                        </div>
                      </div>
                      <Button variant="outline" className="w-full">
                        {(match as LiveMatch).teamTwo.status === "bat" ? "Batting" : "Bowling"}
                      </Button>
                    </CardContent>
                  </Card>
                </div>
              )}

              {/* Match status */}
              {isLiveMatch && (match as LiveMatch).matchStatus && (
                <div className="pt-4">
                  <Card className="bg-cricket-green/10 border-cricket-green/20">
                    <CardContent className="p-4 text-center">
                      <p className="text-cricket-green font-semibold">{(match as LiveMatch).matchStatus}</p>
                    </CardContent>
                  </Card>
                </div>
              )}

              {/* Betting options */}
              <div className="pt-6">
                <h3 className="text-xl font-semibold mb-4">Betting Options</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Card>
                    <CardContent className="p-4">
                      <div className="flex justify-between items-center">
                        <div>
                          <p className="font-semibold">{isLiveMatch ? (match as LiveMatch).teamOne.name : "Team 1"}</p>
                          <p className="text-sm text-muted-foreground">To win</p>
                        </div>
                        <Button size="sm" className="bg-blue-100 hover:bg-blue-200 text-blue-800 dark:bg-blue-900 dark:hover:bg-blue-800 dark:text-blue-200">
                          <span className="text-base font-bold">1.85</span>
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                  
                  <Card>
                    <CardContent className="p-4">
                      <div className="flex justify-between items-center">
                        <div>
                          <p className="font-semibold">{isLiveMatch ? (match as LiveMatch).teamTwo.name : "Team 2"}</p>
                          <p className="text-sm text-muted-foreground">To win</p>
                        </div>
                        <Button size="sm" className="bg-blue-100 hover:bg-blue-200 text-blue-800 dark:bg-blue-900 dark:hover:bg-blue-800 dark:text-blue-200">
                          <span className="text-base font-bold">2.10</span>
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>

              {/* Betting slip */}
              <Card className="bg-gradient-to-r from-cricket-green to-cricket-blue text-white">
                <CardContent className="p-6">
                  <h3 className="text-xl font-bold mb-4">Place Your Bet</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                    <div>
                      <label className="block text-sm mb-1">Stake Amount (₹)</label>
                      <input 
                        type="number" 
                        className="w-full p-2 rounded text-black" 
                        placeholder="Enter amount"
                        min="100"
                        max="10000"
                      />
                    </div>
                    <div>
                      <label className="block text-sm mb-1">Potential Winnings</label>
                      <p className="font-bold text-xl bg-white/20 p-2 rounded">₹0.00</p>
                    </div>
                  </div>
                  <Button className="w-full bg-white text-cricket-blue hover:bg-white/90">
                    Place Bet
                  </Button>
                </CardContent>
              </Card>
            </div>
          </CardContent>
        </Card>
      </div>
    </ScrollArea>
  );
}
