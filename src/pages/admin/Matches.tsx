
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Edit, RefreshCw, Search } from "lucide-react";
import { cricketAPI, LiveMatch } from "@/lib/api";
import { useEffect, useState } from "react";

export default function AdminMatches() {
  const [liveMatches, setLiveMatches] = useState<LiveMatch[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    const fetchMatches = async () => {
      try {
        const matches = await cricketAPI.getLiveScores();
        setLiveMatches(matches);
      } catch (error) {
        console.error("Error fetching matches:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchMatches();
  }, []);

  const filteredMatches = liveMatches.filter(match => 
    match.match_title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    match.series_name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const refreshMatches = async () => {
    setLoading(true);
    try {
      const matches = await cricketAPI.getLiveScores();
      setLiveMatches(matches);
    } catch (error) {
      console.error("Error refreshing matches:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Manage Matches</h1>
          <p className="text-muted-foreground">
            Monitor and update match information
          </p>
        </div>
        <Button onClick={refreshMatches} disabled={loading}>
          <RefreshCw className="mr-2 h-4 w-4" />
          Refresh Data
        </Button>
      </div>

      <div className="flex items-center space-x-2">
        <div className="relative flex-1">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input
            type="search"
            placeholder="Search matches..."
            className="pl-8"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
      </div>

      <Tabs defaultValue="live">
        <TabsList>
          <TabsTrigger value="live">Live Matches</TabsTrigger>
          <TabsTrigger value="upcoming">Upcoming</TabsTrigger>
          <TabsTrigger value="completed">Completed</TabsTrigger>
        </TabsList>
        
        <TabsContent value="live" className="space-y-4">
          {loading ? (
            <div className="space-y-4">
              {[1, 2, 3].map((i) => (
                <Card key={i} className="animate-pulse">
                  <CardHeader className="pb-2">
                    <div className="h-5 bg-muted rounded w-1/3" />
                  </CardHeader>
                  <CardContent>
                    <div className="h-24 bg-muted rounded" />
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : filteredMatches.length > 0 ? (
            <div className="space-y-4">
              {filteredMatches.map((match) => (
                <Card key={match.match_id}>
                  <CardHeader className="pb-2">
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-lg">{match.match_title}</CardTitle>
                      <Badge variant="secondary">Live</Badge>
                    </div>
                    <CardDescription>{match.series_name}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <p className="text-sm font-medium mb-1">Team 1</p>
                          <div className="flex items-center space-x-2">
                            <div className="w-8 h-8">
                              {match.team1.logo ? (
                                <img src={match.team1.logo} alt={match.team1.name} className="w-full h-full object-contain" />
                              ) : (
                                <div className="w-8 h-8 bg-muted rounded-full flex items-center justify-center">
                                  <span className="text-xs">{match.team1.name.substring(0, 2)}</span>
                                </div>
                              )}
                            </div>
                            <div>
                              <p className="font-medium">{match.team1.name}</p>
                              <p className="text-sm font-mono">{match.team1.score}</p>
                            </div>
                          </div>
                        </div>
                        
                        <div>
                          <p className="text-sm font-medium mb-1">Team 2</p>
                          <div className="flex items-center space-x-2">
                            <div className="w-8 h-8">
                              {match.team2.logo ? (
                                <img src={match.team2.logo} alt={match.team2.name} className="w-full h-full object-contain" />
                              ) : (
                                <div className="w-8 h-8 bg-muted rounded-full flex items-center justify-center">
                                  <span className="text-xs">{match.team2.name.substring(0, 2)}</span>
                                </div>
                              )}
                            </div>
                            <div>
                              <p className="font-medium">{match.team2.name}</p>
                              <p className="text-sm font-mono">{match.team2.score}</p>
                            </div>
                          </div>
                        </div>
                      </div>
                      
                      <div className="flex items-center justify-between">
                        <p className="text-sm text-muted-foreground">
                          {match.venue} | {new Date(match.date).toLocaleString()}
                        </p>
                        <Button variant="outline" size="sm" className="gap-1">
                          <Edit className="h-3.5 w-3.5" />
                          <span>Update</span>
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <Card>
              <CardContent className="p-6 text-center">
                <p className="text-muted-foreground py-8">No live matches found.</p>
              </CardContent>
            </Card>
          )}
        </TabsContent>
        
        <TabsContent value="upcoming">
          <Card>
            <CardContent className="p-6 text-center py-8">
              <p className="text-muted-foreground">Upcoming matches will be shown here.</p>
            </CardContent>
          </Card>
        </TabsContent>
        
        <TabsContent value="completed">
          <Card>
            <CardContent className="p-6 text-center py-8">
              <p className="text-muted-foreground">Completed matches will be shown here.</p>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
