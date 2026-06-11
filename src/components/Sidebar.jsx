import { NavLink } from 'react-router-dom'
import '../assets/Sidebar.css'

const links = [
    { to: '/',          label: 'Accueil',    icon: '⚡' },
    { to: '/matches',   label: 'Matchs',     icon: '🎮' },
    { to: '/leagues',   label: 'Ligues',     icon: '🏆' },
    { to: '/standings', label: 'Classement', icon: '📊' },
    { to: '/teams',     label: 'Équipes',    icon: '🛡️' },
]

export default function Sidebar() {
    return (
        <aside className="sidebar">
            <div className="sidebar-logo">
                <span className="logo-icon">⚔️</span>
                <span className="logo-text">LoL<strong>Stats</strong></span>
            </div>
            <nav className="sidebar-nav">
                {links.map(({ to, label, icon }) => (
                    <NavLink
                        key={to}
                        to={to}
                        end={to === '/'}
                        className={({ isActive }) =>
                            'sidebar-link' + (isActive ? ' active' : '')
                        }
                    >
                        <span className="link-icon">{icon}</span>
                        <span>{label}</span>
                    </NavLink>
                ))}
            </nav>
            <div className="sidebar-footer">
                <span>Powered by PandaScore</span>
            </div>
        </aside>
    )
}