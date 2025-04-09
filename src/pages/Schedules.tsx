import { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { format, parseISO } from "date-fns";
import { CalendarDays, Clock, MapPin } from "lucide-react";
import { cricketAPI, ScheduledMatch } from "@/lib/api";

// Group matches by date
const groupMatchesByDate = (matches: ScheduledMatch[]) => {
  const groups: Record<string, ScheduledMatch[]> = {};
  
  matches.forEach(match => {
    try {
      const date = format(parseISO(match.date), 'yyyy-MM-dd');
      if (!groups[date]) {
        groups[date] = [];
      }
      groups[date].push(match);
    } catch (error) {
      console.error("Date parsing error:", error);
    }
  });
  
  return Object.entries(groups)
    .map(([date, matches]) => ({
      date,
      formattedDate: format(parseISO(date), 'EEEE, MMMM d, yyyy'),
      matches
    }))
    .sort((a, b) => a.date.localeCompare(b.date));
};

export default function Schedules() {
  const [scheduledMatches, setScheduledMatches] = useState<ScheduledMatch[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const matches = await cricketAPI.getSchedule();
        setScheduledMatches(matches);
      } catch (error) {
        console.error("Error fetching schedule:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const groupedMatches = groupMatchesByDate(scheduledMatches);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Match Schedules</h1>
        <p className="text-muted-foreground">
          Upcoming cricket matches from around the world.
        </p>
      </div>

      <Tabs defaultValue="all" className="space-y-4">
        <TabsList>
          <TabsTrigger value="all">All Matches</TabsTrigger>
          <TabsTrigger value="t20">T20</TabsTrigger>
          <TabsTrigger value="odi">ODI</TabsTrigger>
          <TabsTrigger value="test">Test</TabsTrigger>
        </TabsList>
        
        <TabsContent value="all" className="space-y-4">
          {loading ? (
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-center py-8">
                  <CalendarDays className="w-6 h-6 mr-2 animate-pulse" />
                  <p>Loading schedule...</p>
                </div>
              </CardContent>
            </Card>
          ) : groupedMatches.length > 0 ? (
            <Accordion type="single" collapsible defaultValue={groupedMatches[0]?.date}>
              {groupedMatches.map((group) => (
                <AccordionItem key={group.date} value={group.date}>
                  <AccordionTrigger className="hover:bg-muted/50 px-4">
                    <div className="flex items-center">
                      <CalendarDays className="w-5 h-5 mr-2 text-cricket-green" />
                      <span>{group.formattedDate}</span>
                      <span className="ml-2 bg-muted text-muted-foreground text-xs py-0.5 px-2 rounded-full">
                        {group.matches.length} matches
                      </span>
                    </div>
                  </AccordionTrigger>
                  <AccordionContent>
                    <div className="space-y-3 p-4">
                      {group.matches.map((match) => (
                        <Card key={match.match_id} className="match-card overflow-hidden">
                          <CardHeader className="py-3 px-4">
                            <div className="flex justify-between items-center">
                              <p className="text-sm font-medium">{match.series_name}</p>
                              <span className="text-xs bg-muted px-2 py-0.5 rounded-full">
                                {match.match_format}
                              </span>
                            </div>
                            <CardTitle className="text-base">{match.match_title}</CardTitle>
                          </CardHeader>
                          <CardContent className="py-3 px-4">
                            <div className="flex flex-col sm:flex-row gap-3 sm:items-center justify-between">
                              <div className="flex items-center gap-2">
                                <MapPin className="h-3.5 w-3.5 text-muted-foreground" />
                                <span className="text-sm">{match.venue}</span>
                              </div>
                              <div className="flex items-center gap-2 text-sm">
                                <Clock className="h-3.5 w-3.5 text-muted-foreground" />
                                <span>
                                  {(() => {
                                    try {
                                      return format(
                                        parseISO(match.date),
                                        'h:mm a'
                                      );
                                    } catch (e) {
                                      return match.date;
                                    }
                                  })()}
                                </span>
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          ) : (
            <Card>
              <CardContent className="p-6 text-center">
                <p className="text-muted-foreground py-8">No scheduled matches found.</p>
              </CardContent>
            </Card>
          )}
        </TabsContent>
        
        {/* Other match format tabs would have similar content with filtered data */}
        <TabsContent value="t20">
          <Card>
            <CardContent className="p-6 text-center">
              <p className="text-muted-foreground">T20 matches will be shown here.</p>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="odi">
          <Card>
            <CardContent className="p-6 text-center">
              <p className="text-muted-foreground">ODI matches will be shown here.</p>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="test">
          <Card>
            <CardContent className="p-6 text-center">
              <p className="text-muted-foreground">Test matches will be shown here.</p>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
