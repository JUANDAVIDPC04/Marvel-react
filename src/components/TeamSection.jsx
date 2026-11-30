import { useState, useEffect } from 'react'
import TeamCard from './TeamCard'
import Spinner from './Spinner'
import { getTeams, getHeroes } from '../api'

const TeamSection = () => {
  const [teams, setTeams] = useState([])
  const [heroes, setHeroes] = useState([])
  const [loading, setLoading] = useState(true)
  const [errorMsg, setErrorMsg] = useState('')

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

  return (
    <section className="px-4 py-10">
      <div className="container-xl lg:container m-auto">
        <h2 className="text-3xl font-bold text-red-500 mb-6 text-center uppercase">
          Equipos
        </h2>
        {loading ? (
          <Spinner loading={loading} />
        ) : errorMsg ? (
          <p className="text-center text-red-400 py-8">{errorMsg}</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {teams.map((team) => (
              <TeamCard
                key={team.id}
                team={team}
                heroes={heroes.filter((hero) => hero.teamId === team.id)}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  )
}

export default TeamSection
