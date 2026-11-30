import { useLoaderData, Link, useNavigate } from 'react-router';
import { FaArrowLeft, FaTheaterMasks, FaBolt, FaFilm, FaUserSecret, FaEdit, FaTrash } from 'react-icons/fa';
import { toast } from 'react-toastify';
import TeamBadge from '../components/TeamBadge';
import HeroImage from '../components/HeroImage';
import { getHero, getTeams } from '../api';

const HeroPage = ({ deleteHero }) => {
  const { hero, teams } = useLoaderData();
  const team = teams.find((t) => t.id === hero.teamId);
  const navigate = useNavigate();

  const onDeleteClick = async (heroId) => {
    const confirm = window.confirm(`¿Seguro que quieres borrar a ${hero.name}?`);
    if (!confirm) return;

    try {
      await deleteHero(heroId);
      toast.success('Personaje borrado correctamente');
      navigate('/heroes');
    } catch (error) {
      toast.error(error.message);
    }
  };

  return (
    <>
      <section>
        <div className="container m-auto py-6 px-6">
          <Link
            to="/heroes"
            className="text-red-500 hover:text-red-400 flex items-center"
          >
            <FaArrowLeft className="mr-2" /> Volver a Personajes
          </Link>
        </div>
      </section>

      <section className="pb-10 px-6">
        <div className="max-w-2xl m-auto space-y-4">

          {/* Cabecera: escena del personaje con el nombre encima */}
          <div className="relative rounded-2xl overflow-hidden shadow-lg border border-zinc-800">
            <HeroImage hero={hero} team={team} className="w-full aspect-video" />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent"></div>
            <span className="absolute top-4 left-4 bg-black/60 text-sm rounded-full px-3 py-1">
              {team?.name || 'Sin equipo'}
            </span>
            <div className="absolute bottom-0 left-0 right-0 p-6 flex items-end justify-between gap-4">
              <div>
                <h1 className="text-4xl md:text-5xl font-extrabold uppercase drop-shadow-lg">{hero.name}</h1>
                <p className="text-zinc-200 mt-1">
                  <FaUserSecret className="inline mr-1 mb-1" />
                  {hero.realName}
                </p>
              </div>
              <TeamBadge team={team} size="w-24 h-14" />
            </div>
          </div>

          <div className="bg-zinc-900 rounded-xl p-6 border-l-4 border-red-600">
            <h3 className="text-red-500 font-bold uppercase text-sm mb-2">
              <FaTheaterMasks className="inline mr-1 mb-1" /> Interpretado por
            </h3>
            <p className="text-xl font-semibold">{hero.actor}</p>
          </div>

          <div className="bg-zinc-900 rounded-xl p-6 border-l-4 border-red-600">
            <h3 className="text-red-500 font-bold uppercase text-sm mb-2">Historia</h3>
            <p className="text-zinc-300">{hero.description}</p>
          </div>

          <div className="bg-zinc-900 rounded-xl p-6 border-l-4 border-yellow-500">
            <h3 className="text-yellow-500 font-bold uppercase text-sm mb-3">
              <FaBolt className="inline mr-1 mb-1" /> Poderes y habilidades
            </h3>
            <div className="flex flex-wrap gap-2">
              {hero.powers.map((power) => (
                <span key={power} className="bg-zinc-800 border border-zinc-700 rounded-full px-3 py-1 text-sm">
                  {power}
                </span>
              ))}
            </div>
          </div>

          <div className="bg-zinc-900 rounded-xl p-6 border-l-4 border-yellow-500">
            <h3 className="text-yellow-500 font-bold uppercase text-sm mb-3">
              <FaFilm className="inline mr-1 mb-1" /> Películas
            </h3>
            <div className="flex flex-wrap gap-2">
              {hero.movies.map((movie) => (
                <span key={movie} className="bg-yellow-500/10 border border-yellow-500/40 text-yellow-200 rounded-full px-3 py-1 text-sm">
                  {movie}
                </span>
              ))}
            </div>
          </div>

          {/* Administrar */}
          <div className="flex justify-end gap-3 pt-2">
            <Link
              to={`/edit-hero/${hero.id}`}
              className="bg-green-600 hover:bg-green-700 text-white font-bold py-2 px-6 rounded-full"
            >
              <FaEdit className="inline mr-1 mb-1" /> Editar
            </Link>
            <button
              onClick={() => onDeleteClick(hero.id)}
              className="bg-red-600 hover:bg-red-700 text-white font-bold py-2 px-6 rounded-full"
            >
              <FaTrash className="inline mr-1 mb-1" /> Eliminar
            </button>
          </div>
        </div>
      </section>
    </>
  );
};

const heroLoader = async ({ params }) => {
  const [hero, teams] = await Promise.all([getHero(params.id), getTeams()]);
  return { hero, teams };
};

export { HeroPage as default, heroLoader };
