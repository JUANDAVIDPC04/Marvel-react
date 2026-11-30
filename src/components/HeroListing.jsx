import { useState } from 'react'
import { Link } from 'react-router'
import { FaTheaterMasks, FaBolt } from 'react-icons/fa'
import TeamBadge from './TeamBadge'
import HeroImage from './HeroImage'

const HeroListing = ({ hero, team }) => {
  const [showFullDescription, setFullDescription] = useState(false)

  let description = hero.description
  if (!showFullDescription && description.length > 90) {
    description = description.substring(0, 90) + '...'
  }

  return (
    <div className="bg-zinc-900 rounded-xl shadow-lg border border-zinc-800 relative overflow-hidden">
      <HeroImage hero={hero} team={team} className="w-full aspect-video" />
      <div className="p-4">
        <div className="mb-4 flex items-center gap-3">
          <TeamBadge team={team} size="w-20 h-12" />
          <div>
            <div className="text-zinc-400 text-sm">{team?.name}</div>
            <h3 className="text-xl font-bold">{hero.name}</h3>
          </div>
        </div>

        <div className="mb-5 text-zinc-300">{description}</div>

        {hero.description.length > 90 && (
          <button
            onClick={() => setFullDescription((prevState) => !prevState)}
            className="text-red-500 mb-5 hover:text-red-400"
          >
            {showFullDescription ? 'Menos' : 'Mas'}
          </button>
        )}

        <h3 className="text-red-500 mb-2">
          <FaBolt className="inline mb-1 mr-1 text-yellow-500" />
          {hero.powers.slice(0, 2).join(' · ')}
        </h3>

        <div className="border border-zinc-800 mb-5"></div>

        <div className="flex flex-col lg:flex-row justify-between mb-4 gap-3">
          <div className="text-zinc-400">
            <FaTheaterMasks className="inline mb-1 mr-1" />
            {hero.actor}
          </div>
          <Link
            to={`/heroes/${hero.id}`}
            className="h-[36px] bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg text-center text-sm"
          >
            Ver Ficha
          </Link>
        </div>
      </div>
    </div>
  )
}

export default HeroListing
