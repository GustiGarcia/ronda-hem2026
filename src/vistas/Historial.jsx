import { useState } from 'react'
import { iniciales } from '../utiles'

const ETIQUETAS = {
  registrada: 'registrada',
  pendiente_descargo: 'esperando descargo',
  en_revision: 'descargo presentado',
  confirmada: 'confirmada',
  revocada: 'sin efecto',
}

const ORIGENES = {
  presencial: 'aula',
  sistema: 'automática',
  virtual: 'sala',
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
      <div className="d-flex align-items-center gap-3">
        <span className="avatar" style={{ width: 44, height: 44, fontSize: 15 }}>
          {iniciales(alumno.nombre)}
        </span>
        <div className="flex-fill">
          <h2 className="titular" style={{ fontSize: 27 }}>
            {alumno.nombre}
          </h2>
          <div className="dato mt-1">Legajo de convivencia · {datos.curso}</div>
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

      <div className="d-flex flex-wrap gap-2 mt-3">
        <span className="sello verde">{cuenta('verde')} reconocimientos</span>
        <span className="sello amarilla">{cuenta('amarilla')} atenciones</span>
        <span className="sello roja">{cuenta('roja')} faltas</span>
      </div>

      <div className="eyebrow mt-4">Línea de tiempo</div>
      <p className="dato mt-1">
        Aula y sala en el mismo lugar. El origen queda registrado, el legajo es uno solo.
      </p>

      {tarjetas.length === 0 && (
        <div className="panel p-3 dato">Sin registros. Es una buena noticia.</div>
      )}

      {tarjetas.map((t) => {
        const mensaje = datos.mensajes.find((m) => m.id === t.mensajeId)
        const puedeDescargar = !esDocente && t.estado === 'pendiente_descargo'
        const puedeResolver = esDocente && t.estado === 'en_revision'

        return (
          <div key={t.id} className="regla-fina py-3">
            <div className="d-flex justify-content-between align-items-baseline flex-wrap gap-2">
              <div className="d-flex align-items-center gap-2">
                <span className={`punto ${t.tipo}`}></span>
                <span className="titular" style={{ fontSize: 14 }}>
                  {t.motivo}
                </span>
              </div>
              <div className="d-flex align-items-center gap-2">
                <span className="sello neutro">{ORIGENES[t.origen] || t.origen}</span>
                <span className="sello neutro">{ETIQUETAS[t.estado]}</span>
                <span className="dato" style={{ fontSize: 11 }}>
                  {t.hora}
                </span>
              </div>
            </div>

            {mensaje && <div className="cita">“{mensaje.texto}”</div>}

            {t.nota && <div className="dato mt-2">{t.nota}</div>}

            {t.notifica?.length > 0 && (
              <div className="dato mt-2" style={{ fontSize: 11 }}>
                Notificado a: {t.notifica.join(' · ')}
              </div>
            )}

            {t.descargo && (
              <div className="panel p-2 mt-2">
                <div className="eyebrow">Descargo del estudiante</div>
                <div className="mt-1">{t.descargo}</div>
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
                  className="btn btn-tinta"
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
                  className="btn btn-outline-danger"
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
                  className="btn btn-outline-success"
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
    </>
  )
}
