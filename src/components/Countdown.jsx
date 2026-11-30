import { useState, useEffect } from 'react'

// Cuenta regresiva hasta una fecha. Cuando llega, muestra "¡Ya en cines!"
const Countdown = ({ date }) => {
  const [now, setNow] = useState(() => Date.now())

  useEffect(() => {
    const timer = setInterval(() => setNow(Date.now()), 1000)
    return () => clearInterval(timer)
  }, [])

  const diff = new Date(date).getTime() - now

  if (diff <= 0) {
    return <p className="text-3xl font-extrabold text-green-400 uppercase">¡Ya en cines!</p>
  }

  const parts = [
    { label: 'Días', value: Math.floor(diff / 86400000) },
    { label: 'Horas', value: Math.floor(diff / 3600000) % 24 },
    { label: 'Minutos', value: Math.floor(diff / 60000) % 60 },
    { label: 'Segundos', value: Math.floor(diff / 1000) % 60 },
  ]

  return (
    <div className="flex justify-center gap-3">
      {parts.map((part) => (
        <div key={part.label} className="bg-black/60 border border-green-700 rounded-xl w-20 py-3 text-center">
          <div className="text-3xl font-extrabold text-green-400 tabular-nums">
            {String(part.value).padStart(2, '0')}
          </div>
          <div className="text-xs text-zinc-400 uppercase">{part.label}</div>
        </div>
      ))}
    </div>
  )
}

export default Countdown
