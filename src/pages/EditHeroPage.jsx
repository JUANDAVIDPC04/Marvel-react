import { useState } from 'react'
import { useParams, useLoaderData, useNavigate } from 'react-router'
import { toast } from 'react-toastify';
import { textToList } from '../api';

const EditHeroPage = ({ updateHeroSubmit }) => {
  const { hero, teams } = useLoaderData();
  const navigate = useNavigate();
  const { id } = useParams();

  const [name, setName] = useState(hero.name);
  const [realName, setRealName] = useState(hero.realName);
  const [teamId, setTeamId] = useState(hero.teamId);
  const [actor, setActor] = useState(hero.actor);
  const [image, setImage] = useState(hero.image || '');
  const [description, setDescription] = useState(hero.description);
  const [powers, setPowers] = useState(hero.powers.join(', '));
  const [movies, setMovies] = useState(hero.movies.join(', '));

  const submitForm = async (e) => {
    e.preventDefault();
    const updatedHero = {
      id,
      teamId,
      name,
      realName,
      actor,
      image,
      description,
      powers: textToList(powers),
      movies: textToList(movies),
    };

    try {
      await updateHeroSubmit(updatedHero);
      toast.success('Personaje actualizado correctamente');
      navigate(`/heroes/${id}`);
    } catch (error) {
      toast.error(error.message);
    }
  }

  return (
    <section className="px-4">
      <div className="container m-auto max-w-2xl py-16">
        <div className="bg-zinc-900 px-6 py-8 mb-4 shadow-lg rounded-xl border border-zinc-800">
          <form onSubmit={submitForm}>
            <h2 className="text-3xl text-center font-bold mb-6 uppercase">Editar Personaje</h2>

            <div className="mb-4">
              <label htmlFor="teamId" className="block text-zinc-300 font-bold mb-2">Equipo</label>
              <select
                id="teamId"
                name="teamId"
                className="bg-zinc-800 border border-zinc-700 rounded w-full py-2 px-3"
                required
                value={teamId}
                onChange={(e) => setTeamId(e.target.value)}
              >
                {teams.map((team) => (
                  <option key={team.id} value={team.id}>{team.name}</option>
                ))}
              </select>
            </div>

            <div className="mb-4">
              <label htmlFor="name" className="block text-zinc-300 font-bold mb-2">Nombre del Personaje</label>
              <input
                type="text"
                id="name"
                name="name"
                className="bg-zinc-800 border border-zinc-700 rounded w-full py-2 px-3"
                placeholder="ej. Doctor Strange"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>

            <div className="mb-4">
              <label htmlFor="realName" className="block text-zinc-300 font-bold mb-2">Nombre Real</label>
              <input
                type="text"
                id="realName"
                name="realName"
                className="bg-zinc-800 border border-zinc-700 rounded w-full py-2 px-3"
                placeholder="ej. Stephen Strange"
                required
                value={realName}
                onChange={(e) => setRealName(e.target.value)}
              />
            </div>

            <div className="mb-4">
              <label htmlFor="actor" className="block text-zinc-300 font-bold mb-2">Actor</label>
              <input
                type="text"
                id="actor"
                name="actor"
                className="bg-zinc-800 border border-zinc-700 rounded w-full py-2 px-3"
                placeholder="ej. Benedict Cumberbatch"
                required
                value={actor}
                onChange={(e) => setActor(e.target.value)}
              />
            </div>

            <div className="mb-4">
              <label htmlFor="image" className="block text-zinc-300 font-bold mb-2">URL de la Imagen</label>
              <input
                type="text"
                id="image"
                name="image"
                className="bg-zinc-800 border border-zinc-700 rounded w-full py-2 px-3"
                placeholder="/personajes/46.webp o https://..."
                value={image}
                onChange={(e) => setImage(e.target.value)}
              />
            </div>

            <div className="mb-4">
              <label htmlFor="description" className="block text-zinc-300 font-bold mb-2">Historia</label>
              <textarea
                id="description"
                name="description"
                className="bg-zinc-800 border border-zinc-700 rounded w-full py-2 px-3"
                rows="4"
                placeholder="¿Quién es y qué hace?"
                required
                value={description}
                onChange={(e) => setDescription(e.target.value)}
              ></textarea>
            </div>

            <div className="mb-4">
              <label htmlFor="powers" className="block text-zinc-300 font-bold mb-2">Poderes</label>
              <input
                type="text"
                id="powers"
                name="powers"
                className="bg-zinc-800 border border-zinc-700 rounded w-full py-2 px-3"
                placeholder="Separados por coma: Magia, Portales, Capa de levitación"
                required
                value={powers}
                onChange={(e) => setPowers(e.target.value)}
              />
            </div>

            <div className="mb-6">
              <label htmlFor="movies" className="block text-zinc-300 font-bold mb-2">Películas</label>
              <input
                type="text"
                id="movies"
                name="movies"
                className="bg-zinc-800 border border-zinc-700 rounded w-full py-2 px-3"
                placeholder="Separadas por coma: Doctor Strange (2016), Avengers: Infinity War (2018)"
                value={movies}
                onChange={(e) => setMovies(e.target.value)}
              />
            </div>

            <div>
              <button
                className="bg-red-600 hover:bg-red-700 text-white font-bold py-2 px-4 rounded-full w-full focus:outline-none focus:shadow-outline"
                type="submit"
              >
                Guardar Cambios
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  )
}

export default EditHeroPage
