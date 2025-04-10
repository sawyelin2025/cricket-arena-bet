
import { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ChevronRight, CalendarClock, Trophy } from "lucide-react";
import { Link, useParams } from "react-router-dom";
import { cricketAPI, Series, ScheduledMatch } from "@/lib/api";
import { ScrollArea } from "@/components/ui/scroll-area";
import { toast } from "sonner";

export default function SeriesPage() {
  const { seriesId } = useParams<{ seriesId: string }>();
  const [seriesList, setSeriesList] = useState<Series[]>([]);
  const [seriesMatches, setSeriesMatches] = useState<ScheduledMatch[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("ongoing");

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        
        if (seriesId) {
          // Viewing a specific series
          const [seriesInfo, matches] = await Promise.all([
            cricketAPI.getSeriesById(seriesId),
            cricketAPI.getSeriesMatches(seriesId)
          ]);
          
          if (seriesInfo) {
            setSeriesList([seriesInfo]);
          }
          
          setSeriesMatches(matches);
        } else {
          // Viewing all series
          const series = await cricketAPI.getSeries();
          setSeriesList(series);
        }
      } catch (error) {
        console.error("Error fetching series:", error);
        toast.error("Failed to load series data. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [seriesId]);

  // Filter series by status
  const ongoingSeries = seriesList.filter(series => series.status === "Ongoing");
  const upcomingSeries = seriesList.filter(series => series.status === "Upcoming");
  const completedSeries = seriesList.filter(series => series.status === "Completed");

  // If we're looking at a specific series
  if (seriesId && seriesList.length === 1) {
    const series = seriesList[0];
    
    return (
      <ScrollArea className="h-[calc(100vh-140px)]">
        <div className="space-y-6 pr-4">
          <div className="flex items-center gap-2">
            <Link to="/user/series">
              <Button variant="outline" size="sm">
                <ChevronRight className="h-4 w-4 rotate-180 mr-1" />
                Back to Series
              </Button>
            </Link>
            
            <Badge variant="outline" className={
              series.status === "Ongoing" ? "text-cricket-green border-cricket-green/30" :
              series.status === "Upcoming" ? "text-cricket-blue border-cricket-blue/30" :
              "text-muted-foreground border-muted-foreground/30"
            }>
              {series.status}
            </Badge>
          </div>
          
          <div>
            <h1 className="text-3xl font-bold tracking-tight">{series.seriesName || series.name}</h1>
            {(series.seriesDate || (series.start_date && series.end_date)) && (
              <p className="text-muted-foreground flex items-center gap-2">
                <CalendarClock className="h-4 w-4" />
                {series.seriesDate || `${series.start_date} - ${series.end_date}`}
              </p>
            )}
          </div>
          
          <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
            <Trophy className="h-5 w-5 text-cricket-green" />
            Series Matches
          </h2>
          
          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {[1, 2, 3, 4].map((i) => (
                <Card key={i} className="animate-pulse">
                  <CardContent className="p-6">
                    <div className="bg-muted h-6 w-3/4 mb-4 rounded" />
                    <div className="bg-muted h-4 w-1/2 mb-2 rounded" />
                    <div className="bg-muted h-4 w-2/3 rounded" />
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : seriesMatches.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {seriesMatches.map((match, index) => (
                <Link 
                  to={`/user/matches/${match.matchId}`} 
                  key={match.matchId || index}
                  className="animate-fade-in"
                  style={{ animationDelay: `${index * 0.05}s` }}
                >
                  <Card className="match-card h-full hover:shadow-md transition-all">
                    <CardContent className="p-4">
                      <h3 className="font-semibold mb-2">{match.matchTitle}</h3>
                      <div className="text-sm text-muted-foreground mb-3 flex items-center gap-2">
                        <CalendarClock className="h-4 w-4" />
                        <span>{match.matchDate} {match.matchTime}</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <p className="text-sm">{match.matchVenue || match.venue}</p>
                        <Badge variant={match.currentStatus === "live" ? "destructive" : "secondary"}>
                          {match.currentStatus === "live" ? "Live" : match.currentStatus}
                        </Badge>
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          ) : (
            <Card>
              <CardContent className="p-6 text-center">
                <p className="text-muted-foreground py-4">No matches found for this series.</p>
              </CardContent>
            </Card>
          )}
        </div>
      </ScrollArea>
    );
  }

  // Regular series listing page
  return (
    <ScrollArea className="h-[calc(100vh-140px)]">
      <div className="space-y-6 pr-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Cricket Series</h1>
          <p className="text-muted-foreground">
            Browse ongoing, upcoming, and completed cricket series.
          </p>
        </div>

        <Tabs 
          defaultValue={activeTab} 
          value={activeTab}
          onValueChange={setActiveTab}
          className="space-y-4"
        >
          <TabsList>
            <TabsTrigger value="ongoing">
              Ongoing
              {ongoingSeries.length > 0 && (
                <Badge variant="secondary" className="ml-2">{ongoingSeries.length}</Badge>
              )}
            </TabsTrigger>
            <TabsTrigger value="upcoming">
              Upcoming
              {upcomingSeries.length > 0 && (
                <Badge variant="secondary" className="ml-2">{upcomingSeries.length}</Badge>
              )}
            </TabsTrigger>
            <TabsTrigger value="completed">
              Completed
              {completedSeries.length > 0 && (
                <Badge variant="secondary" className="ml-2">{completedSeries.length}</Badge>
              )}
            </TabsTrigger>
          </TabsList>
          
          <TabsContent value="ongoing" className="space-y-4">
            {loading ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {[1, 2, 3].map((i) => (
                  <Card key={i} className="animate-pulse">
                    <CardHeader className="bg-muted h-20" />
                    <CardContent className="p-6">
                      <div className="bg-muted h-6 w-3/4 mb-4 rounded" />
                      <div className="bg-muted h-4 w-1/2 mb-2 rounded" />
                    </CardContent>
                  </Card>
                ))}
              </div>
            ) : ongoingSeries.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {ongoingSeries.map((series, index) => (
                  <Link 
                    to={`/user/series/${series.series_id}`} 
                    key={series.series_id || index}
                    className="animate-fade-in"
                    style={{ animationDelay: `${index * 0.05}s` }}
                  >
                    <Card className="match-card h-full hover:shadow-md transition-all">
                      <CardHeader className="bg-gradient-to-r from-cricket-green to-cricket-blue text-white p-4">
                        <div className="flex justify-between items-center">
                          <Trophy className="h-5 w-5" />
                          <Badge variant="outline" className="text-white border-white/30">
                            Ongoing
                          </Badge>
                        </div>
                        <CardTitle className="text-lg mt-2">{series.seriesName || series.name}</CardTitle>
                      </CardHeader>
                      <CardContent className="p-4">
                        {(series.seriesDate || (series.start_date && series.end_date)) && (
                          <div className="flex items-center text-sm text-muted-foreground mb-3">
                            <CalendarClock className="h-4 w-4 mr-2" />
                            <span>
                              {series.seriesDate || `${series.start_date} - ${series.end_date}`}
                            </span>
                          </div>
                        )}
                        <Button variant="outline" size="sm" className="w-full mt-2">
                          <span>View Matches</span>
                          <ChevronRight className="h-4 w-4 ml-1" />
                        </Button>
                      </CardContent>
                    </Card>
                  </Link>
                ))}
              </div>
            ) : (
              <Card>
                <CardContent className="p-6 text-center">
                  <p className="text-muted-foreground py-4">No ongoing series at the moment.</p>
                </CardContent>
              </Card>
            )}
          </TabsContent>
          
          <TabsContent value="upcoming" className="space-y-4">
            {loading ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {[1, 2, 3].map((i) => (
                  <Card key={i} className="animate-pulse">
                    <CardHeader className="bg-muted h-20" />
                    <CardContent className="p-6">
                      <div className="bg-muted h-6 w-3/4 mb-4 rounded" />
                      <div className="bg-muted h-4 w-1/2 mb-2 rounded" />
                    </CardContent>
                  </Card>
                ))}
              </div>
            ) : upcomingSeries.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {upcomingSeries.map((series, index) => (
                  <Link 
                    to={`/user/series/${series.series_id}`} 
                    key={series.series_id || index}
                    className="animate-fade-in"
                    style={{ animationDelay: `${index * 0.05}s` }}
                  >
                    <Card className="match-card h-full hover:shadow-md transition-all">
                      <CardHeader className="bg-card p-4 border-b">
                        <div className="flex justify-between items-center">
                          <Trophy className="h-5 w-5 text-cricket-green" />
                          <Badge variant="outline" className="text-cricket-blue border-cricket-blue/30">
                            Upcoming
                          </Badge>
                        </div>
                        <CardTitle className="text-lg mt-2">{series.seriesName || series.name}</CardTitle>
                      </CardHeader>
                      <CardContent className="p-4">
                        {(series.seriesDate || (series.start_date && series.end_date)) && (
                          <div className="flex items-center text-sm text-muted-foreground mb-3">
                            <CalendarClock className="h-4 w-4 mr-2" />
                            <span>
                              {series.seriesDate || `${series.start_date} - ${series.end_date}`}
                            </span>
                          </div>
                        )}
                        <Button variant="outline" size="sm" className="w-full mt-2">
                          <span>View Details</span>
                          <ChevronRight className="h-4 w-4 ml-1" />
                        </Button>
                      </CardContent>
                    </Card>
                  </Link>
                ))}
              </div>
            ) : (
              <Card>
                <CardContent className="p-6 text-center">
                  <p className="text-muted-foreground py-4">No upcoming series found.</p>
                </CardContent>
              </Card>
            )}
          </TabsContent>
          
          <TabsContent value="completed" className="space-y-4">
            {loading ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {[1, 2, 3].map((i) => (
                  <Card key={i} className="animate-pulse">
                    <CardHeader className="bg-muted h-20" />
                    <CardContent className="p-6">
                      <div className="bg-muted h-6 w-3/4 mb-4 rounded" />
                      <div className="bg-muted h-4 w-1/2 mb-2 rounded" />
                    </CardContent>
                  </Card>
                ))}
              </div>
            ) : completedSeries.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {completedSeries.map((series, index) => (
                  <Link 
                    to={`/user/series/${series.series_id}`} 
                    key={series.series_id || index}
                    className="animate-fade-in"
                    style={{ animationDelay: `${index * 0.05}s` }}
                  >
                    <Card className="match-card h-full hover:shadow-md transition-all">
                      <CardHeader className="bg-muted p-4 border-b">
                        <div className="flex justify-between items-center">
                          <Trophy className="h-5 w-5 text-cricket-accent" />
                          <Badge variant="outline" className="text-muted-foreground border-muted-foreground/30">
                            Completed
                          </Badge>
                        </div>
                        <CardTitle className="text-lg mt-2">{series.seriesName || series.name}</CardTitle>
                      </CardHeader>
                      <CardContent className="p-4">
                        {(series.seriesDate || (series.start_date && series.end_date)) && (
                          <div className="flex items-center text-sm text-muted-foreground mb-3">
                            <CalendarClock className="h-4 w-4 mr-2" />
                            <span>
                              {series.seriesDate || `${series.start_date} - ${series.end_date}`}
                            </span>
                          </div>
                        )}
                        <Button variant="outline" size="sm" className="w-full mt-2">
                          <span>View Results</span>
                          <ChevronRight className="h-4 w-4 ml-1" />
                        </Button>
                      </CardContent>
                    </Card>
                  </Link>
                ))}
              </div>
            ) : (
              <Card>
                <CardContent className="p-6 text-center">
                  <p className="text-muted-foreground py-4">No completed series found.</p>
                </CardContent>
              </Card>
            )}
          </TabsContent>
        </Tabs>
      </div>
    </ScrollArea>
  );
}
