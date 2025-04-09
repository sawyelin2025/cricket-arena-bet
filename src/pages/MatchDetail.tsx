
import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowLeft, Calendar, Clock, MapPin, Trophy, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { cricketAPI, LiveMatch, ScheduledMatch } from "@/lib/api";

export default function MatchDetail() {
  const { matchId } = useParams<{ matchId: string }>();
  const [match, setMatch] = useState<LiveMatch | ScheduledMatch | null>(null);
  const [loading, setLoading] = useState(true);
  const [matchType, setMatchType] = useState<"live" | "scheduled">("live");
  
  useEffect(() => {
    const fetchMatch = async () => {
      if (!matchId) return;
      
      try {
        // Try to fetch from live matches first
        const liveMatches = await cricketAPI.getLiveScores();
        let foundMatch = liveMatches.find(m => m.match_id === matchId);
        
        if (foundMatch) {
          setMatch(foundMatch as LiveMatch);
          setMatchType("live");
        } else {
          // If not found in live matches, check scheduled matches
          const scheduledMatches = await cricketAPI.getSchedule();
          foundMatch = scheduledMatches.find(m => m.match_id === matchId);
          
          if (foundMatch) {
            setMatch(foundMatch as ScheduledMatch);
            setMatchType("scheduled");
          }
        }
      } catch (error) {
        console.error("Error fetching match details:", error);
      } finally {
        setLoading(false);
      }
    };
    
    fetchMatch();
  }, [matchId]);
  
  // Helper function to determine if it's a LiveMatch
  const isLiveMatch = (match: any): match is LiveMatch => {
    return match && "team1" in match && "team2" in match;
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Link to="/user/dashboard">
          <Button variant="outline" size="icon">
            <ArrowLeft className="h-4 w-4" />
          </Button>
        </Link>
        <div>
          <h1 className="text-3xl font-bold tracking-tight">
            Match Details
          </h1>
          <p className="text-muted-foreground">
            Comprehensive information about the cricket match.
          </p>
        </div>
      </div>

      {loading ? (
        <Card className="animate-pulse">
          <CardHeader className="bg-muted h-36" />
          <CardContent className="p-6">
            <div className="bg-muted h-6 w-3/4 mb-4 rounded" />
            <div className="bg-muted h-4 w-1/2 mb-2 rounded" />
            <div className="bg-muted h-4 w-2/3 mb-2 rounded" />
            <div className="bg-muted h-4 w-1/3 rounded" />
          </CardContent>
        </Card>
      ) : match ? (
        <div className="space-y-6">
          <Card className="overflow-hidden">
            <CardHeader className={`${matchType === "live" ? "bg-gradient-to-r from-cricket-green to-cricket-blue" : "bg-muted"} text-${matchType === "live" ? "white" : "foreground"} p-4`}>
              <div className="flex justify-between items-center">
                <div className="flex items-center gap-2">
                  <Trophy className="h-5 w-5" />
                  <p className="text-sm font-medium">{match.series_name}</p>
                </div>
                <Badge 
                  variant={matchType === "live" ? "destructive" : "outline"}
                  className={matchType !== "live" ? "bg-muted-foreground/20" : ""}
                >
                  {matchType === "live" ? "Live" : "Upcoming"}
                </Badge>
              </div>
              <CardTitle className="text-xl mt-2">{match.match_title}</CardTitle>
              <div className="flex items-center gap-4 mt-4 text-sm">
                <div className="flex items-center gap-2">
                  <MapPin className="h-4 w-4" />
                  <span>{match.venue}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Calendar className="h-4 w-4" />
                  <span>{match.date}</span>
                </div>
              </div>
            </CardHeader>
            
            <CardContent className="p-6">
              {isLiveMatch(match) ? (
                <div className="space-y-6">
                  <div className="flex flex-col md:flex-row gap-6 md:items-center md:justify-between">
                    <div className="flex items-center gap-4">
                      <div className="w-16 h-16 flex-shrink-0">
                        {match.team1.logo ? (
                          <img src={match.team1.logo} alt={match.team1.name} className="w-full h-full object-contain" />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center bg-cricket-blue text-white rounded-full">
                            <span className="text-lg font-bold">{match.team1.name.substring(0, 2)}</span>
                          </div>
                        )}
                      </div>
                      <div>
                        <p className="font-bold text-xl">{match.team1.name}</p>
                        <p className="font-mono text-lg">{match.team1.score}</p>
                      </div>
                    </div>
                    <div className="text-sm bg-muted px-3 py-1 rounded-full">
                      {match.team1.status === "bat" ? "Batting" : "Bowling"}
                    </div>
                  </div>
                  
                  <div className="flex flex-col md:flex-row gap-6 md:items-center md:justify-between">
                    <div className="flex items-center gap-4">
                      <div className="w-16 h-16 flex-shrink-0">
                        {match.team2.logo ? (
                          <img src={match.team2.logo} alt={match.team2.name} className="w-full h-full object-contain" />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center bg-cricket-blue text-white rounded-full">
                            <span className="text-lg font-bold">{match.team2.name.substring(0, 2)}</span>
                          </div>
                        )}
                      </div>
                      <div>
                        <p className="font-bold text-xl">{match.team2.name}</p>
                        <p className="font-mono text-lg">{match.team2.score}</p>
                      </div>
                    </div>
                    <div className="text-sm bg-muted px-3 py-1 rounded-full">
                      {match.team2.status === "bat" ? "Batting" : "Bowling"}
                    </div>
                  </div>
                  
                  <div className="p-4 bg-muted/30 rounded-lg border">
                    <p className="text-center font-medium text-cricket-green">{match.summary}</p>
                  </div>
                </div>
              ) : (
                <div className="space-y-6">
                  <div className="p-6 bg-muted/30 rounded-lg border text-center">
                    <h3 className="text-lg font-medium mb-2">{match.match_title}</h3>
                    <p className="text-muted-foreground">{(match as ScheduledMatch).match_format}</p>
                    <p className="mt-4 text-cricket-green font-medium">
                      {(match as ScheduledMatch).status === "not start" ? "Match hasn't started yet" : match.status}
                    </p>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
          
          <Tabs defaultValue="info" className="space-y-4">
            <TabsList>
              <TabsTrigger value="info">Match Info</TabsTrigger>
              <TabsTrigger value="scorecard">Scorecard</TabsTrigger>
              <TabsTrigger value="commentary">Commentary</TabsTrigger>
              <TabsTrigger value="statistics">Statistics</TabsTrigger>
            </TabsList>
            
            <TabsContent value="info" className="space-y-4">
              <Card>
                <CardContent className="p-6">
                  <h3 className="text-lg font-medium mb-4">Match Information</h3>
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Series</span>
                      <span className="font-medium">{match.series_name}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Venue</span>
                      <span className="font-medium">{match.venue}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Date & Time</span>
                      <span className="font-medium">{match.date}</span>
                    </div>
                    {isLiveMatch(match) && (
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Match Status</span>
                        <span className="font-medium">{match.status}</span>
                      </div>
                    )}
                    {!isLiveMatch(match) && (
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Match Format</span>
                        <span className="font-medium">{(match as ScheduledMatch).match_format}</span>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
            
            <TabsContent value="scorecard">
              <Card>
                <CardContent className="p-6 text-center">
                  <Clock className="h-6 w-6 mx-auto mb-2 text-muted-foreground" />
                  <p className="text-muted-foreground">
                    {matchType === "live" ? "Detailed scorecard will be available soon." : "Scorecard will be available when the match starts."}
                  </p>
                </CardContent>
              </Card>
            </TabsContent>
            
            <TabsContent value="commentary">
              <Card>
                <CardContent className="p-6 text-center">
                  <Clock className="h-6 w-6 mx-auto mb-2 text-muted-foreground" />
                  <p className="text-muted-foreground">
                    {matchType === "live" ? "Live commentary will be available soon." : "Commentary will be available when the match starts."}
                  </p>
                </CardContent>
              </Card>
            </TabsContent>
            
            <TabsContent value="statistics">
              <Card>
                <CardContent className="p-6 text-center">
                  <Clock className="h-6 w-6 mx-auto mb-2 text-muted-foreground" />
                  <p className="text-muted-foreground">
                    {matchType === "live" ? "Match statistics will be available soon." : "Statistics will be available when the match starts."}
                  </p>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      ) : (
        <Card>
          <CardContent className="p-6 text-center">
            <p className="text-muted-foreground py-8">Match not found.</p>
            <Button asChild>
              <Link to="/user/dashboard">Go to Dashboard</Link>
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
