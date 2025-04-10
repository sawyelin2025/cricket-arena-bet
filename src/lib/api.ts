
// API endpoints for cricket data
const API_BASE_URL = "https://cricket-api-free-data.p.rapidapi.com";
const API_KEY = "90186d495dmshd4040e716f14ce0p112320jsn92bece3e9acd";

// API response types
export interface Team {
  id?: string;
  name: string;
  logo?: string;
  score?: string;
  status?: string;
  image?: string;
  title?: string;
}

export interface LiveMatchTeam {
  name: string;
  score: string;
  status: string;
}

export interface LiveMatchInfo {
  seriesId: string;
  matchId: string;
  matchTitle: string;
  matchFormat: string;
  matchVenue: string;
  matchDate: string;
  matchTime: string;
  teamOne: LiveMatchTeam;
  teamTwo: LiveMatchTeam;
  matchStatus: string;
  currentStatus: string;
}

export interface LiveMatchResponse {
  seriesName: string;
  matchList: LiveMatchInfo[];
}

export interface LiveMatch {
  match_id: string;
  series_name: string;
  match_title: string;
  venue: string;
  date: string;
  team1: Team;
  team2: Team;
  status: string;
  summary: string;
}

export interface ScheduledMatchInfo {
  seriesId: string;
  matchId: string;
  matchTitle: string;
  matchFormat: string;
  matchVenue: string;
  matchDate: string;
  matchTime: string;
  currentStatus: string;
}

export interface ScheduleResponse {
  date: string;
  matchList: {
    seriesName: string;
    seriesId: string;
    seriesList: ScheduledMatchInfo[];
  }[];
}

export interface ScheduledMatch {
  match_id: string;
  series_name: string;
  match_title: string;
  venue: string;
  match_format: string;
  date: string;
  status: string;
}

export interface SeriesInfo {
  seriesId: string;
  seriesName: string;
  seriesDate?: string;
}

export interface SeriesResponse {
  date: string;
  seriesList: SeriesInfo[];
}

export interface Series {
  series_id: string;
  name: string;
  start_date?: string;
  end_date?: string;
  status: "Upcoming" | "Ongoing" | "Completed";
}

export interface PlayerInfo {
  id: string;
  slug: string;
  title: string;
  image: string;
  Role: string;
}

export interface Player {
  player_id: string;
  name: string;
  role: string;
  image: string;
}

