import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import {
    getLeagues,
    getLeagueSeries,
    getStandings,
    getSeriesTeams,
    getSeriesMatches,
} from '../api/pandascore'
import MatchCard from '../components/MatchCard'
import TeamRow from '../components/TeamRow'
import '../assets/Page.css'
import '../assets/LeagueDetail.css'

export default function LeagueDetail() {
    const { id } = useParams()
    const navigate = useNavigate()
    const [tab, setTab] = useState('matches')
    const [seriesId, setSeriesId] = useState('')

    const leagues = useQuery({ queryKey: ['leagues'], queryFn: getLeagues })
    const league  = leagues.data?.data?.find(l => String(l.id) === String(id))

    const series = useQuery({
        queryKey: ['series', id],
        queryFn: () => getLeagueSeries(id),
    })

    // Auto-sélectionne la série la plus récente
    useEffect(() => {
        if (series.data?.data?.length > 0 && !seriesId) {
            const last = series.data.data[series.data.data.length - 1]
            setSeriesId(String(last.id))
        }
    }, [series.data])

    const activeSeries = seriesId

    const standings = useQuery({
        queryKey: ['standings', activeSeries],
        queryFn: () => getStandings(activeSeries),
        enabled: !!activeSeries && tab === 'standings',
    })

    const teams = useQuery({
        queryKey: ['series-teams', activeSeries],
        queryFn: () => getSeriesTeams(activeSeries),
        enabled: !!activeSeries && tab === 'teams',
    })

    const matches = useQuery({
        queryKey: ['series-matches', activeSeries],
        queryFn: () => getSeriesMatches(activeSeries),
        enabled: !!activeSeries && tab === 'matches',
    })

    return (
        <div className="page">

            {/* Header */}
            <div className="ld-header">
                <button className="back-btn" onClick={() => navigate('/leagues')}>
                    ← Ligues
                </button>
                <div className="ld-identity">
                    {league?.image_url && (
                        <img src={league.image_url} alt={league.name} className="ld-logo" />
                    )}
                    <div>
                        <h1 className="page-title" style={{ marginBottom: 4 }}>
                            {league?.name ?? '…'}
                        </h1>
                        <span className="ld-region">{league?.region}</span>
                    </div>
                </div>
            </div>

            {/* Sélecteur de série */}
            {series.data?.data?.length > 0 && (
                <div className="filters" style={{ marginBottom: 24 }}>
                    <select
                        className="select"
                        value={seriesId}
                        onChange={e => setSeriesId(e.target.value)}
                    >
                        {series.data.data.map(s => (
                            <option key={s.id} value={s.id}>{s.full_name}</option>
                        ))}
                    </select>
                </div>
            )}

            {/* Onglets */}
            <div className="tabs">
                {[
                    { key: 'matches',   label: '🎮 Matchs' },
                    { key: 'standings', label: '📊 Classement' },
                    { key: 'teams',     label: '🛡️ Équipes' },
                ].map(t => (
                    <button
                        key={t.key}
                        className={'tab-btn' + (tab === t.key ? ' active' : '')}
                        onClick={() => setTab(t.key)}
                    >
                        {t.label}
                    </button>
                ))}
            </div>

            {/* Matchs */}
            {tab === 'matches' && (
                <div>
                    {matches.isLoading && <p className="loading">Chargement…</p>}
                    {matches.data?.data?.length === 0 && (
                        <p className="empty">Aucun match trouvé</p>
                    )}
                    <div className="cards-grid">
                        {matches.data?.data?.map(m => <MatchCard key={m.id} match={m} />)}
                    </div>
                </div>
            )}

            {/* Classement */}
            {tab === 'standings' && (
                <div>
                    {standings.isLoading && <p className="loading">Chargement…</p>}
                    {!activeSeries && <p className="empty">Aucune série disponible</p>}
                    <div className="standings-list">
                        {standings.data?.data?.map((entry, i) => (
                            <TeamRow key={entry.team?.id} team={entry.team} rank={i + 1} />
                        ))}
                    </div>
                </div>
            )}

            {/* Équipes */}
            {tab === 'teams' && (
                <div>
                    {teams.isLoading && <p className="loading">Chargement…</p>}
                    <div className="leagues-grid">
                        {teams.data?.data?.map(team => (
                            <div key={team.id} className="league-card">
                                <img
                                    src={team.image_url || ''}
                                    alt={team.name}
                                    className="league-logo"
                                    onError={e => { e.target.style.opacity = 0.1 }}
                                />
                                <div className="league-info">
                                    <span className="league-name">{team.name}</span>
                                    <span className="league-region">{team.acronym}</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            )}

        </div>
    )
}