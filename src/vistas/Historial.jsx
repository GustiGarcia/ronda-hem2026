import { useState } from 'react'

const ETIQUETAS = {
  registrada: 'registrada',
  pendiente_descargo: 'esperando descargo',
  en_revision: 'descargo presentado',
  confirmada: 'confirmada',
  revocada: 'sin efecto',
}

export default function Historial({
  datos,
  esDocente,
  alumnoId,
  setAlumnoId,
  acciones,
}) {
  const [borrador, setBorrador] = useState({})

  const alumno = datos.estudiantes.find((e) => e.id === alumnoId)
  const tarjetas = datos.tarjetas.filter((t) => t.estudianteId === alumnoId)

  const cuenta = (tipo) =>
    tarjetas.filter((t) => t.tipo === tipo && t.estado !== 'revocada').length

  return (
    <>
      <div className="panel p-3 mb-3">
        <div className="d-flex justify-content-between align-items-center flex-wrap gap-2">
          <div>
            <div className="fw-semibold">{alumno.nombre}</div>
            <div className="dato">Legajo de convivencia · {datos.curso}</div>
          </div>
          {esDocente && (
            <select
              className="form-select form-select-sm w-auto"
              value={alumnoId}
              onChange={(e) => setAlumnoId(Number(e.target.value))}
            >
              {datos.estudiantes.map((e) => (
                <option key={e.id} value={e.id}>
                  {e.nombre}
                </option>
              ))}
            </select>
          )}
        </div>

        <div className="d-flex gap-2 mt-3">
          <span className="sello verde">{cuenta('verde')} verdes</span>
          <span className="sello amarilla">{cuenta('amarilla')} amarillas</span>
          <span className="sello roja">{cuenta('roja')} rojas</span>
        </div>
      </div>

      <div className="panel p-3">
        <div className="fw-semibold mb-1">Línea de tiempo</div>
        <p className="dato mb-3">
          Aula y sala en el mismo lugar. El origen queda registrado, el legajo es uno solo.
        </p>

        {tarjetas.length === 0 && (
          <div className="dato">Sin registros. Es una buena noticia.</div>
        )}

        {tarjetas.map((t) => {
          const mensaje = datos.mensajes.find((m) => m.id === t.mensajeId)
          const puedeDescargar =
            !esDocente && t.estado === 'pendiente_descargo'
          const puedeResolver = esDocente && t.estado === 'en_revision'

          return (
            <div key={t.id} className="border-top py-3">
              <div className="d-flex justify-content-between align-items-baseline flex-wrap gap-2">
                <div>
                  <span className={`punto ${t.tipo} me-2`}></span>
                  <span className="fw-semibold">{t.motivo}</span>
                </div>
                <div className="d-flex gap-2">
                  <span className="sello neutro">
                    {t.origen === 'presencial'
                      ? 'aula'
                      : t.origen === 'sistema'
                      ? 'automática'
                      : 'sala'}
                  </span>
                  <span className="sello neutro">{ETIQUETAS[t.estado]}</span>
                  <span className="dato">{t.hora}</span>
                </div>
              </div>

              {mensaje && <div className="cita mt-2">{mensaje.texto}</div>}

              {t.descargo && (
                <div className="mt-2 p-2 rounded" style={{ background: 'var(--superficie)' }}>
                  <div className="dato fw-semibold">Descargo del estudiante</div>
                  <div>{t.descargo}</div>
                </div>
              )}

              {t.resolucion && (
                <div className="dato mt-2">Resolución: {t.resolucion}</div>
              )}

              {puedeDescargar && (
                <div className="mt-2">
                  <textarea
                    className="form-control mb-2"
                    rows={2}
                    placeholder="Contá tu versión antes de que se resuelva."
                    value={borrador[t.id] || ''}
                    onChange={(e) =>
                      setBorrador({ ...borrador, [t.id]: e.target.value })
                    }
                  />
                  <button
                    className="btn btn-sm btn-dark"
                    onClick={() =>
                      acciones.presentarDescargo(t.id, borrador[t.id] || '')
                    }
                  >
                    Presentar descargo
                  </button>
                </div>
              )}

              {puedeResolver && (
                <div className="mt-2 d-flex gap-2">
                  <button
                    className="btn btn-sm btn-outline-danger"
                    onClick={() =>
                      acciones.resolverTarjeta(
                        t.id,
                        'confirmada',
                        'Se sostiene la observación tras leer el descargo.'
                      )
                    }
                  >
                    Confirmar
                  </button>
                  <button
                    className="btn btn-sm btn-outline-success"
                    onClick={() =>
                      acciones.resolverTarjeta(
                        t.id,
                        'revocada',
                        'Se deja sin efecto a partir del descargo.'
                      )
                    }
                  >
                    Dejar sin efecto
                  </button>
                </div>
              )}
            </div>
          )
        })}
      </div>
    </>
  )
}