import { Usuario, Cruz, Salir } from './Iconos'

export default function Perfil({ rol, datos, usuarioId, nombreDe, onCerrar, onSalir }) {
  const esDocente = rol === 'docente'

  return (
    <div className="fondo-modal" onClick={onCerrar}>
      <div className="caja-modal" onClick={(e) => e.stopPropagation()}>
        <div className="d-flex align-items-baseline justify-content-between gap-2">
          <span className="eyebrow">Perfil</span>
          <button className="accion" onClick={onCerrar} aria-label="Cerrar">
            <Cruz tamanio={14} />
          </button>
        </div>

        <div className="d-flex align-items-center gap-3 mt-3">
          <div
            className="d-flex align-items-center justify-content-center"
            style={{ width: 52, height: 52, border: '2px solid var(--tinta)' }}
          >
            <Usuario tamanio={26} />
          </div>
          <div>
            <div className="titular" style={{ fontSize: 18 }}>
              {esDocente ? datos.docente.nombre : nombreDe(usuarioId)}
            </div>
            <div className="dato mt-1">{esDocente ? 'Docente' : 'Estudiante'}</div>
          </div>
        </div>

        <div className="mt-3" style={{ borderTop: '1px solid var(--borde)', paddingTop: 12 }}>
          <div className="dato">{datos.escuela}</div>
          <div className="dato mt-1">
            {datos.catedra} · {datos.curso}
          </div>
          {esDocente ? (
            <div className="dato mt-1">Dicta 3 cursos este ciclo lectivo.</div>
          ) : (
            <div className="dato mt-1">
              {datos.tarjetas.filter((t) => t.estudianteId === usuarioId).length} registros en tu legajo.
            </div>
          )}
        </div>

        <button
          className="accion d-flex align-items-center gap-2 mt-3"
          onClick={onSalir}
        >
          <Salir tamanio={14} />
          Cerrar sesión
        </button>
      </div>
    </div>
  )
}
