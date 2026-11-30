const TEAMS_URL = '/api/teams'
const HEROES_URL = '/api/heroes'

// Logo de Avengers: Doomsday (Wikimedia Commons, dominio público)
export const DOOMSDAY_LOGO = 'https://upload.wikimedia.org/wikipedia/commons/c/c4/Avengers_Doomsday_logo.png'

// Traer todos los equipos
export const getTeams = async () => {
  const res = await fetch(TEAMS_URL)
  if (!res.ok) {
    throw new Error('No se pudieron cargar los equipos')
  }
  return res.json()
}

// Traer todos los personajes
export const getHeroes = async () => {
  const res = await fetch(HEROES_URL)
  if (!res.ok) {
    throw new Error('No se pudieron cargar los personajes')
  }
  return res.json()
}

// Traer un personaje por id
export const getHero = async (id) => {
  const res = await fetch(`${HEROES_URL}/${id}`)
  if (!res.ok) {
    throw new Response('Personaje no encontrado', { status: res.status })
  }
  return res.json()
}

// Agregar un personaje
export const addHero = async (newHero) => {
  const res = await fetch(HEROES_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(newHero),
  })
  if (!res.ok) {
    throw new Error('Error al agregar el personaje')
  }
  return res.json()
}

// Actualizar un personaje
export const updateHero = async (hero) => {
  const res = await fetch(`${HEROES_URL}/${hero.id}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(hero),
  })
  if (!res.ok) {
    throw new Error('Error al actualizar el personaje')
  }
  return res.json()
}

// Borrar un personaje
export const deleteHero = async (id) => {
  const res = await fetch(`${HEROES_URL}/${id}`, {
    method: 'DELETE',
  })
  if (!res.ok) {
    throw new Error('Error al borrar el personaje')
  }
}

// Traer los pasos del Camino a Doomsday (ordenados)
export const getDoomsday = async () => {
  const res = await fetch('/api/doomsday')
  if (!res.ok) {
    throw new Error('No se pudo cargar el Camino a Doomsday')
  }
  const data = await res.json()
  return data.sort((a, b) => a.order - b.order)
}

// Loader para la página de agregar (necesita la lista de equipos)
export const teamsLoader = async () => {
  return getTeams()
}

// Convierte "a, b, c" en ["a", "b", "c"]
export const textToList = (text) =>
  text
    .split(',')
    .map((item) => item.trim())
    .filter(Boolean)
