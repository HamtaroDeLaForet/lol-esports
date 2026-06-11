import '../assets/TeamRow.css'

export default function TeamRow({ team, rank }) {
    return (
        <div className="team-row">
            <span className="tr-rank">#{rank}</span>
            <img
                src={team.image_url || ''}
                alt={team.name}
                className="tr-logo"
                onError={e => { e.target.style.opacity = 0.1 }}
            />
            <span className="tr-name">{team.name}</span>
            <span className="tr-wins">{team.wins ?? '—'} V</span>
            <span className="tr-losses">{team.losses ?? '—'} D</span>
        </div>
    )
}