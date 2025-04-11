// API Configuration
const API_HOST = "cricket-api-free-data.p.rapidapi.com";
const API_KEY = "90186d495dmshd4040e716f14ce0p112320jsn92bece3e9acd";

const headers = {
  "x-rapidapi-host": API_HOST,
  "x-rapidapi-key": API_KEY,
};

// Type definitions matching the actual API response format
export interface TeamData {
  id: string;
  title: string;
  image: string;
  Role?: string;
}

export interface Team {
  id: string;
  name: string;
  logo?: string;
}

export interface Player {
  id: string;
  title: string;
  name?: string;
  image: string;
  Role: string;
  role?: string;
  player_id?: string;
}

export interface PlayerDetail {
  id: string;
  name: string;
  image: string;
  role: string;
  battingStyle?: string;
  bowlingStyle?: string;
  country?: string;
  dateOfBirth?: string;
  stats?: {
    matches?: number;
    runs?: number;
    wickets?: number;
    highestScore?: string;
    average?: number;
  };
}

export interface MatchTeam {
  name: string;
  score: string;
  status: string;
  logo?: string;
  id?: string;
  team_id?: string;
}

export interface LiveMatch {
  seriesId?: string;
  matchId?: string;
  matchTitle?: string;
  matchFormat?: string;
  matchVenue?: string;
  matchDate?: string;
  matchTime?: string;
  teamOne?: MatchTeam;
  teamTwo?: MatchTeam;
  matchStatus?: string;
  currentStatus?: string;
  summary?: string;
  venue?: string;
  date?: string;
  seriesName?: string;
  match_id?: string;
  series_name?: string;
  match_title?: string;
  team1?: MatchTeam;
  team2?: MatchTeam;
}

export interface ScheduledMatch {
  seriesId?: string;
  matchId: string;
  matchTitle: string;
  matchFormat: string;
  matchVenue?: string;
  venue?: string;
  matchDate?: string;
  matchTime?: string;
  date?: string;
  currentStatus?: string;
  series_name?: string;
  seriesName?: string;
  match_id?: string;
  match_title?: string;
  match_format?: string;
}

export interface Series {
  seriesId: string;
  series_id?: string;
  seriesName: string;
  name?: string;
  seriesDate?: string;
  start_date?: string;
  end_date?: string;
  status?: string;
}

