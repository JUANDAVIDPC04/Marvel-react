import { NavLink, useNavigate, useSearchParams } from 'react-router'
import { GiSpiderWeb } from 'react-icons/gi'
import { FaSearch } from 'react-icons/fa'

const Navbar = () => {
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const currentSearch = searchParams.get('search') || ''

  const linkClass = ({ isActive }) =>
    isActive
      ? 'text-white bg-red-600 hover:bg-red-700 rounded-full px-4 py-2'
      : 'text-white hover:bg-zinc-800 rounded-full px-4 py-2'

  const handleSearchSubmit = (e) => {
    e.preventDefault()
    const term = e.target.search.value.trim()

    if (term) {
      navigate(`/heroes?search=${encodeURIComponent(term)}`)
    } else {
      navigate('/heroes')
    }
  }

  return (
    <nav className="bg-zinc-900/95 border-b border-zinc-800 sticky top-0 z-40">
      <div className="mx-auto max-w-7xl px-2 sm:px-6 lg:px-8">
        <div className="flex h-20 items-center justify-between gap-4">

          <NavLink className="flex flex-shrink-0 items-center" to="/">
            <GiSpiderWeb className="text-red-600 text-4xl" />
            <span className="hidden md:block text-white text-2xl font-extrabold ml-2 uppercase">
              Legado Marvel
            </span>
          </NavLink>

          {/* Buscador: manda a /heroes?search=... */}
          <form
            onSubmit={handleSearchSubmit}
            className="hidden md:flex items-center relative flex-1 max-w-xs ml-auto"
          >
            <FaSearch className="absolute left-3 text-zinc-400 text-sm pointer-events-none" />
            <input
              key={currentSearch}
              type="text"
              name="search"
              defaultValue={currentSearch}
              placeholder="Buscar personaje, actor..."
              aria-label="Buscar personajes"
              className="w-full rounded-full bg-zinc-800 text-white pl-9 pr-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-red-600"
            />
          </form>

          <div className="flex space-x-1">
            <NavLink to="/" end className={linkClass}>
                Inicio
            </NavLink>
            <NavLink to="/heroes" className={linkClass}>
                Personajes
            </NavLink>
            <NavLink to="/add-hero" className={linkClass}>
                Agregar
            </NavLink>
            <NavLink
              to="/doomsday"
              className={({ isActive }) =>
                isActive
                  ? 'text-white bg-green-600 hover:bg-green-700 rounded-full px-4 py-2'
                  : 'text-green-400 hover:bg-zinc-800 rounded-full px-4 py-2'}
            >
                Doomsday
            </NavLink>
          </div>
        </div>
      </div>
    </nav>
  )
}

export default Navbar
