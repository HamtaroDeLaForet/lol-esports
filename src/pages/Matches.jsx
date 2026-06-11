import { useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { getUpcoming, getRunning, getPast } from '../api/pandascore'
import MatchCard from '../components/MatchCard'
import '../assets/Page.css'
const tabs = [
    { key: 'live',     label: '● Live',     fn: getRunning },
    { key: 'upcoming', label: 'À venir',    fn: getUpcoming },
    { key: 'past',     label: 'Terminés',   fn: getPast },
]

export default function Matches() {
    const [tab, setTab] = useState('upcoming')
    const current = tabs.find(t => t.key === tab)

    const { data, isLoading } = useQuery({
        queryKey: ['matches', tab],
        queryFn: current.fn,
    })

    return (
        <div className="page">
            <h1 className="page-title">🎮 Matchs</h1>

            <div className="tabs">
                {tabs.map(t => (
                    <button
                        key={t.key}
                        className={'tab-btn' + (tab === t.key ? ' active' : '')}
                        onClick={() => setTab(t.key)}
                    >
                        {t.label}
                    </button>
                ))}
            </div>

            {isLoading && <p className="loading">Chargement…</p>}
            <div className="cards-grid">
                {data?.data?.map(m => <MatchCard key={m.id} match={m} />)}
            </div>
        </div>
    )
}