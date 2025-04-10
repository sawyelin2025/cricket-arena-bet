
// API endpoints for cricket data
const API_BASE_URL = "https://api.cricapi.com/v1";
const API_KEY = "3c909777-8e60-4690-bdc0-536f6a2ac225";

// API response types
export interface Team {
  id: string | number;
  name: string;
  logo?: string;
  score?: string;
  image?: string;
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
  matchType?: string;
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
  odi?: number;
  t20?: number;
  test?: number;
  matches?: number;
}

export interface Player {
  player_id: string;
  name: string;
  role: string;
  image: string;
  country?: string;
  battingStyle?: string;
  bowlingStyle?: string;
  dateOfBirth?: string;
  placeOfBirth?: string;
}

export interface PlayerDetail extends Player {
  dateOfBirth: string;
  role: string;
  battingStyle: string;
  bowlingStyle: string;
  placeOfBirth: string;
  country: string;
  stats?: {
    batting?: any;
    bowling?: any;
  };
}

export interface ApiInfo {
  hitsToday: number;
  hitsLimit: number;
  credits?: number;
  server: number;
  queryTime: number;
}

export interface CricApiResponse<T> {
  status: string;
  data: T;
  info: ApiInfo;
}

// API helper functions
const fetchWithHeaders = async (endpoint: string, params: Record<string, string> = {}, retries = 2) => {
  try {
    const url = new URL(`${API_BASE_URL}${endpoint}`);
    url.searchParams.append("apikey", API_KEY);
    
    // Add additional params
    Object.entries(params).forEach(([key, value]) => {
      url.searchParams.append(key, value);
    });
    
    const response = await fetch(url.toString(), {
      headers: {
        "Content-Type": "application/json",
      },
      cache: "no-store"
    });

    if (!response.ok) {
      if (retries > 0 && (response.status === 429 || response.status >= 500)) {
        // Rate limit or server error - retry after a delay
        console.log(`API rate limit hit or server error (${response.status}), retrying...`);
        await new Promise(resolve => setTimeout(resolve, 1000));
        return fetchWithHeaders(endpoint, params, retries - 1);
      }
      throw new Error(`API error: ${response.status}`);
    }

    const data = await response.json();
    
    // Log API usage
    if (data?.info) {
      console.log(`API usage: ${data.info.hitsToday}/${data.info.hitsLimit}`);
    }
    
    return data;
  } catch (error) {
    console.error("API fetch error:", error);
    return { status: "error", data: [] };
  }
};

// Transform API responses to our application models
const transformLiveMatches = (apiData: any[]): LiveMatch[] => {
  return apiData.map(match => {
    const teams = match.teams || [];
    const score = match.score || [];
    
    return {
      match_id: match.id,
      series_name: match.name.split(',')[0],
      match_title: match.name,
      venue: match.venue,
      date: match.dateTimeGMT,
      matchType: match.matchType,
      team1: {
        id: teams[0] || `team1-${match.id}`,
        name: teams[0] || "Team 1",
        score: score[0] ? `${score[0].r}-${score[0].w} (${score[0].o})` : undefined
      },
      team2: {
        id: teams[1] || `team2-${match.id}`,
        name: teams[1] || "Team 2",
        score: score[1] ? `${score[1].r}-${score[1].w} (${score[1].o})` : undefined
      },
      status: match.status,
      summary: match.status
    };
  });
};

const transformSchedule = (apiData: any[]): ScheduledMatch[] => {
  return apiData.map(match => ({
    match_id: match.id,
    series_name: match.name.split(',')[0],
    match_title: match.name,
    venue: match.venue,
    match_format: match.matchType,
    date: match.dateTimeGMT,
    status: match.status
  }));
};

const transformSeries = (apiData: any[]): Series[] => {
  return apiData.map(series => {
    let status: "Upcoming" | "Ongoing" | "Completed" = "Upcoming";
    
    // Determine series status
    const startDate = new Date(series.startDate || series.startdate);
    const endDate = new Date(series.endDate || series.enddate);
    const now = new Date();
    
    if (now < startDate) {
      status = "Upcoming";
    } else if (now > endDate) {
      status = "Completed";
    } else {
      status = "Ongoing";
    }
    
    return {
      series_id: series.id,
      name: series.name,
      start_date: series.startDate || series.startdate,
      end_date: series.endDate || series.enddate,
      status: status,
      odi: series.odi,
      t20: series.t20,
      test: series.test,
      matches: series.matches
    };
  });
};

