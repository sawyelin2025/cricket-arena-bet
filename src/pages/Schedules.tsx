import { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { format, parseISO } from "date-fns";
import { CalendarDays, Clock, MapPin } from "lucide-react";
import { Link } from "react-router-dom";
import { cricketAPI, ScheduledMatch } from "@/lib/api";

// Group matches by date
const groupMatchesByDate = (matches: ScheduledMatch[]) => {
  const groups: Record<string, ScheduledMatch[]> = {};
  
  matches.forEach(match => {
    try {
      // Use matchDate if available, otherwise date
      const dateStr = match.matchDate || match.date || "";
      // Simple date parsing - in a real app, you'd want more robust parsing
      const date = dateStr ? new Date(dateStr) : new Date();
      const formattedDate = format(date, 'yyyy-MM-dd');
      
      if (!groups[formattedDate]) {
        groups[formattedDate] = [];
      }
      groups[formattedDate].push(match);
    } catch (error) {
      console.error("Date parsing error:", error);
    }
  });
  
  return Object.entries(groups)
    .map(([date, matches]) => ({
      date,
      formattedDate: format(new Date(date), 'EEEE, MMMM d, yyyy'),
      matches
    }))
    .sort((a, b) => a.date.localeCompare(b.date));
};

export default function Schedules() {
  const [allMatches, setAllMatches] = useState<ScheduledMatch[]>([]);
  const [t20Matches, setT20Matches] = useState<ScheduledMatch[]>([]);
  const [odiMatches, setOdiMatches] = useState<ScheduledMatch[]>([]);
  const [testMatches, setTestMatches] = useState<ScheduledMatch[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("all");

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        
        // Fetch all matches
        const matches = await cricketAPI.getSchedule();
        setAllMatches(matches);
        
        // Filter matches by format
        setT20Matches(matches.filter(match => match.matchFormat?.toLowerCase().includes('t20')));
        setOdiMatches(matches.filter(match => match.matchFormat?.toLowerCase().includes('odi')));
        setTestMatches(matches.filter(match => match.matchFormat?.toLowerCase().includes('test')));
      } catch (error) {
        console.error("Error fetching schedule:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  // Get current matches based on active tab
  const getCurrentMatches = () => {
    switch(activeTab) {
      case "t20":
        return t20Matches;
      case "odi":
        return odiMatches;
      case "test":
        return testMatches;
      default:
        return allMatches;
    }
  };

  const groupedMatches = groupMatchesByDate(getCurrentMatches());

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Match Schedules</h1>
        <p className="text-muted-foreground">
          Upcoming cricket matches from around the world.
        </p>
      </div>

      <Tabs 
        defaultValue="all" 
        className="space-y-4"
        value={activeTab}
        onValueChange={setActiveTab}
      >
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
            <div className="overflow-auto max-h-[calc(100vh-200px)] pr-2 no-scrollbar">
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
                          <Link to={`/user/matches/${match.matchId}`} key={match.matchId}>
                            <Card className="match-card overflow-hidden hover:shadow-md transition-all">
                              <CardHeader className="py-3 px-4">
                                <div className="flex justify-between items-center">
                                  <p className="text-sm font-medium">{match.seriesName}</p>
                                  <span className="text-xs bg-muted px-2 py-0.5 rounded-full">
                                    {match.matchFormat}
                                  </span>
                                </div>
                                <CardTitle className="text-base">{match.matchTitle}</CardTitle>
                              </CardHeader>
                              <CardContent className="py-3 px-4">
                                <div className="flex flex-col sm:flex-row gap-3 sm:items-center justify-between">
                                  <div className="flex items-center gap-2">
                                    <MapPin className="h-3.5 w-3.5 text-muted-foreground" />
                                    <span className="text-sm">{match.matchVenue || match.venue}</span>
                                  </div>
                                  <div className="flex items-center gap-2 text-sm">
                                    <Clock className="h-3.5 w-3.5 text-muted-foreground" />
                                    <span>
                                      {match.matchTime || "TBA"}
                                    </span>
                                  </div>
                                </div>
                              </CardContent>
                            </Card>
                          </Link>
                        ))}
                      </div>
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          ) : (
            <Card>
              <CardContent className="p-6 text-center">
                <p className="text-muted-foreground py-8">No scheduled matches found.</p>
              </CardContent>
            </Card>
          )}
        </TabsContent>
        
        {/* Share the same UI for all tabs */}
        <TabsContent value="t20" className="space-y-4">
          {loading ? (
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-center py-8">
                  <CalendarDays className="w-6 h-6 mr-2 animate-pulse" />
                  <p>Loading T20 matches...</p>
                </div>
              </CardContent>
            </Card>
          ) : groupedMatches.length > 0 ? (
            <div className="overflow-auto max-h-[calc(100vh-200px)] pr-2 no-scrollbar">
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
                          <Link to={`/user/matches/${match.matchId}`} key={match.matchId}>
                            <Card className="match-card overflow-hidden hover:shadow-md transition-all">
                              <CardHeader className="py-3 px-4">
                                <div className="flex justify-between items-center">
                                  <p className="text-sm font-medium">{match.seriesName}</p>
                                  <span className="text-xs bg-muted px-2 py-0.5 rounded-full">
                                    {match.matchFormat}
                                  </span>
                                </div>
                                <CardTitle className="text-base">{match.matchTitle}</CardTitle>
                              </CardHeader>
                              <CardContent className="py-3 px-4">
                                <div className="flex flex-col sm:flex-row gap-3 sm:items-center justify-between">
                                  <div className="flex items-center gap-2">
                                    <MapPin className="h-3.5 w-3.5 text-muted-foreground" />
                                    <span className="text-sm">{match.matchVenue || match.venue}</span>
                                  </div>
                                  <div className="flex items-center gap-2 text-sm">
                                    <Clock className="h-3.5 w-3.5 text-muted-foreground" />
                                    <span>
                                      {match.matchTime || "TBA"}
                                    </span>
                                  </div>
                                </div>
                              </CardContent>
                            </Card>
                          </Link>
                        ))}
                      </div>
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          ) : (
            <Card>
              <CardContent className="p-6 text-center">
                <p className="text-muted-foreground py-8">No T20 matches found.</p>
              </CardContent>
            </Card>
          )}
        </TabsContent>

        <TabsContent value="odi" className="space-y-4">
          {loading ? (
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-center py-8">
                  <CalendarDays className="w-6 h-6 mr-2 animate-pulse" />
                  <p>Loading ODI matches...</p>
                </div>
              </CardContent>
            </Card>
          ) : groupedMatches.length > 0 ? (
            <div className="overflow-auto max-h-[calc(100vh-200px)] pr-2 no-scrollbar">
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
                          <Link to={`/user/matches/${match.matchId}`} key={match.matchId}>
                            <Card className="match-card overflow-hidden hover:shadow-md transition-all">
                              <CardHeader className="py-3 px-4">
                                <div className="flex justify-between items-center">
                                  <p className="text-sm font-medium">{match.seriesName}</p>
                                  <span className="text-xs bg-muted px-2 py-0.5 rounded-full">
                                    {match.matchFormat}
                                  </span>
                                </div>
                                <CardTitle className="text-base">{match.matchTitle}</CardTitle>
                              </CardHeader>
                              <CardContent className="py-3 px-4">
                                <div className="flex flex-col sm:flex-row gap-3 sm:items-center justify-between">
                                  <div className="flex items-center gap-2">
                                    <MapPin className="h-3.5 w-3.5 text-muted-foreground" />
                                    <span className="text-sm">{match.matchVenue || match.venue}</span>
                                  </div>
                                  <div className="flex items-center gap-2 text-sm">
                                    <Clock className="h-3.5 w-3.5 text-muted-foreground" />
                                    <span>
                                      {match.matchTime || "TBA"}
                                    </span>
                                  </div>
                                </div>
                              </CardContent>
                            </Card>
                          </Link>
                        ))}
                      </div>
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          ) : (
            <Card>
              <CardContent className="p-6 text-center">
                <p className="text-muted-foreground py-8">No ODI matches found.</p>
              </CardContent>
            </Card>
          )}
        </TabsContent>

        <TabsContent value="test" className="space-y-4">
          {loading ? (
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-center py-8">
                  <CalendarDays className="w-6 h-6 mr-2 animate-pulse" />
                  <p>Loading Test matches...</p>
                </div>
              </CardContent>
            </Card>
          ) : groupedMatches.length > 0 ? (
            <div className="overflow-auto max-h-[calc(100vh-200px)] pr-2 no-scrollbar">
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
                          <Link to={`/user/matches/${match.matchId}`} key={match.matchId}>
                            <Card className="match-card overflow-hidden hover:shadow-md transition-all">
                              <CardHeader className="py-3 px-4">
                                <div className="flex justify-between items-center">
                                  <p className="text-sm font-medium">{match.seriesName}</p>
                                  <span className="text-xs bg-muted px-2 py-0.5 rounded-full">
                                    {match.matchFormat}
                                  </span>
                                </div>
                                <CardTitle className="text-base">{match.matchTitle}</CardTitle>
                              </CardHeader>
                              <CardContent className="py-3 px-4">
                                <div className="flex flex-col sm:flex-row gap-3 sm:items-center justify-between">
                                  <div className="flex items-center gap-2">
                                    <MapPin className="h-3.5 w-3.5 text-muted-foreground" />
                                    <span className="text-sm">{match.matchVenue || match.venue}</span>
                                  </div>
                                  <div className="flex items-center gap-2 text-sm">
                                    <Clock className="h-3.5 w-3.5 text-muted-foreground" />
                                    <span>
                                      {match.matchTime || "TBA"}
                                    </span>
                                  </div>
                                </div>
                              </CardContent>
                            </Card>
                          </Link>
                        ))}
                      </div>
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          ) : (
            <Card>
              <CardContent className="p-6 text-center">
                <p className="text-muted-foreground py-8">No Test matches found.</p>
              </CardContent>
            </Card>
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
}
