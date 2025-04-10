// API endpoints for cricket data
const API_BASE_URL = "https://cricket-live-data.p.rapidapi.com";
const API_KEY = "90186d495dmshd4040e716f14ce0p112320jsn92bece3e9acd";

// API response types
export interface Team {
  id: number;
  name: string;
  logo?: string;
  score?: string;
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

export interface ScheduledMatch {
  match_id: string;
  series_name: string;
  match_title: string;
  venue: string;
  match_format: string;
  date: string;
  status: string;
}

export interface Series {
  series_id: string;
  name: string;
  start_date?: string;
  end_date?: string;
  status: "Upcoming" | "Ongoing" | "Completed";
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
        "X-RapidAPI-Host": "cricket-live-data.p.rapidapi.com"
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

// API functions with real API calls and fallback to mock data
export const cricketAPI = {
  getLiveScores: async (): Promise<LiveMatch[]> => {
    try {
      const data = await fetchWithHeaders("/cricket-livescores");
      if (data.status === "success" && data.response) {
        return data.response;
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
      if (data.status === "success" && data.response) {
        return data.response;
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
        return data.response;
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
        return data.response;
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
        return data.response;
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
        return data.response;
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
    match_id: "12345",
    series_name: "Indian Premier League 2025",
    match_title: "CSK vs RCB",
    venue: "Chennai",
    date: "2025-04-10T14:00:00Z",
    team1: {
      id: 1,
      name: "Chennai Super Kings",
      score: "157/4 (17.1)",
      logo: "https://example.com/csk.png"
    },
    team2: {
      id: 2,
      name: "Royal Challengers Bangalore",
      score: "140/6 (18)",
      logo: "https://example.com/rcb.png"
    },
    status: "Live",
    summary: "CSK need 18 runs in 17 balls"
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
    match_id: "54321",
    series_name: "IPL 2025",
    match_title: "MI vs DC",
    venue: "Mumbai",
    match_format: "T20",
    date: "2025-04-12T18:30:00Z",
    status: "Scheduled"
  },
  {
    match_id: "54322",
    series_name: "IPL 2025",
    match_title: "RR vs PBKS",
    venue: "Jaipur",
    match_format: "T20",
    date: "2025-04-13T14:30:00Z",
    status: "Scheduled"
  }
];

const mockSeries: Series[] = [
  {
    series_id: "1001",
    name: "Indian Premier League 2025",
    start_date: "2025-04-01",
    end_date: "2025-05-31",
    status: "Ongoing"
  },
  {
    series_id: "1002",
    name: "T20 World Cup 2024",
    status: "Completed"
  },
  {
    series_id: "1003",
    name: "India vs Australia Test Series",
    start_date: "2025-06-15",
    end_date: "2025-07-20",
    status: "Upcoming"
  }
];

const mockTeams = [
  {
    id: 1,
    name: "Chennai Super Kings",
    logo: "https://example.com/csk.png"
  },
  {
    id: 2,
    name: "Mumbai Indians",
    logo: "https://example.com/mi.png"
  },
  {
    id: 3,
    name: "Royal Challengers Bangalore",
    logo: "https://example.com/rcb.png"
  }
];

const mockPlayers = [
  {
    player_id: "001",
    name: "MS Dhoni",
    role: "Wicket Keeper",
    image: "https://example.com/msd.png"
  },
  {
    player_id: "002",
    name: "Ruturaj Gaikwad",
    role: "Batsman",
    image: "https://example.com/ruturaj.png"
  }
];