// Get team logo from country code
const getTeamLogo = (teamName: string): string => {
  // Extract country code from team name
  const countryMap: Record<string, string> = {
    "India": "in",
    "Australia": "au",
    "England": "gb-eng",
    "Pakistan": "pk",
    "New Zealand": "nz",
    "South Africa": "za",
    "Sri Lanka": "lk",
    "West Indies": "wi",
    "Bangladesh": "bd",
    "Afghanistan": "af",
    "Zimbabwe": "zw",
    "Ireland": "ie",
    "Scotland": "gb-sct",
    "Netherlands": "nl",
    "Nepal": "np",
    "USA": "us",
    "UAE": "ae",
    "Oman": "om"
  };
  
  // Try to find a match for the country
  for (const [country, code] of Object.entries(countryMap)) {
    if (teamName.toLowerCase().includes(country.toLowerCase())) {
      return `https://cdorg.b-cdn.net/flags/generic/${code.toUpperCase()}.svg`;
    }
  }
  
  // Handle IPL teams or other teams
  const iplTeams: Record<string, string> = {
    "Mumbai Indians": "https://bcciplayerimages.s3.ap-south-1.amazonaws.com/ipl/MI/Logos/Medium/MI.png",
    "Chennai Super Kings": "https://bcciplayerimages.s3.ap-south-1.amazonaws.com/ipl/CSK/logos/Medium/CSK.png",
    "Royal Challengers": "https://bcciplayerimages.s3.ap-south-1.amazonaws.com/ipl/RCB/Logos/Medium/RCB.png",
    "Kolkata Knight Riders": "https://bcciplayerimages.s3.ap-south-1.amazonaws.com/ipl/KKR/Logos/Medium/KKR.png",
    "Delhi Capitals": "https://bcciplayerimages.s3.ap-south-1.amazonaws.com/ipl/DC/Logos/Medium/DC.png",
    "Punjab Kings": "https://bcciplayerimages.s3.ap-south-1.amazonaws.com/ipl/PBKS/Logos/Medium/PBKS.png",
    "Rajasthan Royals": "https://bcciplayerimages.s3.ap-south-1.amazonaws.com/ipl/RR/Logos/Medium/RR.png",
    "Sunrisers Hyderabad": "https://bcciplayerimages.s3.ap-south-1.amazonaws.com/ipl/SRH/Logos/Medium/SRH.png",
    "Gujarat Titans": "https://bcciplayerimages.s3.ap-south-1.amazonaws.com/ipl/GT/Logos/Medium/GT.png",
    "Lucknow Super Giants": "https://bcciplayerimages.s3.ap-south-1.amazonaws.com/ipl/LSG/Logos/Medium/LSG.png"
  };
  
  for (const [team, logo] of Object.entries(iplTeams)) {
    if (teamName.toLowerCase().includes(team.toLowerCase())) {
      return logo;
    }
  }
  
  // Default placeholder
  return `https://via.placeholder.com/150?text=${encodeURIComponent(teamName.substring(0, 2))}`;
};

