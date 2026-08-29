import { useState } from 'react'
import { Cruz } from './Iconos'

export default function CierreModal({
  datos,
  usuarioId,
  esDocente,
  nombreDe,
  rolDe,
  modalidadDe,
  acciones,
  subsalaId,
  onCerrar,
}) {
  const [conclusion, setConclusion] = useState('')
  const [cambio, setCambio] = useState('')
  const [pregunta, setPregunta] = useState('')

  const subsala = datos.subsalas.find((s) => s.id === subsalaId)
  if (!subsala) return null

  const cerrada = subsala.estado === 'cerrada'
  const modalidad = modalidadDe(subsala)
  const [preguntaA, preguntaB] = modalidad.cierre
  const vocero = subsala.roles?.vocero
  const miRol = rolDe(usuarioId, subsala.id)
  const sintesis = datos.sintesis.filter((s) => s.subsalaId === subsala.id)
  const yaEscribi = sintesis.some((s) => s.estudianteId === usuarioId)
  const participantes = subsala.integrantes.length
  const completadas = sintesis.length

  return (
    <div className="fondo-modal" onClick={onCerrar}>
      <div className="caja-modal" onClick={(e) => e.stopPropagation()}>
        <div className="d-flex align-items-baseline justify-content-between gap-2">
          <span className="eyebrow">Cierre de {subsala.nombre}</span>
          <button className="accion" onClick={onCerrar} aria-label="Cerrar">
            <Cruz tamanio={14} />
          </button>
        </div>

        <p className="dato mt-2">
          Lo que no cierra queda en el aire.
          {vocero && ` El vocero, ${nombreDe(vocero)}, presenta la conclusión al curso.`}
        </p>

        {esDocente && !cerrada && (
          <div className="panel p-3 mt-3">
            <div className="eyebrow mb-2">Cerrar {subsala.nombre}</div>
            <textarea
              className="form-control mb-2"
              rows={2}
              placeholder={`Conclusión de la docente sobre ${modalidad.unidad === 'Sala' ? 'la sala' : `el ${modalidad.unidad.toLowerCase()}`}.`}
              value={conclusion}
              onChange={(e) => setConclusion(e.target.value)}
            />
            <button
              className="btn btn-acento"
              onClick={() => acciones.cerrarSubsala(subsala.id, conclusion)}
            >
              Cerrar y pedir {modalidad.aporte}
            </button>
          </div>
        )}

        {cerrada && !esDocente && !yaEscribi && (
          <div className="panel p-3 mt-3">
            <div className="eyebrow mb-2">Tu {modalidad.aporte}</div>

            {miRol && (
              <div className="dato mb-2">
                Cerrás como <span className="marbete marbete-neutro">{miRol.nombre}</span>{' '}
                — {miRol.desc}.
              </div>
            )}

            <div className="field mb-2">
              <label htmlFor="cierre-cambio">{preguntaA}</label>
              <textarea
                id="cierre-cambio"
                className="form-control"
                rows={2}
                value={cambio}
                onChange={(e) => setCambio(e.target.value)}
              />
            </div>

            <div className="field mb-2">
              <label htmlFor="cierre-pregunta">{preguntaB}</label>
              <textarea
                id="cierre-pregunta"
                className="form-control"
                rows={2}
                value={pregunta}
                onChange={(e) => setPregunta(e.target.value)}
              />
            </div>

            <button
              className="btn btn-acento"
              onClick={() => {
                acciones.guardarSintesis(subsala.id, usuarioId, cambio, pregunta)
                setCambio('')
                setPregunta('')
              }}
            >
              Enviar {modalidad.aporte}
            </button>
          </div>
        )}

        <div className="d-flex justify-content-between align-items-baseline gap-2 mt-4 mb-2">
          <span className="eyebrow">
            {modalidad.aporte} de {participantes === 1 ? 'la persona' : 'quienes participan'}
          </span>
          <span className="titular" style={{ fontSize: 12 }}>
            {completadas} de {participantes}
          </span>
        </div>

        {cerrada && subsala.conclusion && (
          <div className="panel p-3 mb-2">
            <div className="eyebrow">Conclusión de la docente</div>
            <div className="mt-1">{subsala.conclusion}</div>
          </div>
        )}

        {sintesis.length === 0 && (
          <div className="panel p-3 dato">
            {cerrada
              ? `Todavía no hay ${modalidad.aporte} cargada.`
              : `Sigue abierto. El cierre de cada uno se pide al cerrarlo.`}
          </div>
        )}

        {sintesis.map((s) => (
          <div key={s.estudianteId} className="regla-fina py-3">
            <div className="d-flex align-items-baseline gap-2">
              <span className="titular" style={{ fontSize: 14 }}>
                {nombreDe(s.estudianteId)}
              </span>
              {rolDe(s.estudianteId, subsala.id) && (
                <span className="marbete marbete-neutro">
                  {rolDe(s.estudianteId, subsala.id).nombre}
                </span>
              )}
            </div>
            <div className="mt-1">
              <span className="dato">{preguntaA} </span>
              {s.cambio || '—'}
            </div>
            <div className="mt-1">
              <span className="dato">{preguntaB} </span>
              {s.pregunta || '—'}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
