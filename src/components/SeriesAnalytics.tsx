
import { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { 
  BarChart, 
  Bar, 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  Legend, 
  ResponsiveContainer, 
  PieChart, 
  Pie, 
  Cell 
} from "recharts";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { 
  BarChart3, 
  TrendingUp, 
  PieChart as PieChartIcon, 
  Award, 
  Users, 
  Clock,
  Trophy
} from "lucide-react";
import { Series, ScheduledMatch } from "@/lib/api";
import TeamLogo from "./TeamLogo";

interface AnalyticsProps {
  seriesId?: string;
  series: Series;
  matches: ScheduledMatch[];
}

// Generate mock data for visualizations
const generateMockTeamPerformance = () => {
  const teams = ["India", "Australia", "England", "New Zealand", "South Africa", "West Indies"];
  return teams.map(team => ({
    name: team,
    wins: Math.floor(Math.random() * 10),
    losses: Math.floor(Math.random() * 8),
    draws: Math.floor(Math.random() * 3),
  }));
};

const generateMockPlayerPerformance = () => {
  const players = [
    "Virat Kohli", "Joe Root", "Kane Williamson", 
    "Steve Smith", "Babar Azam", "Rohit Sharma",
    "David Warner", "Ben Stokes"
  ];
  return players.map(player => ({
    name: player,
    runs: Math.floor(Math.random() * 500) + 100,
    wickets: Math.floor(Math.random() * 15),
    averageScore: Math.floor(Math.random() * 50) + 20,
  }));
};

const generateMockMatchResults = () => {
  return [
    { name: "Wins", value: Math.floor(Math.random() * 15) + 5 },
    { name: "Losses", value: Math.floor(Math.random() * 10) + 2 },
    { name: "Draws", value: Math.floor(Math.random() * 5) }
  ];
};

const generateMockSeriesTimeline = () => {
  const data = [];
  for (let i = 1; i <= 10; i++) {
    data.push({
      match: `Match ${i}`,
      teamAScore: Math.floor(Math.random() * 300) + 150,
      teamBScore: Math.floor(Math.random() * 300) + 150,
    });
  }
  return data;
};

// Colors for charts
const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884d8', '#82ca9d'];

export function SeriesAnalytics({ seriesId, series, matches }: AnalyticsProps) {
  const [teamPerformance, setTeamPerformance] = useState(generateMockTeamPerformance());
  const [playerPerformance, setPlayerPerformance] = useState(generateMockPlayerPerformance());
  const [matchResults, setMatchResults] = useState(generateMockMatchResults());
  const [seriesTimeline, setSeriesTimeline] = useState(generateMockSeriesTimeline());
  
  useEffect(() => {
    // This would fetch real data in a production environment
    // For now, we'll use the mock data
    const refreshData = () => {
      setTeamPerformance(generateMockTeamPerformance());
      setPlayerPerformance(generateMockPlayerPerformance());
      setMatchResults(generateMockMatchResults());
      setSeriesTimeline(generateMockSeriesTimeline());
    };
    
    refreshData();
    
    // In a real app, we would fetch data whenever seriesId changes
  }, [seriesId]);

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold flex items-center gap-2">
          <BarChart3 className="h-5 w-5 text-cricket-blue" />
          Series Analytics
        </h2>
        <Badge variant="outline" className="bg-cricket-blue/10">
          {series.status || "Analysis"}
        </Badge>
      </div>
      
      <Card className="bg-gradient-to-br from-cricket-blue/5 to-cricket-green/5">
        <CardHeader className="pb-0">
          <div className="flex items-center gap-3">
            <Trophy className="h-6 w-6 text-cricket-accent" />
            <CardTitle>{series.seriesName || series.name}</CardTitle>
          </div>
        </CardHeader>
        <CardContent className="p-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            <div className="bg-background rounded-lg p-4 shadow-sm border flex items-center gap-4">
              <div className="bg-cricket-blue/10 p-3 rounded-full">
                <Trophy className="h-6 w-6 text-cricket-blue" />
              </div>
              <div>
                <h3 className="text-sm text-muted-foreground">Total Matches</h3>
                <p className="text-2xl font-bold">{matches.length || "10"}</p>
              </div>
            </div>
            
            <div className="bg-background rounded-lg p-4 shadow-sm border flex items-center gap-4">
              <div className="bg-cricket-green/10 p-3 rounded-full">
                <Users className="h-6 w-6 text-cricket-green" />
              </div>
              <div>
                <h3 className="text-sm text-muted-foreground">Teams</h3>
                <p className="text-2xl font-bold">8</p>
              </div>
            </div>
            
            <div className="bg-background rounded-lg p-4 shadow-sm border flex items-center gap-4">
              <div className="bg-cricket-accent/10 p-3 rounded-full">
                <Clock className="h-6 w-6 text-cricket-accent" />
              </div>
              <div>
                <h3 className="text-sm text-muted-foreground">Duration</h3>
                <p className="text-2xl font-bold">45 Days</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
      
      <Tabs defaultValue="teams" className="space-y-4">
        <TabsList className="grid grid-cols-4 mb-2">
          <TabsTrigger value="teams">
            <Users className="h-4 w-4 mr-2" />
            Teams
          </TabsTrigger>
          <TabsTrigger value="players">
            <Award className="h-4 w-4 mr-2" />
            Players
          </TabsTrigger>
          <TabsTrigger value="results">
            <PieChartIcon className="h-4 w-4 mr-2" />
            Results
          </TabsTrigger>
          <TabsTrigger value="timeline">
            <TrendingUp className="h-4 w-4 mr-2" />
            Timeline
          </TabsTrigger>
        </TabsList>
        
        <TabsContent value="teams" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Team Performance</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-[400px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart
                    data={teamPerformance}
                    margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
                  >
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Bar dataKey="wins" name="Wins" fill="#00C49F" />
                    <Bar dataKey="losses" name="Losses" fill="#FF8042" />
                    <Bar dataKey="draws" name="Draws" fill="#8884d8" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
              
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 mt-8">
                {teamPerformance.map((team, index) => (
                  <div key={index} className="flex flex-col items-center p-4 border rounded-lg">
                    <div className="mb-2">
                      <TeamLogo teamName={team.name} size="md" className="mx-auto" />
                    </div>
                    <h3 className="font-medium text-center">{team.name}</h3>
                    <div className="flex gap-2 mt-2 text-sm">
                      <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">
                        W: {team.wins}
                      </Badge>
                      <Badge variant="outline" className="bg-red-50 text-red-700 border-red-200">
                        L: {team.losses}
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
        
        <TabsContent value="players" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Top Player Performance</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-[400px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart
                    data={playerPerformance}
                    margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
                  >
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Bar dataKey="runs" name="Runs" fill="#0088FE" />
                    <Bar dataKey="wickets" name="Wickets" stackId="a" fill="#00C49F" />
                    <Bar dataKey="averageScore" name="Average" stackId="a" fill="#FFBB28" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
              
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8">
                {playerPerformance.slice(0, 4).map((player, index) => (
                  <div key={index} className="border rounded-lg p-4">
                    <h3 className="font-medium mb-2">{player.name}</h3>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Runs:</span>
                        <span className="font-medium">{player.runs}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Wickets:</span>
                        <span className="font-medium">{player.wickets}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Average:</span>
                        <span className="font-medium">{player.averageScore}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
        
        <TabsContent value="results" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Match Results Distribution</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col md:flex-row items-center justify-center gap-6">
              <div className="h-[300px] w-full md:w-1/2">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={matchResults}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                      outerRadius={100}
                      fill="#8884d8"
                      dataKey="value"
                    >
                      {matchResults.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip />
                    <Legend />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              
              <div className="w-full md:w-1/2 space-y-4">
                {matchResults.map((result, index) => (
                  <div key={index} className="flex items-center">
                    <div 
                      className="w-4 h-4 rounded-full mr-3" 
                      style={{ backgroundColor: COLORS[index % COLORS.length] }}
                    ></div>
                    <div className="flex-1">
                      <div className="flex justify-between mb-1">
                        <span className="font-medium">{result.name}</span>
                        <span>{result.value} matches</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2.5 dark:bg-gray-700">
                        <div 
                          className="h-2.5 rounded-full" 
                          style={{ 
                            width: `${(result.value / matchResults.reduce((acc, curr) => acc + curr.value, 0) * 100).toFixed(0)}%`,
                            backgroundColor: COLORS[index % COLORS.length]
                          }}
                        ></div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
        
        <TabsContent value="timeline" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Series Timeline</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-[400px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart
                    data={seriesTimeline}
                    margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
                  >
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="match" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Line 
                      type="monotone" 
                      dataKey="teamAScore" 
                      name="Team A Score" 
                      stroke="#8884d8" 
                      activeDot={{ r: 8 }}
                      strokeWidth={2}
                    />
                    <Line 
                      type="monotone" 
                      dataKey="teamBScore" 
                      name="Team B Score" 
                      stroke="#82ca9d"
                      strokeWidth={2}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
              
              <div className="mt-8">
                <h3 className="font-medium mb-4">Match Progression</h3>
                <div className="relative">
                  <div className="absolute left-4 h-full w-0.5 bg-gray-200"></div>
                  <div className="space-y-6 relative">
                    {seriesTimeline.slice(0, 5).map((match, index) => (
                      <div key={index} className="flex items-start ml-4 animate-fade-in" style={{ animationDelay: `${index * 0.1}s` }}>
                        <div className="flex items-center justify-center w-8 h-8 bg-cricket-blue rounded-full -ml-12 mr-4">
                          {index + 1}
                        </div>
                        <div className="flex-1 bg-background border rounded-lg p-4">
                          <h4 className="font-medium">{match.match}</h4>
                          <div className="flex justify-between gap-4 mt-2 text-sm">
                            <div>
                              <span className="text-muted-foreground block">Team A</span>
                              <span className="font-medium">{match.teamAScore} runs</span>
                            </div>
                            <div>
                              <span className="text-muted-foreground block">Team B</span>
                              <span className="font-medium">{match.teamBScore} runs</span>
                            </div>
                            <div>
                              <span className="text-muted-foreground block">Result</span>
                              <Badge variant={match.teamAScore > match.teamBScore ? "default" : "secondary"}>
                                {match.teamAScore > match.teamBScore ? "Team A won" : "Team B won"}
                              </Badge>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
