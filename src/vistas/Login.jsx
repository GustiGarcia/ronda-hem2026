import Marca from '../componentes/Marca'
import { Usuario, Libro } from '../componentes/Iconos'

export default function Login({ onElegirRol }) {
  return (
    <div
      className="d-flex flex-column align-items-center justify-content-center"
      style={{ minHeight: '90vh' }}
    >
      <Marca tamanio={30} />
      <p className="dato mt-2 mb-5 text-center">
        Elegí cómo entrás a la ronda de hoy.
      </p>

      <div className="d-flex flex-column flex-sm-row gap-3" style={{ width: '100%', maxWidth: 480 }}>
        <button
          className="panel p-4 flex-fill d-flex flex-column align-items-center gap-2"
          style={{ cursor: 'pointer', border: '2px solid var(--tinta)' }}
          onClick={() => onElegirRol('docente')}
        >
          <Libro tamanio={30} color="var(--acento)" />
          <span className="titular" style={{ fontSize: 18 }}>
            Docente
          </span>
          <span className="dato text-center">Gestioná tus cursos y armá grupos</span>
        </button>

        <button
          className="panel p-4 flex-fill d-flex flex-column align-items-center gap-2"
          style={{ cursor: 'pointer', border: '2px solid var(--tinta)' }}
          onClick={() => onElegirRol('estudiante')}
        >
          <Usuario tamanio={30} color="var(--acento)" />
          <span className="titular" style={{ fontSize: 18 }}>
            Estudiante
          </span>
          <span className="dato text-center">Sumate a la sala de tu curso</span>
        </button>
      </div>
    </div>
  )
}
