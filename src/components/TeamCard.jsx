import { Link } from 'react-router'
import { FaMapMarkerAlt, FaCrown } from 'react-icons/fa'
import TeamBadge from './TeamBadge'
import HeroImage from './HeroImage'

// Tarjeta de un equipo con la lista de sus personajes
const TeamCard = ({ team, heroes }) => {
  return (
    <div className="bg-zinc-900 rounded-2xl shadow-lg border border-zinc-800 overflow-hidden flex flex-col">
      <div
        className="p-6 flex items-center gap-4"
        style={{ background: `linear-gradient(135deg, ${team.color}55, transparent)` }}
      >
        <TeamBadge team={team} />
        <div>
          <h3 className="text-2xl font-bold">{team.name}</h3>
          <p className="text-sm text-zinc-300">{heroes.length} personajes</p>
        </div>
      </div>

      <div className="px-6 pb-2 text-sm text-zinc-400 space-y-1">
        <p><FaMapMarkerAlt className="inline mr-1 text-red-500" />{team.base}</p>
        <p><FaCrown className="inline mr-1 text-yellow-500" />Líder: {team.leader}</p>
      </div>

      <ul className="p-4 space-y-2 flex-1">
        {heroes.map((hero) => (
          <li key={hero.id}>
            <Link
              to={`/heroes/${hero.id}`}
              className="flex items-center justify-between bg-zinc-800 hover:bg-zinc-700 rounded-lg px-4 py-2"
            >
              <span className="flex items-center gap-3">
                <HeroImage
                  hero={hero}
                  small
                  team={team}
                  className="w-16 h-9 rounded-md text-xs"
                />
                <span className="font-semibold">{hero.name}</span>
              </span>
              <span className="text-xs text-zinc-400">{hero.actor}</span>
            </Link>
          </li>
        ))}
      </ul>

      <Link
        to={`/heroes?team=${team.id}`}
        className="m-4 mt-0 text-center bg-red-600 hover:bg-red-700 rounded-lg py-2 font-semibold"
      >
        Ver equipo completo
      </Link>
    </div>
  )
}

export default TeamCard
