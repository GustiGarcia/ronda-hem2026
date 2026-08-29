/* El círculo abre hacia arriba a la derecha: la ronda que deja entrar a alguien
   más. Trazo 2,4 sobre caja de 16 · apertura de 9 sobre 39 · nunca se cierra
   ni se rellena. Por debajo de 18 px va solo la marca, sin la palabra. */

export function Circulo({ tamanio = 16, color = 'var(--color-accent)' }) {
  return (
    <svg width={tamanio} height={tamanio} viewBox="0 0 16 16" aria-hidden="true">
      <circle
        cx="8"
        cy="8"
        r="6.2"
        fill="none"
        stroke={color}
        strokeWidth="2.4"
        strokeDasharray="30 9"
        transform="rotate(-58 8 8)"
      />
    </svg>
  )
}

export default function Marca({ tamanio = 17, soloCirculo = false, color }) {
  if (soloCirculo) return <Circulo tamanio={tamanio} color={color} />

  return (
    <span className="marca" style={{ fontSize: tamanio }}>
      <Circulo tamanio={Math.round(tamanio * 0.94)} color={color} />
      Ronda
    </span>
  )
}
