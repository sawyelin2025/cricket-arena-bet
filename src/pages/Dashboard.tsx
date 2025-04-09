
import { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { formatDistanceToNow, parseISO } from "date-fns";
import { CalendarDays, Clock, MapPin } from "lucide-react";
import { cricketAPI, LiveMatch, ScheduledMatch } from "@/lib/api";
import { Link } from "react-router-dom";
import { toast } from "sonner";

export default function Dashboard() {
  const [liveMatches, setLiveMatches] = useState<LiveMatch[]>([]);
  const [upcomingMatches, setUpcomingMatches] = useState<ScheduledMatch[]>([]);
  const [loading, setLoading] = useState({
    live: true,
    upcoming: true
  });

  useEffect(() => {
    const fetchLiveMatches = async () => {
      try {
        const matches = await cricketAPI.getLiveScores();
        setLiveMatches(matches);
      } catch (error) {
        console.error("Error fetching live matches:", error);
        toast.error("Failed to fetch live matches");
      } finally {
        setLoading(prev => ({ ...prev, live: false }));
      }
    };
    
    const fetchUpcomingMatches = async () => {
      try {
        const matches = await cricketAPI.getUpcomingMatches();
        setUpcomingMatches(matches.slice(0, 5)); // Get only the top 5 upcoming matches
      } catch (error) {
        console.error("Error fetching upcoming matches:", error);
        toast.error("Failed to fetch upcoming matches");
      } finally {
        setLoading(prev => ({ ...prev, upcoming: false }));
      }
    };
    
    fetchLiveMatches();
    fetchUpcomingMatches();
    
    // Set up periodic refresh for live matches (every 30 seconds)
    const intervalId = setInterval(fetchLiveMatches, 30000);
    return () => clearInterval(intervalId);
  }, []);

  // Format match date to relative time
  const formatMatchTime = (dateString: string) => {
    try {
      const date = new Date(dateString);
      return formatDistanceToNow(date, { addSuffix: true });
    } catch (error) {
      return dateString;
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row gap-4 md:items-center md:justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
          <p className="text-muted-foreground">
            Get real-time cricket updates and match information.
          </p>
        </div>
      </div>

      <Tabs defaultValue="live" className="space-y-4">
        <TabsList>
          <TabsTrigger value="live" className="relative">
            Live Matches
            {liveMatches.length > 0 && (
              <span className="ml-2 rounded-full bg-cricket-red w-2 h-2 absolute -top-0.5 right-0" />
            )}
          </TabsTrigger>
          <TabsTrigger value="upcoming">Upcoming</TabsTrigger>
          <TabsTrigger value="recent">Recent</TabsTrigger>
        </TabsList>
        
        <TabsContent value="live" className="space-y-4">
          {loading.live ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {[1, 2, 3].map((i) => (
                <Card key={i} className="animate-pulse">
                  <CardHeader className="bg-muted h-24" />
                  <CardContent className="p-6">
                    <div className="bg-muted h-6 w-3/4 mb-4 rounded" />
                    <div className="bg-muted h-4 w-1/2 mb-2 rounded" />
                    <div className="bg-muted h-4 w-2/3 rounded" />
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : liveMatches.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {liveMatches.map((match) => (
                <Link to={`/user/matches/${match.match_id}`} key={match.match_id}>
                  <Card className="match-card overflow-hidden hover:shadow-lg transition-all">
                    <CardHeader className="bg-gradient-to-r from-cricket-green to-cricket-blue text-white p-4">
                      <div className="flex justify-between items-center">
                        <p className="text-sm font-medium line-clamp-1">{match.series_name}</p>
                        <span className="live-indicator">Live</span>
                      </div>
                      <CardTitle className="text-lg">{match.match_title}</CardTitle>
                    </CardHeader>
                    <CardContent className="p-4">
                      <div className="space-y-4">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <div className="team-logo">
                              {match.team1.logo ? (
                                <img
                                  src={match.team1.logo}
                                  alt={match.team1.name}
                                  className="w-full h-full object-cover"
                                />
                              ) : (
                                <span className="text-xs">{match.team1.name.substring(0, 2)}</span>
                              )}
                            </div>
                            <div>
                              <p className="font-medium">{match.team1.name}</p>
                              <p className="text-sm font-mono">{match.team1.score}</p>
                            </div>
                          </div>
                        </div>
                        
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <div className="team-logo">
                              {match.team2.logo ? (
                                <img
                                  src={match.team2.logo}
                                  alt={match.team2.name}
                                  className="w-full h-full object-cover"
                                />
                              ) : (
                                <span className="text-xs">{match.team2.name.substring(0, 2)}</span>
                              )}
                            </div>
                            <div>
                              <p className="font-medium">{match.team2.name}</p>
                              <p className="text-sm font-mono">{match.team2.score}</p>
                            </div>
                          </div>
                        </div>
                        
                        <div className="text-sm text-muted-foreground">
                          <p className="font-medium text-cricket-accent">{match.summary}</p>
                          <div className="flex items-center gap-4 mt-2">
                            <div className="flex items-center gap-1">
                              <MapPin className="w-3.5 h-3.5" />
                              <span>{match.venue}</span>
                            </div>
                            <div className="flex items-center gap-1">
                              <Clock className="w-3.5 h-3.5" />
                              <span>{formatMatchTime(match.date)}</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          ) : (
            <Card>
              <CardContent className="p-6 text-center">
                <p className="text-muted-foreground">No live matches at the moment.</p>
                <p className="text-sm">Check the upcoming tab for scheduled matches.</p>
              </CardContent>
            </Card>
          )}
        </TabsContent>
        
        <TabsContent value="upcoming" className="space-y-4">
          {loading.upcoming ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {[1, 2, 3].map((i) => (
                <Card key={i} className="animate-pulse">
                  <CardHeader className="bg-muted h-24" />
                  <CardContent className="p-6">
                    <div className="bg-muted h-6 w-3/4 mb-4 rounded" />
                    <div className="bg-muted h-4 w-1/2 mb-2 rounded" />
                    <div className="bg-muted h-4 w-2/3 rounded" />
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : upcomingMatches.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {upcomingMatches.map((match) => (
                <Link to={`/user/matches/${match.match_id}`} key={match.match_id}>
                  <Card className="match-card overflow-hidden hover:shadow-lg transition-all">
                    <CardHeader className="bg-muted p-4">
                      <div className="flex justify-between items-center">
                        <p className="text-sm font-medium line-clamp-1">{match.series_name}</p>
                        <span className="text-xs bg-muted-foreground/20 px-2 py-0.5 rounded-full">
                          {match.match_format}
                        </span>
                      </div>
                      <CardTitle className="text-base">{match.match_title}</CardTitle>
                    </CardHeader>
                    <CardContent className="p-4">
                      <div className="space-y-3">
                        <div className="flex items-center gap-2">
                          <MapPin className="h-4 w-4 text-muted-foreground" />
                          <span className="text-sm">{match.venue}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <CalendarDays className="h-4 w-4 text-muted-foreground" />
                          <span className="text-sm">{match.date}</span>
                        </div>
                        <Button variant="outline" size="sm" className="w-full mt-2">
                          View Details
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          ) : (
            <Card>
              <CardContent className="p-6 text-center">
                <p className="text-muted-foreground">No upcoming matches found.</p>
              </CardContent>
            </Card>
          )}
        </TabsContent>
        
        <TabsContent value="recent">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center gap-2">
                <Clock className="w-5 h-5 text-muted-foreground" />
                <p>Recent matches will appear here. Check back soon!</p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
