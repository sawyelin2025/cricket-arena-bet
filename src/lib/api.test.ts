
/**
 * API Integration Tests
 * 
 * This file contains basic tests to ensure our API integration is working correctly.
 * We're implementing simple manual testing because Jest/Testing Library would require more setup.
 */

import { cricketAPI } from './api';

// Simple test runner
const runTests = async () => {
  console.log('🧪 Running API integration tests...');
  
  try {
    // Test 1: Live Scores
    console.log('Test 1: Fetching live scores...');
    const liveScores = await cricketAPI.getLiveScores();
    console.log(`✓ Received ${liveScores.length} live matches`);
    if (liveScores.length > 0) {
      console.log(`  Sample match: ${liveScores[0].matchTitle}`);
    }
    
    // Test 2: Teams
    console.log('Test 2: Fetching teams...');
    const teams = await cricketAPI.getTeams();
    console.log(`✓ Received ${teams.length} teams`);
    if (teams.length > 0) {
      console.log(`  Sample team: ${teams[0].name}`);
    }
    
    // Test 3: Series
    console.log('Test 3: Fetching series...');
    const series = await cricketAPI.getSeries();
    console.log(`✓ Received ${series.length} series`);
    if (series.length > 0) {
      console.log(`  Sample series: ${series[0].seriesName}`);
    }
    
    // Test 4: Upcoming Matches
    console.log('Test 4: Fetching upcoming matches...');
    const upcomingMatches = await cricketAPI.getUpcomingMatches();
    console.log(`✓ Received ${upcomingMatches.length} upcoming matches`);
    if (upcomingMatches.length > 0) {
      console.log(`  Sample match: ${upcomingMatches[0].matchTitle}`);
    }
    
    // Overall result
    console.log('✅ All API integration tests passed!');
    
  } catch (error) {
    console.error('❌ API test failed:', error);
  }
};

// Run tests on load (comment this out in production)
// runTests();

export { runTests };
