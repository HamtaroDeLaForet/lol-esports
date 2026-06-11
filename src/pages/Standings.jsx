import { useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { getLeagues, getLeagueSeries, getStandings } from '../api/pandascore'
import TeamRow from '../components/TeamRow'
import '../assets/Page.css'

const MAJOR_LEAGUES = [
    'LEC', 'LCK', 'LPL', 'LCS', 'CBLOL', 'LLA', 'LCO',
    'TCL', 'LFL', 'PCS', 'VCS', 'MSI', 'Worlds'
]

export default function Standings() {
    const [leagueId, setLeagueId] = useState('')
    const [seriesId, setSeriesId] = useState('')

    const leagues = useQuery({ queryKey: ['leagues'], queryFn: getLeagues })

    const series = useQuery({
        queryKey: ['series', leagueId],
        queryFn: () => getLeagueSeries(leagueId),
        enabled: !!leagueId,
    })

    const standings = useQuery({
        queryKey: ['standings', seriesId],
        queryFn: () => getStandings(seriesId),
        enabled: !!seriesId,
    })

    function handleLeagueChange(e) {
        setLeagueId(e.target.value)
        setSeriesId('')
    }

    return (
        <div className="page">
            <h1 className="page-title">📊 Classement</h1>
            <div className="filters">
                <select className="select" value={leagueId} onChange={handleLeagueChange}>
                    <option value="">Choisir une ligue…</option>
                    {leagues.data?.data
                        ?.filter(l => MAJOR_LEAGUES.some(name => l.name?.includes(name)))
                        .map(l => (
                            <option key={l.id} value={l.id}>{l.name}</option>
                        ))
                    }
                </select>
                {leagueId && (
                    <select className="select" value={seriesId} onChange={e => setSeriesId(e.target.value)}>
                        <option value="">Choisir une série…</option>
                        {series.data?.data?.map(s => (
                            <option key={s.id} value={s.id}>{s.full_name}</option>
                        ))}
                    </select>
                )}
            </div>
            {standings.isLoading && <p className="loading">Chargement…</p>}
            {!seriesId && <p className="empty">Sélectionne une ligue et une série</p>}
            <div className="standings-list">
                {standings.data?.data?.map((entry, i) => (
                    <TeamRow key={entry.team?.id} team={entry.team} rank={i + 1} />
                ))}
            </div>
        </div>
    )
}