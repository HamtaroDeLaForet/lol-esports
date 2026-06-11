import { useQuery } from '@tanstack/react-query'
import { useNavigate } from 'react-router-dom'
import { getLeagues } from '../api/pandascore'
import '../assets/Page.css'

const MAJOR_LEAGUES = [
    'LEC', 'LCK', 'LPL', 'LCS', 'CBLOL', 'LLA', 'LCO',
    'TCL', 'LFL', 'PCS', 'VCS', 'MSI', 'Worlds'
]

export default function Leagues() {
    const navigate = useNavigate()
    const { data, isLoading } = useQuery({ queryKey: ['leagues'], queryFn: getLeagues })

    return (
        <div className="page">
            <h1 className="page-title">🏆 Ligues</h1>
            {isLoading && <p className="loading">Chargement…</p>}
            <div className="leagues-grid">
                {data?.data
                    ?.filter(l => MAJOR_LEAGUES.some(name => l.name?.includes(name)))
                    .map(league => (
                        <div
                            key={league.id}
                            className="league-card"
                            onClick={() => navigate(`/leagues/${league.id}`)}
                            style={{ cursor: 'pointer' }}
                        >
                            <img
                                src={league.image_url || ''}
                                alt={league.name}
                                className="league-logo"
                                onError={e => { e.target.style.opacity = 0.1 }}
                            />
                            <div className="league-info">
                                <span className="league-name">{league.name}</span>
                                <span className="league-region">{league.region}</span>
                            </div>
                        </div>
                    ))}
            </div>
        </div>
    )
}