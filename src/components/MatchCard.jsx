import '../assets/MatchCard.css'

function TeamSide({ team, score, side }) {
    return (
        <div className={`match-team ${side}`}>
            <img
                src={team?.image_url || '/placeholder-team.png'}
                alt={team?.name}
                className="team-logo"
                onError={e => { e.target.style.opacity = 0.2 }}
            />
            <span className="team-name">{team?.name ?? 'TBD'}</span>
            {score !== undefined && <span className="team-score">{score}</span>}
        </div>
    )
}

export default function MatchCard({ match }) {
    const opponents = match.opponents ?? []
    const teamA = opponents[0]?.opponent
    const teamB = opponents[1]?.opponent
    const results = match.results ?? []
    const scoreA = results[0]?.score
    const scoreB = results[1]?.score

    const isLive   = match.status === 'running'
    const isPast   = match.status === 'finished'
    const dateStr  = match.begin_at
        ? new Date(match.begin_at).toLocaleString('fr-FR', {
            day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit'
        })
        : '—'

    return (
        <div className={`match-card ${isLive ? 'live' : ''}`}>
            <div className="match-meta">
        <span className="match-league">
          {match.league?.name} · {match.serie?.full_name}
        </span>
                {isLive
                    ? <span className="badge-live">● LIVE</span>
                    : <span className="match-date">{dateStr}</span>
                }
            </div>

            <div className="match-body">
                <TeamSide team={teamA} score={isPast || isLive ? scoreA : undefined} side="left" />
                <div className="match-vs">VS</div>
                <TeamSide team={teamB} score={isPast || isLive ? scoreB : undefined} side="right" />
            </div>

            <div className="match-footer">
                {match.name && <span className="match-name">{match.name}</span>}
                <span className="match-format">{match.match_type} · BO{match.number_of_games}</span>
            </div>
        </div>
    )
}