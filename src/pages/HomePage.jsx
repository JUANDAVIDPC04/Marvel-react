import { Link } from 'react-router'
import Hero from '../components/Hero'
import TeamSection from '../components/TeamSection'
import { DOOMSDAY_LOGO } from '../api'

const HomePage = () => {
  return (
    <>
    <Hero/>
    <TeamSection/>
    <section className="m-auto max-w-lg my-6 px-6">
      <Link
        to="/heroes"
        className="block bg-red-600 text-white text-center py-4 px-6 rounded-xl hover:bg-red-700 font-bold uppercase">
          Ver Todos los Personajes
      </Link>
    </section>

    {/* Al final: Camino a Doomsday */}
    <section className="px-4 py-16">
      <Link
        to="/doomsday"
        className="block max-w-4xl m-auto rounded-2xl border border-green-700 bg-gradient-to-br from-green-950 via-zinc-950 to-black p-10 text-center shadow-2xl hover:border-green-500"
      >
        <img src={DOOMSDAY_LOGO} alt="Avengers: Doomsday" className="h-20 m-auto object-contain mb-4 invert" />
        <h2 className="text-4xl font-extrabold uppercase text-green-400">Camino a Doomsday</h2>
        <p className="text-zinc-300 mt-3">
          Todo lo que pasó antes del regreso de Doctor Doom, quién vuelve y cuánto falta para el estreno
        </p>
        <span className="inline-block mt-6 bg-green-600 hover:bg-green-700 rounded-full px-6 py-2 font-bold">
          Ver el camino
        </span>
      </Link>
    </section>
    </>
  )
}

export default HomePage
