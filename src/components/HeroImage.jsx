import { useState } from 'react'

// Imagen del personaje. Si el archivo no existe, muestra un fondo
// con el color del equipo y el nombre, en vez de una imagen rota.
// Con small = true (miniaturas) muestra solo la inicial.
const HeroImage = ({ hero, team, className = '', small = false }) => {
  const [failedSrc, setFailedSrc] = useState('')
  const color = team?.color || '#52525b'

  if (!hero.image || failedSrc === hero.image) {
    return (
      <div
        className={`${className} flex items-center justify-center`}
        style={{ background: `linear-gradient(135deg, ${color}, #18181b)` }}
      >
        <span className="text-white/90 font-extrabold uppercase text-center px-2 drop-shadow">
          {small ? hero.name[0] : hero.name}
        </span>
      </div>
    )
  }

  return (
    <img
      src={hero.image}
      alt={hero.name}
      loading="lazy"
      decoding="async"
      onError={() => setFailedSrc(hero.image)}
      className={`${className} object-cover object-top`}
    />
  )
}

export default HeroImage
