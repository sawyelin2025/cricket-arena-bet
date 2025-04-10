
// Cricket API using RapidAPI
const API_HOST = "cricket-api-free-data.p.rapidapi.com";
const API_KEY = "90186d495dmshd4040e716f14ce0p112320jsn92bece3e9acd";

const headers = {
  "x-rapidapi-host": API_HOST,
  "x-rapidapi-key": API_KEY,
  "Content-Type": "application/json",
};

// API response types
export interface Team {
  id: string | number;
  name: string;
  title?: string;
  logo?: string;
  image?: string;
  score?: string;
}

export interface LiveMatch {
  matchId: string;
  seriesName: string;
  matchTitle: string;
  venue: string;
  matchFormat?: string;
  matchDate: string;
  matchTime?: string;
  currentStatus: string;
  matchStatus: string;
  date?: string; // For compatibility
  status?: string; // For compatibility
  teamOne: {
    name: string;
    score: string;
    status: string;
  };
  teamTwo: {
    name: string;
    score: string;
    status: string;
  };
  team1?: Team; // For compatibility
  team2?: Team; // For compatibility
  summary?: string; // For compatibility
}

export interface ScheduledMatch {
  matchId: string;
  matchTitle: string;
  seriesName?: string;
  matchFormat: string;
  matchVenue: string;
  matchDate: string;
  matchTime: string;
  currentStatus: string;
  venue?: string; // For compatibility
  date?: string; // For compatibility
  status?: string; // For compatibility
}

export interface Series {
  seriesName: string;
  seriesDate?: string;
  series_id?: string; // For compatibility
  name?: string; // For compatibility
  start_date?: string; // For compatibility
  end_date?: string; // For compatibility
  status?: "Upcoming" | "Ongoing" | "Completed"; // For compatibility
}

