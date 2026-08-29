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

export const Usuario = (p) => (
  <Trazo {...p}>
    <path d="M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8z" />
    <path d="M4 21c1.2-4 4.2-6 8-6s6.8 2 8 6" />
  </Trazo>
)

export const Libro = (p) => (
  <Trazo {...p}>
    <path d="M4 5h7a3 3 0 0 1 3 3v12a3 3 0 0 0-3-2H4z" />
    <path d="M20 5h-7a3 3 0 0 0-3 3v12a3 3 0 0 1 3-2h7z" />
  </Trazo>
)

export const Qr = (p) => (
  <Trazo {...p}>
    <path d="M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4z" />
    <path d="M14 14h2v2h-2zM18 14h2v2h-2zM14 18h2v2h-2zM18 18h2v2h-2z" />
  </Trazo>
)

export const Enlace = (p) => (
  <Trazo {...p}>
    <path d="M9 15l6-6" />
    <path d="M11 6l1-1a4 4 0 0 1 6 6l-1 1" />
    <path d="M13 18l-1 1a4 4 0 0 1-6-6l1-1" />
  </Trazo>
)

export const Salir = (p) => (
  <Trazo {...p}>
    <path d="M9 21H5a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h4" />
    <path d="M16 17l5-5-5-5" />
    <path d="M21 12H9" />
  </Trazo>
)

export const Subir = (p) => (
  <Trazo {...p}>
    <path d="M12 16V4M12 4l-4 4M12 4l4 4" />
    <path d="M4 16v3a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-3" />
  </Trazo>
)
