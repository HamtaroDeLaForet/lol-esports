import { useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { searchTeams, getTeamPlayers } from '../api/pandascore'
import PlayerCard from '../components/PlayerCard'
import '../assets/Page.css'

export default function Teams() {
    const [query, setQuery]     = useState('')
    const [teamId, setTeamId]   = useState(null)
    const [teamName, setTeamName] = useState('')

    const search = useQuery({
        queryKey: ['teams-search', query],
        queryFn: () => searchTeams(query),
        enabled: query.length > 1,
    })

    const roster = useQuery({
        queryKey: ['roster', teamId],
        queryFn: () => getTeamPlayers(teamId),
        enabled: !!teamId,
    })

    return (
        <div className="page">
            <h1 className="page-title">🛡️ Équipes</h1>

            <input
                className="search-input"
                placeholder="Rechercher une équipe…"
                value={query}
                onChange={e => setQuery(e.target.value)}
            />

            {query.length > 1 && (
                <div className="search-results">
                    {search.isLoading && <p className="loading">Recherche…</p>}
                    {search.data?.data?.map(team => (
                        <div
                            key={team.id}
                            className={'search-item' + (teamId === team.id ? ' selected' : '')}
                            onClick={() => { setTeamId(team.id); setTeamName(team.name) }}
                        >
                            <img src={team.image_url || ''} alt={team.name} className="si-logo"
                                 onError={e => { e.target.style.opacity = 0.1 }} />
                            <span>{team.name}</span>
                        </div>
                    ))}
                </div>
            )}

            {teamId && (
                <section className="page-section">
                    <h2 className="section-title">Roster — {teamName}</h2>
                    {roster.isLoading && <p className="loading">Chargement…</p>}
                    <div className="roster-grid">
                        {roster.data?.data?.map(p => <PlayerCard key={p.id} player={p} />)}
                    </div>
                </section>
            )}
        </div>
    )
}