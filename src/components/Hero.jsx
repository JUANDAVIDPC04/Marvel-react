const Hero = ({titulo="Bienvenido al Universo Marvel",
    subtitulo= "Vengadores, X-Men, Guardianes de la Galaxia y el Spider-Man de Tobey Maguire en un solo lugar"}) => {
  return (
     <section className="bg-gradient-to-b from-red-900 to-zinc-950 py-20 mb-4">
      <div
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center">
        <div className="text-center">
          <p className="text-red-400 uppercase tracking-widest font-bold text-sm mb-2">
            Equipos y personajes
          </p>
          <h1 className="text-4xl font-extrabold text-white sm:text-5xl md:text-6xl uppercase">
            {titulo}
          </h1>
          <p className="my-4 text-xl text-zinc-300">
            {subtitulo}
          </p>
        </div>
      </div>
    </section>
  )
}

export default Hero
