import '../assets/PlayerCard.css'

const roleLabels = {
    top: 'TOP', jun: 'JGL', mid: 'MID', adc: 'ADC', sup: 'SUP'
}

export default function PlayerCard({ player }) {
    return (
        <div className="player-card">
            <img
                src={player.image_url || ''}
                alt={player.name}
                className="pc-avatar"
                onError={e => { e.target.style.opacity = 0.1 }}
            />
            <div className="pc-info">
                <span className="pc-name">{player.name}</span>
                <span className="pc-real">{player.first_name} {player.last_name}</span>
            </div>
            {player.role && (
                <span className="pc-role">{roleLabels[player.role] ?? player.role}</span>
            )}
        </div>
    )
}