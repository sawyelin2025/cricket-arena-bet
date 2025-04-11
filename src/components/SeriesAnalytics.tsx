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
  Cell,
  Area,
  AreaChart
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
  Trophy,
  Cricket,
  Flag,
  ArrowDown,
  Star,
  Calendar,
  CircleDot
} from "lucide-react";
import { Series, ScheduledMatch } from "@/lib/api";
import TeamLogo from "./TeamLogo";
import { Progress } from "@/components/ui/progress";
import { Table, TableHeader, TableRow, TableHead, TableBody, TableCell } from "@/components/ui/table";

interface AnalyticsProps {
  seriesId?: string;
  series: Series;
  matches: ScheduledMatch[];
}

// Generate mock data for visualizations (in a real app, this would come from API)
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
  let teamATotal = 0;
  let teamBTotal = 0;
  
  for (let i = 1; i <= 10; i++) {
    const teamAScore = Math.floor(Math.random() * 300) + 150;
    const teamBScore = Math.floor(Math.random() * 300) + 150;
    
    teamATotal += teamAScore > teamBScore ? 1 : 0;
    teamBTotal += teamBScore > teamAScore ? 1 : 0;
    
    data.push({
      match: `Match ${i}`,
      teamAScore,
      teamBScore,
      teamAWins: teamATotal,
      teamBWins: teamBTotal,
      teamAName: "Team A",
      teamBName: "Team B",
      date: new Date(2024, 3, i + 10).toLocaleDateString(),
      venue: ["Mumbai", "Chennai", "Kolkata", "Delhi", "Bangalore"][Math.floor(Math.random() * 5)]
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
  const [selectedMatchIndex, setSelectedMatchIndex] = useState(0);
  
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

  // Find top performing team
  const topTeam = teamPerformance.reduce((prev, current) => 
    (prev.wins > current.wins) ? prev : current
  );

  // Find top performing player
  const topPlayer = playerPerformance.reduce((prev, current) => 
    (prev.runs > current.runs) ? prev : current
  );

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
                <Cricket className="h-6 w-6 text-cricket-blue" />
              </div>
              <div>
                <h3 className="text-sm text-muted-foreground">Total Matches</h3>
                <p className="text-2xl font-bold">{matches.length || seriesTimeline.length}</p>
              </div>
            </div>
            
            <div className="bg-background rounded-lg p-4 shadow-sm border flex items-center gap-4">
              <div className="bg-cricket-green/10 p-3 rounded-full">
                <Users className="h-6 w-6 text-cricket-green" />
              </div>
              <div>
                <h3 className="text-sm text-muted-foreground">Top Team</h3>
                <p className="text-xl font-bold">{topTeam.name}</p>
              </div>
            </div>
            
            <div className="bg-background rounded-lg p-4 shadow-sm border flex items-center gap-4">
              <div className="bg-cricket-accent/10 p-3 rounded-full">
                <Star className="h-6 w-6 text-cricket-accent" />
              </div>
              <div>
                <h3 className="text-sm text-muted-foreground">Top Player</h3>
                <p className="text-xl font-bold">{topPlayer.name}</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
      
      <Tabs defaultValue="journey" className="space-y-4">
        <TabsList className="grid grid-cols-5 mb-2">
          <TabsTrigger value="journey">
            <TrendingUp className="h-4 w-4 mr-2" />
            Journey
          </TabsTrigger>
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
            <Calendar className="h-4 w-4 mr-2" />
            Timeline
          </TabsTrigger>
        </TabsList>
        
        <TabsContent value="journey" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Series Journey</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-[300px] w-full mb-8">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart
                    data={seriesTimeline}
                    margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
                  >
                    <CartesianGrid strokeDasharray="3 3" opacity={0.2} />
                    <XAxis dataKey="match" />
                    <YAxis />
                    <Tooltip 
                      content={({ active, payload, label }) => {
                        if (active && payload && payload.length) {
                          const data = payload[0].payload;
                          return (
                            <div className="bg-background border shadow-md p-3 rounded-md">
                              <p className="font-semibold">{label}</p>
                              <p>Date: {data.date}</p>
                              <p>Venue: {data.venue}</p>
                              <div className="flex items-center gap-2 mt-1">
                                <span className="text-sm font-medium">{data.teamAName}:</span>
                                <span>{data.teamAScore}</span>
                              </div>
                              <div className="flex items-center gap-2">
                                <span className="text-sm font-medium">{data.teamBName}:</span>
                                <span>{data.teamBScore}</span>
                              </div>
                              <div className="text-xs text-cricket-green mt-2">
                                {data.teamAScore > data.teamBScore ? 
                                  `${data.teamAName} won` : 
                                  `${data.teamBName} won`}
                              </div>
                            </div>
                          );
                        }
                        return null;
                      }}
                    />
                    <Legend />
                    <Area 
                      type="monotone" 
                      dataKey="teamAWins" 
                      name="Team A Wins" 
                      stackId="1"
                      stroke="#8884d8" 
                      fill="#8884d8" 
                    />
                    <Area 
                      type="monotone" 
                      dataKey="teamBWins" 
                      name="Team B Wins" 
                      stackId="1"
                      stroke="#82ca9d" 
                      fill="#82ca9d" 
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
              
              <div className="space-y-8 relative">
                <div className="absolute left-4 h-full w-0.5 bg-gray-200"></div>
                
                {seriesTimeline.map((match, index) => (
                  <div 
                    key={index} 
                    className={`flex ml-4 animate-fade-in relative ${index === selectedMatchIndex ? 'z-10' : ''}`} 
                    style={{ animationDelay: `${index * 0.1}s` }}
                    onClick={() => setSelectedMatchIndex(index)}
                  >
                    <div 
                      className={`flex items-center justify-center w-8 h-8 rounded-full -ml-12 mr-4 border-2 
                        ${index === selectedMatchIndex 
                          ? 'bg-cricket-blue border-white text-white shadow-lg' 
                          : 'bg-background border-gray-200 text-muted-foreground'}`
                      }
                    >
                      {index + 1}
                    </div>
                    
                    <Card 
                      className={`flex-1 transition-all overflow-hidden
                        ${index === selectedMatchIndex 
                          ? 'border-cricket-blue shadow-md' 
                          : 'border-gray-200 hover:border-cricket-blue/50'}`
                      }
                    >
                      <CardHeader className="p-3 bg-gradient-to-r from-gray-50 to-transparent border-b">
                        <div className="flex justify-between items-center">
                          <div className="flex items-center gap-2">
                            <CircleDot className="h-4 w-4 text-cricket-blue" />
                            <h3 className="font-medium">{match.match}</h3>
                          </div>
                          <Badge variant="outline" className="text-xs">
                            {match.date}
                          </Badge>
                        </div>
                      </CardHeader>
                      
                      <CardContent className="p-3">
                        <div className="flex flex-col space-y-4">
                          <div className="grid grid-cols-3 gap-3 items-center">
                            <div className="flex flex-col items-center">
                              <TeamLogo teamName={match.teamAName} size="md" />
                              <span className="text-sm font-medium mt-1">{match.teamAName}</span>
                            </div>
                            
                            <div className="text-center">
                              <div className="text-2xl font-bold">
                                {match.teamAScore} - {match.teamBScore}
                              </div>
                              <Badge 
                                variant={match.teamAScore > match.teamBScore ? "default" : "secondary"}
                                className="mt-1"
                              >
                                {match.teamAScore > match.teamBScore ? 
                                  `${match.teamAName} won` : 
                                  `${match.teamBName} won`}
                              </Badge>
                            </div>
                            
                            <div className="flex flex-col items-center">
                              <TeamLogo teamName={match.teamBName} size="md" />
                              <span className="text-sm font-medium mt-1">{match.teamBName}</span>
                            </div>
                          </div>
                          
                          <div className="flex items-center text-sm text-muted-foreground">
                            <MapPin className="h-3.5 w-3.5 mr-1.5" />
                            <span>{match.venue}</span>
                          </div>
                          
                          <div className="flex justify-between items-center text-xs border-t pt-2">
                            <div className="flex items-center gap-1.5">
                              <Trophy className="h-3.5 w-3.5 text-cricket-green" />
                              <span>Series standing: {match.teamAWins} - {match.teamBWins}</span>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
        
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
                  <div key={index} className="flex flex-col p-4 border rounded-lg">
                    <div className="mb-2 flex items-center gap-3">
                      <TeamLogo teamName={team.name} size="md" />
                      <h3 className="font-medium">{team.name}</h3>
                    </div>
                    <div className="space-y-2 mt-2">
                      <div>
                        <div className="flex justify-between text-sm mb-1">
                          <span className="text-muted-foreground">Wins</span>
                          <span className="font-medium text-green-600">{team.wins}</span>
                        </div>
                        <Progress value={team.wins * 10} className="h-1.5 bg-green-100" />
                      </div>
                      <div>
                        <div className="flex justify-between text-sm mb-1">
                          <span className="text-muted-foreground">Losses</span>
                          <span className="font-medium text-red-600">{team.losses}</span>
                        </div>
                        <Progress value={team.losses * 10} className="h-1.5 bg-red-100" />
                      </div>
                      <div>
                        <div className="flex justify-between text-sm mb-1">
                          <span className="text-muted-foreground">Draws</span>
                          <span className="font-medium text-blue-600">{team.draws}</span>
                        </div>
                        <Progress value={team.draws * 10} className="h-1.5 bg-blue-100" />
                      </div>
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
              <div className="h-[400px] w-full mb-6">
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
              
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Player</TableHead>
                    <TableHead>Runs</TableHead>
                    <TableHead>Wickets</TableHead>
                    <TableHead>Average</TableHead>
                    <TableHead>Rating</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {playerPerformance.map((player, index) => (
                    <TableRow key={index}>
                      <TableCell className="font-medium">{player.name}</TableCell>
                      <TableCell>{player.runs}</TableCell>
                      <TableCell>{player.wickets}</TableCell>
                      <TableCell>{player.averageScore}</TableCell>
                      <TableCell>
                        <div className="flex items-center">
                          {Array(Math.min(5, Math.ceil(player.averageScore / 10)))
                            .fill(null)
                            .map((_, i) => (
                              <Star key={i} className="h-3.5 w-3.5 text-yellow-400 fill-yellow-400" />
                            ))}
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-8">
                <Card>
                  <CardHeader className="p-4">
                    <CardTitle className="text-base">Top Run Scorer</CardTitle>
                  </CardHeader>
                  <CardContent className="p-4 pt-0">
                    <div className="flex items-center gap-3">
                      <div className="bg-blue-100 text-blue-700 p-2 rounded-full">
                        <Flag className="h-8 w-8" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-lg">{topPlayer.name}</h3>
                        <div className="flex items-center gap-3 text-sm">
                          <div>
                            <span className="text-muted-foreground">Runs:</span> {topPlayer.runs}
                          </div>
                          <div>
                            <span className="text-muted-foreground">Avg:</span> {topPlayer.averageScore}
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
                
                <Card>
                  <CardHeader className="p-4">
                    <CardTitle className="text-base">Top Wicket Taker</CardTitle>
                  </CardHeader>
                  <CardContent className="p-4 pt-0">
                    <div className="flex items-center gap-3">
                      <div className="bg-green-100 text-green-700 p-2 rounded-full">
                        <Trophy className="h-8 w-8" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-lg">
                          {playerPerformance.reduce((prev, current) => 
                            (prev.wickets > current.wickets) ? prev : current
                          ).name}
                        </h3>
                        <div className="flex items-center gap-3 text-sm">
                          <div>
                            <span className="text-muted-foreground">Wickets:</span> {
                              playerPerformance.reduce((prev, current) => 
                                (prev.wickets > current.wickets) ? prev : current
                              ).wickets
                            }
                          </div>
                          <div>
                            <span className="text-muted-foreground">Economy:</span> {
                              (Math.random() * 4 + 3).toFixed(2)
                            }
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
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
                
                <Card className="mt-6 bg-gray-50">
                  <CardContent className="p-4">
                    <h3 className="font-semibold mb-2 flex items-center gap-2">
                      <Award className="h-4 w-4 text-cricket-accent" />
                      Series Winner Prediction
                    </h3>
                    <div className="flex items-center">
                      <div className="bg-cricket-blue/10 p-2 rounded-full mr-3">
                        <Trophy className="h-5 w-5 text-cricket-blue" />
                      </div>
                      <div>
                        <p className="font-medium">{topTeam.name}</p>
                        <p className="text-sm text-muted-foreground">
                          {matchResults[0].value} wins in {matchResults.reduce((acc, curr) => acc + curr.value, 0)} matches
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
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
                <h3 className="font-medium mb-4">Match Schedule</h3>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>#</TableHead>
                      <TableHead>Date</TableHead>
                      <TableHead>Match</TableHead>
                      <TableHead>Venue</TableHead>
                      <TableHead>Result</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {seriesTimeline.map((match, index) => (
                      <TableRow key={index} className="animate-fade-in" style={{ animationDelay: `${index * 0.05}s` }}>
                        <TableCell>{index + 1}</TableCell>
                        <TableCell>{match.date}</TableCell>
                        <TableCell className="font-medium">{match.teamAName} vs {match.teamBName}</TableCell>
                        <TableCell>{match.venue}</TableCell>
                        <TableCell>
                          <Badge variant={match.teamAScore > match.teamBScore ? "default" : "secondary"}>
                            {match.teamAScore > match.teamBScore ? 
                              `${match.teamAName} won` : 
                              `${match.teamBName} won`}
                          </Badge>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