// Generate player image URL based on player name
const getPlayerImageUrl = (playerName: string, playerId: string): string => {
  const popularPlayers: Record<string, string> = {
    "Virat Kohli": "https://img1.hscicdn.com/image/upload/f_auto,t_ds_square_w_320/lsci/db/PICTURES/CMS/316600/316605.png",
    "Rohit Sharma": "https://img1.hscicdn.com/image/upload/f_auto,t_ds_square_w_320/lsci/db/PICTURES/CMS/316500/316584.png",
    "MS Dhoni": "https://img1.hscicdn.com/image/upload/f_auto,t_ds_square_w_320/lsci/db/PICTURES/CMS/319900/319946.png",
    "Kane Williamson": "https://img1.hscicdn.com/image/upload/f_auto,t_ds_square_w_320/lsci/db/PICTURES/CMS/316700/316784.png",
    "Steve Smith": "https://img1.hscicdn.com/image/upload/f_auto,t_ds_square_w_320/lsci/db/PICTURES/CMS/316500/316586.png",
    "Jos Buttler": "https://img1.hscicdn.com/image/upload/f_auto,t_ds_square_w_320/lsci/db/PICTURES/CMS/316600/316661.png",
    "Jasprit Bumrah": "https://img1.hscicdn.com/image/upload/f_auto,t_ds_square_w_320/lsci/db/PICTURES/CMS/316500/316594.png",
    "Babar Azam": "https://img1.hscicdn.com/image/upload/f_auto,t_ds_square_w_320/lsci/db/PICTURES/CMS/316600/316642.png",
    "Shakib Al Hasan": "https://img1.hscicdn.com/image/upload/f_auto,t_ds_square_w_320/lsci/db/PICTURES/CMS/316700/316751.png"
  };
  
  // Check if we have a predefined image for this player
  for (const [name, imageUrl] of Object.entries(popularPlayers)) {
    if (playerName.toLowerCase().includes(name.toLowerCase())) {
      return imageUrl;
    }
  }
  
  // Generate a more realistic placeholder
  return `https://www.cricapi.com/player-image/${encodeURIComponent(playerId)}.webp`;
};

