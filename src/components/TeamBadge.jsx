// Escudo del equipo: su logo en un recuadro blanco (como el escudo de un club)
const TeamBadge = ({ team, size = 'w-28 h-16' }) => {
  return (
    <div
      className={`${size} rounded-xl bg-white flex items-center justify-center shadow-lg border-4 shrink-0 overflow-hidden p-1.5`}
      style={{ borderColor: team?.color || '#52525b' }}
    >
      {team?.logo ? (
        <img src={team.logo} alt={`Logo de ${team.name}`} className="max-w-full max-h-full object-contain" />
      ) : (
        <span className="text-black font-extrabold">{team?.name?.[0] || '?'}</span>
      )}
    </div>
  )
}

export default TeamBadge