export interface Player {
  id: string;
  title: string;
  image: string;
  Role: string;
  player_id?: string; // For compatibility
  name?: string; // For compatibility
  role?: string; // For compatibility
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

// API helper function
const fetchWithHeaders = async (endpoint: string, params: Record<string, string> = {}, retries = 2) => {
  try {
    const queryParams = new URLSearchParams(params).toString();
    const url = `https://${API_HOST}${endpoint}${queryParams ? `?${queryParams}` : ""}`;
    
    console.log(`Fetching from: ${url}`);
    
    const response = await fetch(url, {
      headers,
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
    
    if (data.status !== "success") {
      throw new Error(`API returned status: ${data.status}`);
    }
    
    return data.response;
  } catch (error) {
    console.error("API fetch error:", error);
    return null;
  }
};

// Map team IDs to country codes for flags
const teamCountryMap: Record<string, string> = {
  "2": "in", // India
  "3": "au", // Australia
  "4": "gb-eng", // England
  "5": "pk", // Pakistan
  "6": "nz", // New Zealand
  "7": "za", // South Africa
  "8": "bb", // West Indies (using Barbados as primary)
  "9": "lk", // Sri Lanka
  "10": "bd", // Bangladesh
  "11": "af", // Afghanistan
  "12": "zw", // Zimbabwe
  "13": "ie", // Ireland
  "14": "nl", // Netherlands
  "15": "np", // Nepal
  "16": "us", // USA
  "17": "ae", // UAE
  "18": "om", // Oman
  "19": "sc", // Scotland
  "20": "ke", // Kenya
  "21": "ca", // Canada
  "22": "hk", // Hong Kong
  "23": "sg", // Singapore
  "24": "jp", // Japan
};

// Get team logo from country code or ID
const getTeamLogo = (teamName: string, teamId?: string | number): string => {
  // Check if we have a team ID mapped to a country code
  if (teamId && typeof teamId === 'string' && teamCountryMap[teamId]) {
    return `https://flagcdn.com/48x36/${teamCountryMap[teamId]}.png`;
  }
  
  // Extract country code from team name
  const countryMap: Record<string, string> = {
    "India": "in",
    "Australia": "au",
    "England": "gb-eng",
    "Pakistan": "pk",
    "New Zealand": "nz",
    "South Africa": "za",
    "West Indies": "bb",
    "Sri Lanka": "lk",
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
      return `https://flagcdn.com/48x36/${code}.png`;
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

// Generate player image URL based on player name or ID
const getPlayerImageUrl = (playerName: string, playerId: string): string => {
  // Try to use the player ID for a real image
  if (playerId) {
    // For RapidAPI service
    return `https://cricket-api-free-data.p.rapidapi.com/player-image?id=${playerId}`;
  }
  
  // Popular players with known image URLs as fallback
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
  
  // Generic placeholder
  return `https://ui-avatars.com/api/?name=${encodeURIComponent(playerName)}&background=0D8ABC&color=fff&size=250`;
};

// Format API data to match our interfaces
const formatLiveMatch = (match: any): LiveMatch => {
  return {
    matchId: match.matchId || match.id || "",
    seriesName: match.seriesName || "",
    matchTitle: match.matchTitle || match.name || "",
    venue: match.matchVenue || match.venue || "",
    matchFormat: match.matchFormat || match.matchType || "T20",
    matchDate: match.matchDate || match.date || "",
    matchTime: match.matchTime || "",
    currentStatus: match.currentStatus || "live",
    matchStatus: match.matchStatus || match.status || "",
    teamOne: match.teamOne || {
      name: match.teamOne?.name || match.teams?.[0] || "Team 1",
      score: match.teamOne?.score || "",
      status: match.teamOne?.status || "bat"
    },
    teamTwo: match.teamTwo || {
      name: match.teamTwo?.name || match.teams?.[1] || "Team 2",
      score: match.teamTwo?.score || "",
      status: match.teamTwo?.status || "bowl"
    },
    // For compatibility with existing components
    team1: {
      id: match.teamOne?.id || "team1",
      name: match.teamOne?.name || match.teams?.[0] || "Team 1",
      score: match.teamOne?.score || "",
      logo: getTeamLogo(match.teamOne?.name || match.teams?.[0] || "")
    },
    team2: {
      id: match.teamTwo?.id || "team2",
      name: match.teamTwo?.name || match.teams?.[1] || "Team 2",
      score: match.teamTwo?.score || "",
      logo: getTeamLogo(match.teamTwo?.name || match.teams?.[1] || "")
    },
    summary: match.matchStatus || match.status || ""
  };
};

const formatScheduledMatch = (match: any): ScheduledMatch => {
  return {
    matchId: match.matchId || match.id || "",
    matchTitle: match.matchTitle || match.name || "",
    seriesName: match.seriesName || "",
    matchFormat: match.matchFormat || match.matchType || "T20",
    matchVenue: match.matchVenue || match.venue || "",
    matchDate: match.matchDate || match.date || "",
    matchTime: match.matchTime || "",
    currentStatus: match.currentStatus || "not start",
    // For compatibility with existing components
    venue: match.matchVenue || match.venue || "",
    date: match.matchDate || match.date || "",
    status: match.currentStatus || match.status || "not start"
  };
};

const formatSeries = (series: any): Series => {
  // Extract dates from seriesDate (format: "Apr 1 - May 30")
  let startDate = "";
  let endDate = "";
  let status: "Upcoming" | "Ongoing" | "Completed" = "Upcoming";
  
  if (series.seriesDate) {
    const dateMatch = series.seriesDate.match(/(\w+ \d+) - (\w+ \d+)/);
    if (dateMatch) {
      startDate = dateMatch[1];
      endDate = dateMatch[2];
      
      // Determine status based on current date
      const now = new Date();
      const year = now.getFullYear();
      const startDateObj = new Date(`${startDate}, ${year}`);
      const endDateObj = new Date(`${endDate}, ${year}`);
      
      if (now < startDateObj) {
        status = "Upcoming";
      } else if (now > endDateObj) {
        status = "Completed";
      } else {
        status = "Ongoing";
      }
    }
  }
  
  return {
    seriesName: series.seriesName || series.name || "",
    seriesDate: series.seriesDate || "",
    // For compatibility with existing components
    series_id: series.seriesId || series.id || "",
    name: series.seriesName || series.name || "",
    start_date: startDate,
    end_date: endDate,
    status: status
  };
};

const formatPlayer = (player: any): Player => {
  return {
    id: player.id || "",
    title: player.title || player.name || "",
    image: player.image || getPlayerImageUrl(player.title || player.name || "", player.id || ""),
    Role: player.Role || player.role || "Player",
    // For compatibility with existing components
    player_id: player.id || "",
    name: player.title || player.name || "",
    role: player.Role || player.role || "Player",
    country: player.country || ""
  };
};

// Cricket API implementation using RapidAPI
export const cricketAPI = {
  getLiveScores: async (): Promise<LiveMatch[]> => {
    try {
      const data = await fetchWithHeaders("/cricket-livescores");
      if (data && Array.isArray(data)) {
        // The response has series with matchLists
        const allMatches: LiveMatch[] = [];
        
        data.forEach((series: any) => {
          if (series.matchList && Array.isArray(series.matchList)) {
            const matches = series.matchList.map((match: any) => {
              return formatLiveMatch({
                ...match,
                seriesName: series.seriesName
              });
            });
            allMatches.push(...matches);
          }
        });
        
        return allMatches;
      }
      
      // Fallback to mock data if API fails or returns unexpected format
      console.warn("API did not return expected format, using mock data");
      return mockLiveMatches;
    } catch (error) {
      console.error("Error fetching live scores:", error);
      return mockLiveMatches;
    }
  },
  
  getSchedule: async (): Promise<ScheduledMatch[]> => {
    try {
      const data = await fetchWithHeaders("/cricket-matches-upcoming");
      if (data && Array.isArray(data)) {
        // The response has series with matchLists
        const allMatches: ScheduledMatch[] = [];
        
        data.forEach((series: any) => {
          if (series.matchList && Array.isArray(series.matchList)) {
            const matches = series.matchList.map((match: any) => {
              return formatScheduledMatch({
                ...match,
                seriesName: series.seriesName
              });
            });
            allMatches.push(...matches);
          }
        });
        
        return allMatches;
      }
      
      console.warn("API did not return expected format, using mock data");
      return mockSchedule;
    } catch (error) {
      console.error("Error fetching schedule:", error);
      return mockSchedule;
    }
  },
  
  getUpcomingMatches: async (): Promise<ScheduledMatch[]> => {
    // Reuse getSchedule as it already returns upcoming matches
    return cricketAPI.getSchedule();
  },
  
  getMatchesByFormat: async (format: string): Promise<ScheduledMatch[]> => {
    try {
      const allMatches = await cricketAPI.getSchedule();
      // Filter by format (t20, odi, test)
      return allMatches.filter((match) => 
        match.matchFormat.toLowerCase() === format.toLowerCase()
      );
    } catch (error) {
      console.error(`Error fetching ${format} matches:`, error);
      return [];
    }
  },
  
  getSeries: async (): Promise<Series[]> => {
    try {
      const data = await fetchWithHeaders("/cricket-series");
      if (data && Array.isArray(data)) {
        const allSeries: Series[] = [];
        
        data.forEach((monthData: any) => {
          if (monthData.seriesList && Array.isArray(monthData.seriesList)) {
            const series = monthData.seriesList.map((s: any) => formatSeries(s));
            allSeries.push(...series);
          }
        });
        
        return allSeries;
      }
      
      console.warn("API did not return expected format, using mock data");
      return mockSeries;
    } catch (error) {
      console.error("Error fetching series:", error);
      return mockSeries;
    }
  },
  
  getSeriesById: async (seriesId: string): Promise<Series | null> => {
    try {
      // For the RapidAPI version, we'll need to get all series and filter by ID
      const allSeries = await cricketAPI.getSeries();
      const series = allSeries.find(s => s.series_id === seriesId);
      return series || null;
    } catch (error) {
      console.error("Error fetching series details:", error);
      return null;
    }
  },
  
  getSeriesMatches: async (seriesId: string): Promise<ScheduledMatch[]> => {
    try {
      // For the RapidAPI version, we'll need to get all matches and filter by series ID
      const allMatches = await cricketAPI.getSchedule();
      // We would need to match by series name since we don't have series ID in matches
      const seriesInfo = await cricketAPI.getSeriesById(seriesId);
      if (!seriesInfo) return [];
      
      return allMatches.filter(match => match.seriesName === seriesInfo.name);
    } catch (error) {
      console.error("Error fetching series matches:", error);
      return [];
    }
  },
  
  getTeams: async (): Promise<Team[]> => {
    try {
      const data = await fetchWithHeaders("/cricket-teams");
      if (data && Array.isArray(data)) {
        return data.map((team: any) => ({
          id: team.id,
          name: team.title,
          logo: team.image || getTeamLogo(team.title, team.id)
        }));
      }
      
      console.warn("API did not return expected format, using mock data");
      return mockTeams;
    } catch (error) {
      console.error("Error fetching teams:", error);
      return mockTeams;
    }
  },
  
  getPlayers: async (teamId: string): Promise<Player[]> => {
    try {
      const data = await fetchWithHeaders("/cricket-players", { teamid: teamId });
      if (data && Array.isArray(data)) {
        return data.map((player: any) => formatPlayer(player));
      }
      
      console.warn("API did not return expected format, using mock data");
      return mockPlayers;
    } catch (error) {
      console.error("Error fetching players:", error);
      return mockPlayers;
    }
  },
  
  getPlayerInfo: async (playerId: string): Promise<PlayerDetail | null> => {
    try {
      const data = await fetchWithHeaders("/cricket-player-info", { id: playerId });
      if (data) {
        const playerData = data;
        return {
          id: playerData.id || "",
          title: playerData.title || "",
          image: playerData.image || getPlayerImageUrl(playerData.title || "", playerData.id || ""),
          Role: playerData.role || "Player",
          // Extended player details
          player_id: playerData.id || "",
          name: playerData.title || "",
          dateOfBirth: playerData.dob || "Unknown",
          role: playerData.role || "Player",
          battingStyle: playerData.battingStyle || "Unknown",
          bowlingStyle: playerData.bowlingStyle || "Unknown",
          placeOfBirth: playerData.birthplace || "Unknown",
          country: playerData.country || "Unknown",
          stats: playerData.stats || undefined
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
      const data = await fetchWithHeaders("/cricket-match-info", { id: matchId });
      if (data) {
        // Add team logos to the response
        if (data.teams && Array.isArray(data.teams)) {
          data.teamLogos = data.teams.map((team: string) => getTeamLogo(team));
        }
        return data;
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
    matchId: "115104",
    seriesName: "INDIAN PREMIER LEAGUE 2025",
    matchTitle: "Gujarat Titans vs Rajasthan Royals, 23rd Match",
    venue: "Ahmedabad, Narendra Modi Stadium",
    matchDate: "2025-04-10",
    matchTime: "14:00",
    currentStatus: "live",
    matchStatus: "Rajasthan Royals need 150 runs in 74 balls",
    teamOne: {
      name: "Gujarat Titans",
      score: "217-6 (20 Ovs)",
      status: "bowl"
    },
    teamTwo: {
      name: "Rajasthan Royals",
      score: "68-4 (7.4 Ovs)",
      status: "bat"
    },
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
    date: "2025-04-10",
    status: "Live",
    summary: "Rajasthan Royals need 150 runs in 74 balls"
  },
  {
    matchId: "115105",
    seriesName: "INDIAN PREMIER LEAGUE 2025",
    matchTitle: "Chennai Super Kings vs Mumbai Indians, 24th Match",
    venue: "Chennai, MA Chidambaram Stadium",
    matchDate: "2025-04-10",
    matchTime: "14:00",
    currentStatus: "live",
    matchStatus: "Mumbai Indians need 66 runs in 30 balls",
    teamOne: {
      name: "Chennai Super Kings",
      score: "185-4 (18.0 Ovs)",
      status: "bowl"
    },
    teamTwo: {
      name: "Mumbai Indians",
      score: "120-6 (15.0 Ovs)",
      status: "bat"
    },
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
    date: "2025-04-10",
    status: "Live",
    summary: "Mumbai Indians need 66 runs in 30 balls"
  }
];

const mockSchedule: ScheduledMatch[] = [
  {
    matchId: "117470",
    matchTitle: "Hong Kong vs Qatar, 4th Match",
    seriesName: "HONG KONG T20I QUADRANGULAR SERIES, 2025",
    matchFormat: "T20",
    matchVenue: "Mong Kok, Mission Road Ground",
    matchDate: "2025-04-10",
    matchTime: "05:30",
    currentStatus: "Scheduled",
    venue: "Mong Kok, Mission Road Ground",
    date: "2025-04-10T05:30:00Z",
    status: "Scheduled"
  },
  {
    matchId: "117467",
    matchTitle: "Kuwait vs Nepal, 3rd Match",
    seriesName: "HONG KONG T20I QUADRANGULAR SERIES, 2025",
    matchFormat: "T20",
    matchVenue: "Mong Kok, Mission Road Ground",
    matchDate: "2025-04-10",
    matchTime: "01:00",
    currentStatus: "Scheduled",
    venue: "Mong Kok, Mission Road Ground",
    date: "2025-04-10T01:00:00Z",
    status: "Scheduled"
  }
];

const mockSeries: Series[] = [
  {
    seriesName: "Indian Premier League 2025",
    seriesDate: "Mar 22 - May 25",
    series_id: "9237",
    name: "Indian Premier League 2025",
    start_date: "2025-03-22",
    end_date: "2025-05-25",
    status: "Ongoing"
  },
  {
    seriesName: "HONG KONG T20I QUADRANGULAR SERIES, 2025",
    seriesDate: "Apr 08 - Apr 13",
    series_id: "9647",
    name: "HONG KONG T20I QUADRANGULAR SERIES, 2025",
    start_date: "2025-04-08",
    end_date: "2025-04-13",
    status: "Ongoing"
  },
  {
    seriesName: "County Championship Division One 2025",
    seriesDate: "Apr 04 - Sep 27",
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
    logo: "https://flagcdn.com/48x36/in.png"
  },
  {
    id: "au",
    name: "Australia",
    logo: "https://flagcdn.com/48x36/au.png"
  },
  {
    id: "en",
    name: "England",
    logo: "https://flagcdn.com/48x36/gb-eng.png"
  },
  {
    id: "pk",
    name: "Pakistan",
    logo: "https://flagcdn.com/48x36/pk.png"
  },
  {
    id: "nz",
    name: "New Zealand",
    logo: "https://flagcdn.com/48x36/nz.png"
  },
  {
    id: "sa",
    name: "South Africa",
    logo: "https://flagcdn.com/48x36/za.png"
  }
];

const mockPlayers = [
  {
    id: "1413",
    title: "Virat Kohli",
    Role: "Batsman",
    image: "https://img1.hscicdn.com/image/upload/f_auto,t_ds_square_w_320/lsci/db/PICTURES/CMS/316600/316605.png",
    player_id: "1413",
    name: "Virat Kohli",
    role: "Batsman",
  },
  {
    id: "576",
    title: "Rohit Sharma",
    Role: "Batsman",
    image: "https://img1.hscicdn.com/image/upload/f_auto,t_ds_square_w_320/lsci/db/PICTURES/CMS/316500/316584.png",
    player_id: "576",
    name: "Rohit Sharma",
    role: "Batsman",
  }
];
