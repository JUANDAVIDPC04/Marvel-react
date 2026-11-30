import { useState, useEffect } from 'react'
import { useSearchParams, Link } from 'react-router'
import HeroListing from './HeroListing'
import Spinner from './Spinner'
import { getTeams, getHeroes } from '../api'

// Quita tildes y mayúsculas para comparar textos
const normalizeText = (text = '') =>
  text
    .toString()
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')

const HeroListings = () => {
  const [heroes, setHeroes] = useState([])
  const [teams, setTeams] = useState([])
  const [loading, setLoading] = useState(true)
  const [errorMsg, setErrorMsg] = useState('')

  const [searchParams] = useSearchParams()
  const selectedTeam = searchParams.get('team') || ''
  const searchQuery = searchParams.get('search') || ''

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [teamsData, heroesData] = await Promise.all([getTeams(), getHeroes()])
        setTeams(teamsData)
        setHeroes(heroesData)
      } catch (error) {
        setErrorMsg(error.message)
      } finally {
        setLoading(false)
      }
    }
    fetchData()
  }, [])

  const findTeam = (teamId) => teams.find((team) => team.id === teamId)

  let filtered = heroes

  if (selectedTeam) {
    filtered = filtered.filter((hero) => hero.teamId === selectedTeam)
  }

  if (searchQuery.trim()) {
    const term = normalizeText(searchQuery.trim())
    filtered = filtered.filter((hero) =>
      normalizeText(hero.name).includes(term) ||
      normalizeText(hero.realName).includes(term) ||
      normalizeText(hero.actor).includes(term) ||
      normalizeText(hero.powers.join(' ')).includes(term) ||
      normalizeText(findTeam(hero.teamId)?.name).includes(term)
    )
  }

  let title = 'Todos los Personajes'
  if (searchQuery.trim()) title = `Resultados para "${searchQuery.trim()}"`
  else if (selectedTeam) title = findTeam(selectedTeam)?.name || 'Equipo'

  return (
    <section className="px-4 py-10">
      <div className="container-xl lg:container m-auto">
        <h2 className="text-3xl font-bold text-red-500 mb-6 text-center uppercase">
          {title}
        </h2>

        {loading ? (
          <Spinner loading={loading} />
        ) : errorMsg ? (
          <p className="text-center text-red-400 py-8">{errorMsg}</p>
        ) : filtered.length === 0 ? (
          <div className="text-center text-zinc-400 py-8">
            <p className="mb-4">No hay personajes que coincidan con la búsqueda.</p>
            <Link to="/heroes" className="text-red-500 underline">Ver todos</Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {filtered.map((hero) => (
              <HeroListing key={hero.id} hero={hero} team={findTeam(hero.teamId)} />
            ))}
          </div>
        )}
      </div>
    </section>
  )
}

export default HeroListings
