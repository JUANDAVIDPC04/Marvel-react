import { Link } from 'react-router'
import { FaExclamationTriangle } from 'react-icons/fa'

const NotFoundPage = () => {
  return (
    <section className="text-center flex flex-col justify-center items-center h-96">
        <FaExclamationTriangle className="text-yellow-400 mb-4 text-6xl"/>
      <h1 className="text-6xl font-bold mb-4">404 Not Found</h1>
      <p className="text-xl mb-5 text-zinc-300">Esta página no existe en este universo</p>
      <Link
        to="/"
        className="text-white bg-red-600 hover:bg-red-700 rounded-full px-4 py-2 mt-4"
        >Volver al Inicio
        </Link>
    </section>
  )
}

export default NotFoundPage