// API functions
const cricketAPI = {
  async fetchData(endpoint: string, params: Record<string, string> = {}) {
    const queryParams = new URLSearchParams(params).toString();
    const url = `https://${API_HOST}${endpoint}${queryParams ? `?${queryParams}` : ""}`;

    try {
      const response = await fetch(url, { headers });
      const data = await response.json();

      if (data.status === "success") {
        return data.response;
      }

      throw new Error("API request failed");
    } catch (error) {
      console.error("API Error:", error);
      return [];
    }
  },

  async getLiveScores(): Promise<LiveMatch[]> {
    const response = await this.fetchData("/cricket-livescores");
    
    // Transform the data structure from nested to flat array of matches
    let matches: LiveMatch[] = [];
    if (response && Array.isArray(response)) {
      response.forEach((series) => {
        if (series.matchList && Array.isArray(series.matchList)) {
          // Add seriesName to each match and normalize the data structure
          const seriesMatches = series.matchList.map(match => {
            // Make sure team IDs are set for proper logo fetching
            if (match.teamOne) {
              match.teamOne.id = match.teamOne.id || match.teamOne.team_id;
            }
            if (match.teamTwo) {
              match.teamTwo.id = match.teamTwo.id || match.teamTwo.team_id;
            }
            
            return {
              ...match,
              seriesName: series.seriesName,
              series_name: series.seriesName, // For backward compatibility
              match_id: match.matchId, // For backward compatibility
              match_title: match.matchTitle, // For backward compatibility
              team1: match.teamOne, // For backward compatibility
              team2: match.teamTwo, // For backward compatibility
            };
          });
          matches = [...matches, ...seriesMatches];
        }
      });
    }
    
    console.log("Processed live matches:", matches);
    return matches;
  },

  async getUpcomingMatches(): Promise<ScheduledMatch[]> {
    const response = await this.fetchData("/cricket-matches-upcoming");
    
    // Transform nested structure to flat array
    let matches: ScheduledMatch[] = [];
    if (response && Array.isArray(response)) {
      response.forEach((series) => {
        if (series.matchList && Array.isArray(series.matchList)) {
          // Add seriesName to each match
          const seriesMatches = series.matchList.map(match => ({
            ...match,
            seriesName: series.seriesName,
            series_name: series.seriesName // For backward compatibility
          }));
          matches = [...matches, ...seriesMatches];
        }
      });
    }
    
    return matches;
  },

  async getSchedule(): Promise<ScheduledMatch[]> {
    // For now, use the upcoming matches as schedule
    return this.getUpcomingMatches();
  },

  async getMatchesByFormat(format: string): Promise<ScheduledMatch[]> {
    const allMatches = await this.getUpcomingMatches();
    return allMatches.filter(match => 
      match.matchFormat?.toLowerCase().includes(format.toLowerCase())
    );
  },

  async getTeams(): Promise<Team[]> {
    const response = await this.fetchData("/cricket-teams");
    
    if (Array.isArray(response)) {
      // Transform to match our Team interface
      return response.map(team => ({
        id: team.id,
        name: team.title,
        logo: team.image
      }));
    }
    
    return [];
  },

  async getTeamLogo(teamId: string): Promise<any> {
    try {
      const response = await this.fetchData("/cricket-teamlogo", { teamid: teamId });
      console.log(`Team logo response for ID ${teamId}:`, response);
      
      if (response && response.teamlogo) {
        return response.teamlogo;
      } else if (response && typeof response === 'object') {
        return response;
      }
      return "";
    } catch (error) {
      console.error(`Error fetching team logo for ID ${teamId}:`, error);
      return "";
    }
  },

  async getPlayers(teamId: string): Promise<Player[]> {
    const response = await this.fetchData("/cricket-players", { teamid: teamId });
    return Array.isArray(response) ? response : [];
  },

  async getPlayerInfo(playerId: string): Promise<PlayerDetail | null> {
    // In a real implementation, this would fetch detailed player info
    // For now, we'll create a simplified version based on player data
    try {
      // This is a placeholder. In a real app, we would call a specific API endpoint
      const players = await this.fetchData("/cricket-players", { playerid: playerId });
      if (Array.isArray(players) && players.length > 0) {
        const player = players[0];
        return {
          id: player.id,
          name: player.title,
          image: player.image,
          role: player.Role || "Cricketer",
          battingStyle: "Right Handed", // Placeholder
          bowlingStyle: "Medium Fast", // Placeholder
          country: "International", // Placeholder
          dateOfBirth: "1990-01-01", // Placeholder
          stats: {
            matches: 150,
            runs: 5000,
            wickets: 20,
            highestScore: "100*",
            average: 45.5
          }
        };
      }
      return null;
    } catch (error) {
      console.error("Error fetching player info:", error);
      return null;
    }
  },

  async getSeries(): Promise<Series[]> {
    const response = await this.fetchData("/cricket-series");
    
    // Transform the data structure from nested to flat array of series
    let seriesList: Series[] = [];
    
    if (response && Array.isArray(response)) {
      response.forEach(item => {
        if (item.seriesList && Array.isArray(item.seriesList)) {
          // Add date info and transform properties to match our Series interface
          const dateBasedSeries = item.seriesList.map(series => ({
            seriesId: series.seriesId,
            series_id: series.seriesId, // For compatibility
            seriesName: series.seriesName,
            name: series.seriesName, // For compatibility
            seriesDate: series.seriesDate,
            date: item.date, // The month/year from the parent object
            // Determine status based on date (simplified logic)
            status: new Date() > new Date(series.seriesDate.split(" - ")[1]) 
              ? "Completed" 
              : new Date() < new Date(series.seriesDate.split(" - ")[0]) 
                ? "Upcoming" 
                : "Ongoing"
          }));
          
          seriesList = [...seriesList, ...dateBasedSeries];
        }
      });
    }
    
    return seriesList;
  },

  async getSeriesById(seriesId: string): Promise<Series | null> {
    const allSeries = await this.getSeries();
    const series = allSeries.find(s => s.seriesId === seriesId || s.series_id === seriesId);
    return series || null;
  },

  async getSeriesMatches(seriesId: string): Promise<ScheduledMatch[]> {
    // For now, filter upcoming matches by series ID
    const allMatches = await this.getUpcomingMatches();
    return allMatches.filter(match => match.seriesId === seriesId);
  }
};

export { cricketAPI };
