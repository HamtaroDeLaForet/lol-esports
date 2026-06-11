import { useQuery } from '@tanstack/react-query'
import { getRunning, getUpcoming } from '../api/pandascore'
import MatchCard from '../components/MatchCard'
import '../assets/Page.css'
export default function Home() {
    const live    = useQuery({ queryKey: ['running'],  queryFn: getRunning })
    const upcoming = useQuery({ queryKey: ['upcoming'], queryFn: getUpcoming })

    return (
        <div className="page">
            <h1 className="page-title">⚡ Tableau de bord</h1>

            <section className="page-section">
                <h2 className="section-title">
                    <span className="badge-live">● EN DIRECT</span>
                </h2>
                {live.isLoading && <p className="loading">Chargement…</p>}
                {live.data?.data?.length === 0 && <p className="empty">Aucun match en cours</p>}
                <div className="cards-grid">
                    {live.data?.data?.map(m => <MatchCard key={m.id} match={m} />)}
                </div>
            </section>

            <section className="page-section">
                <h2 className="section-title">Prochains matchs</h2>
                {upcoming.isLoading && <p className="loading">Chargement…</p>}
                <div className="cards-grid">
                    {upcoming.data?.data?.slice(0, 6).map(m => <MatchCard key={m.id} match={m} />)}
                </div>
            </section>
        </div>
    )
}