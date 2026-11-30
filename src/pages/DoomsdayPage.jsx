import { useState, useEffect } from 'react'
import { Link } from 'react-router'
import Spinner from '../components/Spinner'
import Countdown from '../components/Countdown'
import HeroImage from '../components/HeroImage'
import { getDoomsday, getHeroes, getTeams, DOOMSDAY_LOGO } from '../api'

const RELEASE_DATE = '2026-12-18T00:00:00'

const DoomsdayPage = () => {
  const [steps, setSteps] = useState([])
  const [heroes, setHeroes] = useState([])
  const [teams, setTeams] = useState([])
  const [loading, setLoading] = useState(true)
  const [errorMsg, setErrorMsg] = useState('')

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [stepsData, heroesData, teamsData] = await Promise.all([getDoomsday(), getHeroes(), getTeams()])
        setSteps(stepsData)
        setHeroes(heroesData)
        setTeams(teamsData)
      } catch (error) {
        setErrorMsg(error.message)
      } finally {
        setLoading(false)
      }
    }
    fetchData()
  }, [])

  // Personajes que vuelven: los que tienen Avengers: Doomsday en sus películas
  const returning = heroes.filter((hero) =>
    hero.movies.some((movie) => movie.includes('Doomsday'))
  )
  const findTeam = (teamId) => teams.find((team) => team.id === teamId)

  return (
    <>
      {/* Portada */}
      <section className="bg-gradient-to-b from-green-950 via-zinc-950 to-transparent px-4 py-16 text-center">
        <img src={DOOMSDAY_LOGO} alt="Avengers: Doomsday" className="h-24 md:h-32 m-auto object-contain invert mb-6" />
        <h1 className="text-4xl md:text-6xl font-extrabold uppercase text-green-400 mb-3">
          Camino a Doomsday
        </h1>
        <p className="text-zinc-300 max-w-2xl m-auto mb-8">
          Robert Downey Jr. vuelve al UCM, esta vez como Doctor Doom. Dirigida por los hermanos Russo,
          estrena el 18 de diciembre de 2026.
        </p>
        <Countdown date={RELEASE_DATE} />
      </section>

      {loading ? (
        <Spinner loading={loading} />
      ) : errorMsg ? (
        <p className="text-center text-red-400 py-8">{errorMsg}</p>
      ) : (
        <>
          {/* Línea de tiempo */}
          <section className="px-4 py-10">
            <h2 className="text-3xl font-bold text-green-400 mb-8 text-center uppercase">
              La línea de tiempo
            </h2>
            <ol className="max-w-3xl m-auto border-l-4 border-green-800 pl-6 space-y-6">
              {steps.map((step) => (
                <li key={step.id} className="relative">
                  <span
                    className={`absolute -left-[38px] top-3 w-6 h-6 rounded-full border-4 border-zinc-950 ${step.highlight ? 'bg-green-400 animate-pulse' : 'bg-green-700'}`}
                  ></span>
                  <div className={`rounded-xl p-5 border ${step.highlight ? 'bg-green-950/80 border-green-500 shadow-lg shadow-green-900' : 'bg-zinc-900/90 border-zinc-800'}`}>
                    <span className="text-sm font-bold text-green-400">{step.year}</span>
                    <h3 className="text-xl font-bold">{step.title}</h3>
                    <p className="text-zinc-300 mt-1">{step.description}</p>
                  </div>
                </li>
              ))}
            </ol>
          </section>

          {/* Quiénes vuelven */}
          <section className="px-4 py-10">
            <h2 className="text-3xl font-bold text-green-400 mb-2 text-center uppercase">
              Confirmados para Doomsday
            </h2>
            <p className="text-center text-zinc-400 mb-8">{returning.length} personajes de este sitio vuelven en la película</p>
            <div className="container-xl lg:container m-auto grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
              {returning.map((hero) => (
                <Link
                  key={hero.id}
                  to={`/heroes/${hero.id}`}
                  className="bg-zinc-900 rounded-xl overflow-hidden border border-zinc-800 hover:border-green-500"
                >
                  <HeroImage hero={hero} team={findTeam(hero.teamId)} className="w-full aspect-video text-sm" />
                  <div className="p-3">
                    <div className="font-bold text-sm">{hero.name}</div>
                    <div className="text-xs text-zinc-400">{hero.actor}</div>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        </>
      )}
    </>
  )
}

export default DoomsdayPage
