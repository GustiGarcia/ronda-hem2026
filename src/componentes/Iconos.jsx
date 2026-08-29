/* Íconos al modo Lucide: trazo 2, remates cuadrados, sin relleno. Heredan el
   color del contexto salvo que se les pase uno. */

function Trazo({ tamanio = 16, ancho = 2, color = 'currentColor', children }) {
  return (
    <svg
      width={tamanio}
      height={tamanio}
      viewBox="0 0 24 24"
      fill="none"
      stroke={color}
      strokeWidth={ancho}
      strokeLinecap="square"
      aria-hidden="true"
    >
      {children}
    </svg>
  )
}

export const Bandera = (p) => (
  <Trazo {...p}>
    <path d="M4 21V4h10l-1.5 4H20l-1.5 5H8" />
  </Trazo>
)

export const Mas = (p) => (
  <Trazo ancho={2.6} {...p}>
    <path d="M12 5v14M5 12h14" />
  </Trazo>
)

export const Cruz = (p) => (
  <Trazo ancho={2.6} {...p}>
    <path d="M5 5l14 14M19 5L5 19" />
  </Trazo>
)

export const Sortear = (p) => (
  <Trazo {...p}>
    <path d="M4 5v6h6M20 19v-6h-6" />
    <path d="M19 9a7 7 0 0 0-13-2M5 15a7 7 0 0 0 13 2" />
  </Trazo>
)

export const Tilde = (p) => (
  <Trazo ancho={2.4} {...p}>
    <path d="M4 13l5 5L20 6" />
  </Trazo>
)

export const Volver = (p) => (
  <Trazo ancho={2.2} {...p}>
    <path d="M20 12H5l5-5M5 12l5 5" />
  </Trazo>
)

export const Archivo = (p) => (
  <Trazo {...p}>
    <path d="M14 3H6v18h12V7z" />
    <path d="M14 3v4h4" />
  </Trazo>
)
