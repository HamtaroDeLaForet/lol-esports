import axios from 'axios'

const client = axios.create({
    baseURL: 'https://api.pandascore.co',
    headers: {
        Authorization: `Bearer ${import.meta.env.VITE_PANDASCORE_KEY}`
    }
})

export const getLeagues       = () => client.get('/lol/leagues?per_page=100')
export const getUpcoming      = () => client.get('/lol/matches/upcoming?sort=begin_at&per_page=20')
export const getRunning       = () => client.get('/lol/matches/running?per_page=20')
export const getPast          = () => client.get('/lol/matches/past?sort=-begin_at&per_page=20')
export const getStandings     = (seriesId) => client.get(`/lol/series/${seriesId}/standings?per_page=20`)
export const getLeagueSeries  = (leagueId) => client.get(`/lol/series?filter[league_id]=${leagueId}&per_page=10`)
export const getSeriesMatches = (seriesId) => client.get(`/lol/matches?filter[serie_id]=${seriesId}&sort=-begin_at&per_page=30`)
export const getTeamPlayers   = (teamId)   => client.get(`/lol/players?filter[team_id]=${teamId}&per_page=10`)
export const getSeriesTeams   = (seriesId) => client.get(`/lol/series/${seriesId}/teams?per_page=20`)
export const searchTeams      = (q) => client.get(`/lol/teams?search[name]=${q}&per_page=10`)
export const searchPlayers    = (q) => client.get(`/lol/players?search[name]=${q}&per_page=10`)
export const searchMatches    = (q) => client.get(`/lol/matches?search[name]=${q}&per_page=10`)