// API functions with real API calls and fallback to mock data
export const cricketAPI = {
  getLiveScores: async (): Promise<LiveMatch[]> => {
    try {
      const data = await fetchWithHeaders("/currentMatches", { offset: "0" });
      if (data.status === "success" && data.data && Array.isArray(data.data)) {
        const matches = transformLiveMatches(data.data);
        
        // Add team logos
        return matches.map(match => ({
          ...match,
          team1: {
            ...match.team1,
            logo: getTeamLogo(match.team1.name)
          },
          team2: {
            ...match.team2,
            logo: getTeamLogo(match.team2.name)
          }
        }));
      }
      return mockLiveMatches;
    } catch (error) {
      console.error("Error fetching live scores:", error);
      return mockLiveMatches;
    }
  },
  
  getSchedule: async (): Promise<ScheduledMatch[]> => {
    try {
      const data = await fetchWithHeaders("/matches", { offset: "0" });
      if (data.status === "success" && data.data && Array.isArray(data.data)) {
        return transformSchedule(data.data);
      }
      return mockSchedule;
    } catch (error) {
      console.error("Error fetching schedule:", error);
      return mockSchedule;
    }
  },
  
  getUpcomingMatches: async (): Promise<ScheduledMatch[]> => {
    try {
      const data = await fetchWithHeaders("/matches", { offset: "0" });
      if (data.status === "success" && data.data && Array.isArray(data.data)) {
        // Filter only upcoming matches
        const upcomingMatches = data.data.filter((match: any) => 
          match.status.toLowerCase().includes("not started"));
        return transformSchedule(upcomingMatches);
      }
      return mockSchedule;
    } catch (error) {
      console.error("Error fetching upcoming matches:", error);
      return mockSchedule;
    }
  },
  
  getMatchesByFormat: async (format: string): Promise<ScheduledMatch[]> => {
    try {
      const data = await fetchWithHeaders("/matches", { offset: "0" });
      if (data.status === "success" && data.data && Array.isArray(data.data)) {
        // Filter by format (t20, odi, test)
        const formatMatches = data.data.filter((match: any) => 
          match.matchType && match.matchType.toLowerCase() === format.toLowerCase());
        return transformSchedule(formatMatches);
      }
      return [];
    } catch (error) {
      console.error(`Error fetching ${format} matches:`, error);
      return [];
    }
  },
  
  getSeries: async (): Promise<Series[]> => {
    try {
      const data = await fetchWithHeaders("/series", { offset: "0" });
      if (data.status === "success" && data.data && Array.isArray(data.data)) {
        return transformSeries(data.data);
      }
      return mockSeries;
    } catch (error) {
      console.error("Error fetching series:", error);
      return mockSeries;
    }
  },
  
  getSeriesById: async (seriesId: string): Promise<Series | null> => {
    try {
      const data = await fetchWithHeaders("/series_info", { id: seriesId });
      if (data.status === "success" && data.data && data.data.info) {
        return transformSeries([data.data.info])[0];
      }
      return null;
    } catch (error) {
      console.error("Error fetching series details:", error);
      return null;
    }
  },
  
  getSeriesMatches: async (seriesId: string): Promise<ScheduledMatch[]> => {
    try {
      const data = await fetchWithHeaders("/series_info", { id: seriesId });
      if (data.status === "success" && data.data && data.data.matchList) {
        return transformSchedule(data.data.matchList);
      }
      return [];
    } catch (error) {
      console.error("Error fetching series matches:", error);
      return [];
    }
  },
  
  getTeams: async (): Promise<Team[]> => {
    try {
      // Using countries API for teams since it gives flags
      const data = await fetchWithHeaders("/countries", { offset: "0" });
      if (data.status === "success" && data.data && Array.isArray(data.data)) {
        return data.data
          .filter((country: any) => country.name && country.genericFlag)
          .map((country: any) => ({
            id: country.id,
            name: country.name,
            logo: country.genericFlag
          }))
          .slice(0, 20); // Show more teams
      }
      return mockTeams;
    } catch (error) {
      console.error("Error fetching teams:", error);
      return mockTeams;
    }
  },
  
  getPlayers: async (teamId: string): Promise<Player[]> => {
    try {
      const data = await fetchWithHeaders("/players", { offset: "0" });
      if (data.status === "success" && data.data && Array.isArray(data.data)) {
        // If we have a teamId, filter by country
        let players = data.data;
        
        // Get country name from team ID using a lookup
        const teamsData = await cricketAPI.getTeams();
        const teamObj = teamsData.find(t => t.id === teamId);
        const countryName = teamObj?.name;
        
        if (countryName) {
          players = players.filter((player: any) => 
            player.country && player.country.toLowerCase().includes(countryName.toLowerCase())
          );
        }
        
        return players.slice(0, 24).map((player: any) => ({
          player_id: player.id,
          name: player.name,
          role: player.role || "Player",
          country: player.country,
          image: getPlayerImageUrl(player.name, player.id)
        }));
      }
      return mockPlayers;
    } catch (error) {
      console.error("Error fetching players:", error);
      return mockPlayers;
    }
  },
  
  getPlayerInfo: async (playerId: string): Promise<PlayerDetail | null> => {
    try {
      const data = await fetchWithHeaders("/players_info", { id: playerId });
      if (data.status === "success" && data.data) {
        const playerData = data.data;
        return {
          player_id: playerData.id,
          name: playerData.name,
          dateOfBirth: playerData.dateOfBirth || "Unknown",
          role: playerData.role || "Player",
          battingStyle: playerData.battingStyle || "Unknown",
          bowlingStyle: playerData.bowlingStyle || "Unknown",
          placeOfBirth: playerData.placeOfBirth || "Unknown",
          country: playerData.country || "Unknown",
          image: getPlayerImageUrl(playerData.name, playerData.id)
        };
      }
      return null;
    } catch (error) {
      console.error("Error fetching player info:", error);
      return null;
    }
  },
  
  getMatchDetails: async (matchId: string): Promise<any> => {
    try {
      const data = await fetchWithHeaders("/match_info", { id: matchId });
      if (data.status === "success" && data.data) {
        const matchData = data.data;
        // Transform to include team logos
        if (matchData.teams && Array.isArray(matchData.teams)) {
          matchData.teamLogos = matchData.teams.map((team: string) => getTeamLogo(team));
        }
        return matchData;
      }
      return null;
    } catch (error) {
      console.error("Error fetching match details:", error);
      return null;
    }
  }
};