// API helper functions
const fetchWithHeaders = async (endpoint: string) => {
  try {
    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
      headers: {
        "Content-Type": "application/json",
        "X-RapidAPI-Key": API_KEY,
        "X-RapidAPI-Host": "cricket-api-free-data.p.rapidapi.com"
      },
    });

    if (!response.ok) {
      throw new Error(`API error: ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    console.error("API fetch error:", error);
    return { status: "error", response: [] };
  }
};

// Helper function to transform live match data
const transformLiveMatch = (match: LiveMatchInfo, seriesName: string): LiveMatch => {
  return {
    match_id: match.matchId,
    series_name: seriesName,
    match_title: match.matchTitle,
    venue: match.matchVenue,
    date: `${match.matchDate} ${match.matchTime}`,
    team1: {
      id: 0,
      name: match.teamOne.name,
      score: match.teamOne.score,
      status: match.teamOne.status
    },
    team2: {
      id: 0,
      name: match.teamTwo.name,
      score: match.teamTwo.score,
      status: match.teamTwo.status
    },
    status: match.currentStatus,
    summary: match.matchStatus
  };
};

// Helper function to transform scheduled match data
const transformScheduledMatch = (match: ScheduledMatchInfo, seriesName: string): ScheduledMatch => {
  return {
    match_id: match.matchId,
    series_name: seriesName,
    match_title: match.matchTitle,
    venue: match.matchVenue,
    match_format: match.matchFormat,
    date: `${match.matchDate} ${match.matchTime}`,
    status: match.currentStatus
  };
};

// API functions with real API calls and fallback to mock data
export const cricketAPI = {
  getLiveScores: async (): Promise<LiveMatch[]> => {
    try {
      const data = await fetchWithHeaders("/cricket-livescores");
      if (data.status === "success" && data.response) {
        const transformedMatches: LiveMatch[] = [];
        
        // Process each series and its matches
        data.response.forEach((series: LiveMatchResponse) => {
          series.matchList.forEach((match) => {
            transformedMatches.push(transformLiveMatch(match, series.seriesName));
          });
        });
        
        return transformedMatches.length > 0 ? transformedMatches : mockLiveMatches;
      }
      return mockLiveMatches;
    } catch (error) {
      console.error("Error fetching live scores:", error);
      return mockLiveMatches;
    }
  },
  
  getSchedule: async (): Promise<ScheduledMatch[]> => {
    try {
      const data = await fetchWithHeaders("/cricket-schedule");
      if (data.status === "success" && data.response && data.response.schedules) {
        const transformedMatches: ScheduledMatch[] = [];
        
        // Process each day's schedule
        data.response.schedules.forEach((day: ScheduleResponse) => {
          day.matchList.forEach((seriesMatches) => {
            seriesMatches.seriesList.forEach((match) => {
              transformedMatches.push(transformScheduledMatch(match, seriesMatches.seriesName));
            });
          });
        });
        
        return transformedMatches.length > 0 ? transformedMatches : mockSchedule;
      }
      return mockSchedule;
    } catch (error) {
      console.error("Error fetching schedule:", error);
      return mockSchedule;
    }
  },
  
  getUpcomingMatches: async (): Promise<ScheduledMatch[]> => {
    try {
      const data = await fetchWithHeaders("/cricket-matches-upcoming");
      if (data.status === "success" && data.response) {
        const transformedMatches: ScheduledMatch[] = [];
        
        // Process each series and its matches
        data.response.forEach((series: { seriesName: string, matchList: ScheduledMatchInfo[] }) => {
          series.matchList.forEach((match) => {
            transformedMatches.push(transformScheduledMatch(match, series.seriesName));
          });
        });
        
        return transformedMatches.length > 0 ? transformedMatches : mockSchedule;
      }
      return mockSchedule;
    } catch (error) {
      console.error("Error fetching upcoming matches:", error);
      return mockSchedule;
    }
  },
  
  getSeries: async (): Promise<Series[]> => {
    try {
      const data = await fetchWithHeaders("/cricket-series");
      if (data.status === "success" && data.response) {
        const transformedSeries: Series[] = [];
        
        // Process each month's series
        data.response.forEach((month: SeriesResponse) => {
          month.seriesList.forEach((series) => {
            // Parse date range if available
            let startDate: string | undefined;
            let endDate: string | undefined;
            let status: "Upcoming" | "Ongoing" | "Completed" = "Upcoming";
            
            if (series.seriesDate) {
              const dateRange = series.seriesDate.split(" - ");
              if (dateRange.length > 1) {
                startDate = dateRange[0];
                endDate = dateRange[1];
                
                // Determine status based on date
                const now = new Date();
                const start = new Date(startDate);
                const end = new Date(endDate);
                
                if (now < start) {
                  status = "Upcoming";
                } else if (now > end) {
                  status = "Completed";
                } else {
                  status = "Ongoing";
                }
              }
            }
            
            transformedSeries.push({
              series_id: series.seriesId,
              name: series.seriesName,
              start_date: startDate,
              end_date: endDate,
              status
            });
          });
        });
        
        return transformedSeries.length > 0 ? transformedSeries : mockSeries;
      }
      return mockSeries;
    } catch (error) {
      console.error("Error fetching series:", error);
      return mockSeries;
    }
  },
  
  getTeams: async (): Promise<Team[]> => {
    try {
      const data = await fetchWithHeaders("/cricket-teams");
      if (data.status === "success" && data.response) {
        // Map API team response to our Team interface
        return data.response.map((team: { id: string; title: string; image: string }) => ({
          id: team.id,
          name: team.title,
          logo: team.image
        }));
      }
      return mockTeams;
    } catch (error) {
      console.error("Error fetching teams:", error);
      return mockTeams;
    }
  },
  
  getPlayers: async (teamId: number): Promise<Player[]> => {
    try {
      const data = await fetchWithHeaders(`/cricket-players?teamid=${teamId}`);
      if (data.status === "success" && data.response) {
        // Map API player response to our Player interface
        return data.response.map((player: PlayerInfo) => ({
          player_id: player.id,
          name: player.title,
          role: player.Role,
          image: player.image
        }));
      }
      return mockPlayers;
    } catch (error) {
      console.error("Error fetching players:", error);
      return mockPlayers;
    }
  },
  
  getTeamLogo: async (teamId: number): Promise<string> => {
    try {
      const data = await fetchWithHeaders(`/cricket-teamlogo?teamid=${teamId}`);
      if (data.status === "success" && data.response && data.response.teamlogo) {
        return data.response.teamlogo;
      }
      return "https://example.com/team-logo.png";
    } catch (error) {
      console.error("Error fetching team logo:", error);
      return "https://example.com/team-logo.png";
    }
  }
};

// Mock data for development fallback
const mockLiveMatches: LiveMatch[] = [
  {
    match_id: "115104",
    series_name: "Indian Premier League 2025",
    match_title: "Gujarat Titans vs Rajasthan Royals",
    venue: "Ahmedabad, Narendra Modi Stadium",
    date: "Apr 09 07:30 PM LOCAL",
    team1: {
      id: 1,
      name: "GT",
      score: "217-6 (20 Ovs)",
      status: "bowl"
    },
    team2: {
      id: 2,
      name: "RR",
      score: "68-4 (7.4 Ovs)",
      status: "bat"
    },
    status: "Live",
    summary: "Rajasthan Royals need 150 runs in 74 balls"
  },
  {
    match_id: "12346",
    series_name: "Indian Premier League 2025",
    match_title: "MI vs KKR",
    venue: "Mumbai",
    date: "2025-04-10T14:00:00Z",
    team1: {
      id: 3,
      name: "Mumbai Indians",
      score: "120/3 (15.0)",
      logo: "https://example.com/mi.png"
    },
    team2: {
      id: 4,
      name: "Kolkata Knight Riders",
      score: "165/8 (20.0)",
      logo: "https://example.com/kkr.png"
    },
    status: "Live",
    summary: "MI need 46 runs in 30 balls"
  }
];

const mockSchedule: ScheduledMatch[] = [
  {
    match_id: "117470",
    series_name: "HONG KONG T20I QUADRANGULAR SERIES, 2025",
    match_title: "Hong Kong vs Qatar",
    venue: "Mong Kok, Mission Road Ground",
    match_format: "4th Match",
    date: "Apr 10 01:30 PM LOCAL",
    status: "not start"
  },
  {
    match_id: "117467",
    series_name: "HONG KONG T20I QUADRANGULAR SERIES, 2025",
    match_title: "Kuwait vs Nepal",
    venue: "Mong Kok, Mission Road Ground",
    match_format: "3rd Match",
    date: "Apr 10 09:00 AM LOCAL",
    status: "not start"
  }
];

const mockSeries: Series[] = [
  {
    series_id: "9237",
    name: "Indian Premier League 2025",
    start_date: "Mar 22",
    end_date: "May 25",
    status: "Ongoing"
  },
  {
    series_id: "9360",
    name: "County Championship Division One 2025",
    start_date: "Apr 04",
    end_date: "Sep 27",
    status: "Upcoming"
  },
  {
    series_id: "7572",
    name: "ICC Cricket World Cup League Two 2023-27",
    start_date: "Feb 15",
    end_date: "Mar 30",
    status: "Completed"
  }
];

const mockTeams = [
  {
    id: "2",
    name: "India",
    logo: "https://static.cricbuzz.com/a/img/v1/72x54/i1/c172115/india.jpg"
  },
  {
    id: "96",
    name: "Afghanistan",
    logo: "https://static.cricbuzz.com/a/img/v1/72x54/i1/c172188/afghanistan.jpg"
  },
  {
    id: "27",
    name: "Ireland",
    logo: "https://static.cricbuzz.com/a/img/v1/72x54/i1/c495001/ireland.jpg"
  }
];

const mockPlayers = [
  {
    player_id: "1413",
    name: "Virat Kohli",
    role: "BATSMEN",
    image: "https://static.cricbuzz.com/a/img/v1/152x152/i1/c616517/virat-kohli.jpg"
  },
  {
    player_id: "576",
    name: "Rohit Sharma",
    role: "BATSMEN",
    image: "https://static.cricbuzz.com/a/img/v1/152x152/i1/c616514/rohit-sharma.jpg"
  }
];
