import Marca from '../componentes/Marca'
import { Usuario, Libro } from '../componentes/Iconos'

export default function DashboardEstudiante({ cursos, nombreAlumno, onEntrarCurso, onVerPerfil }) {
  return (
    <>
      <header
        className="d-flex align-items-center justify-content-between gap-2"
        style={{ borderBottom: '2px solid var(--tinta)', paddingTop: 14, paddingBottom: 14 }}
      >
        <Marca tamanio={19} />
        <button
          className="accion d-flex align-items-center gap-2"
          onClick={onVerPerfil}
        >
          <Usuario tamanio={16} />
          {nombreAlumno}
        </button>
      </header>

      <div className="pt-3">
        <h1 className="titular" style={{ fontSize: 27 }}>
          Mis cursos
        </h1>
        <p className="dato mt-1">Entrá a la sala en la que te están esperando.</p>
      </div>

      <div className="row g-3 pt-2">
        {cursos.map((c) => (
          <div className="col-12 col-sm-6" key={c.id}>
            <button
              className="panel p-3 w-100 text-start"
              style={{ cursor: 'pointer' }}
              onClick={() => onEntrarCurso(c)}
            >
              <div className="d-flex align-items-start justify-content-between gap-2">
                <Libro tamanio={20} color="var(--acento)" />
                {c.activo && <span className="sello verde">sala abierta</span>}
              </div>
              <div className="titular mt-2" style={{ fontSize: 16 }}>
                {c.nombre}
              </div>
              <div className="dato mt-1">{c.curso}</div>
            </button>
          </div>
        ))}
      </div>
    </>
  )
}