// Mock data for development and fallback
const mockLiveMatches: LiveMatch[] = [
  {
    match_id: "115104",
    series_name: "INDIAN PREMIER LEAGUE 2025",
    match_title: "Gujarat Titans vs Rajasthan Royals, 23rd Match",
    venue: "Ahmedabad, Narendra Modi Stadium",
    date: "2025-04-10T14:00:00Z",
    team1: {
      id: 1,
      name: "Gujarat Titans",
      score: "217-6 (20 Ovs)",
      logo: "https://bcciplayerimages.s3.ap-south-1.amazonaws.com/ipl/GT/Logos/Medium/GT.png"
    },
    team2: {
      id: 2,
      name: "Rajasthan Royals",
      score: "68-4 (7.4 Ovs)",
      logo: "https://bcciplayerimages.s3.ap-south-1.amazonaws.com/ipl/RR/Logos/Medium/RR.png"
    },
    status: "Live",
    summary: "Rajasthan Royals need 150 runs in 74 balls"
  },
  {
    match_id: "115105",
    series_name: "INDIAN PREMIER LEAGUE 2025",
    match_title: "Chennai Super Kings vs Mumbai Indians, 24th Match",
    venue: "Chennai, MA Chidambaram Stadium",
    date: "2025-04-10T14:00:00Z",
    team1: {
      id: 3,
      name: "Chennai Super Kings",
      score: "185-4 (18.0 Ovs)",
      logo: "https://bcciplayerimages.s3.ap-south-1.amazonaws.com/ipl/CSK/logos/Medium/CSK.png"
    },
    team2: {
      id: 4,
      name: "Mumbai Indians",
      score: "120-6 (15.0 Ovs)",
      logo: "https://bcciplayerimages.s3.ap-south-1.amazonaws.com/ipl/MI/Logos/Medium/MI.png"
    },
    status: "Live",
    summary: "Mumbai Indians need 66 runs in 30 balls"
  }
];

const mockSchedule: ScheduledMatch[] = [
  {
    match_id: "117470",
    series_name: "HONG KONG T20I QUADRANGULAR SERIES, 2025",
    match_title: "Hong Kong vs Qatar, 4th Match",
    venue: "Mong Kok, Mission Road Ground",
    match_format: "T20",
    date: "2025-04-10T05:30:00Z",
    status: "Scheduled"
  },
  {
    match_id: "117467",
    series_name: "HONG KONG T20I QUADRANGULAR SERIES, 2025",
    match_title: "Kuwait vs Nepal, 3rd Match",
    venue: "Mong Kok, Mission Road Ground",
    match_format: "T20",
    date: "2025-04-10T01:00:00Z",
    status: "Scheduled"
  }
];

const mockSeries: Series[] = [
  {
    series_id: "9237",
    name: "Indian Premier League 2025",
    start_date: "2025-03-22",
    end_date: "2025-05-25",
    status: "Ongoing"
  },
  {
    series_id: "9647",
    name: "HONG KONG T20I QUADRANGULAR SERIES, 2025",
    start_date: "2025-04-08",
    end_date: "2025-04-13",
    status: "Ongoing"
  },
  {
    series_id: "9360",
    name: "County Championship Division One 2025",
    start_date: "2025-04-04",
    end_date: "2025-09-27",
    status: "Ongoing"
  }
];

const mockTeams = [
  {
    id: "in",
    name: "India",
    logo: "https://cdorg.b-cdn.net/flags/generic/IN.svg"
  },
  {
    id: "au",
    name: "Australia",
    logo: "https://cdorg.b-cdn.net/flags/generic/AU.svg"
  },
  {
    id: "en",
    name: "England",
    logo: "https://cdorg.b-cdn.net/flags/generic/GB-ENG.svg"
  },
  {
    id: "pk",
    name: "Pakistan",
    logo: "https://cdorg.b-cdn.net/flags/generic/PK.svg"
  },
  {
    id: "nz",
    name: "New Zealand",
    logo: "https://cdorg.b-cdn.net/flags/generic/NZ.svg"
  },
  {
    id: "sa",
    name: "South Africa",
    logo: "https://cdorg.b-cdn.net/flags/generic/ZA.svg"
  }
];

const mockPlayers = [
  {
    player_id: "1413",
    name: "Virat Kohli",
    role: "Batsman",
    image: "https://via.placeholder.com/150?text=VK"
  },
  {
    player_id: "576",
    name: "Rohit Sharma",
    role: "Batsman",
    image: "https://via.placeholder.com/150?text=RS"
  }
];
