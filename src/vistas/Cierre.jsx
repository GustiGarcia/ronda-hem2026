import { useState } from 'react'

export default function Cierre({
  datos,
  usuarioId,
  esDocente,
  nombreDe,
  acciones,
  subsalaId,
  setSubsalaId,
}) {
  const [conclusion, setConclusion] = useState('')
  const [cambio, setCambio] = useState('')
  const [pregunta, setPregunta] = useState('')

  const subsala = datos.subsalas.find((s) => s.id === subsalaId) || datos.subsalas[0]
  const cerrada = subsala.estado === 'cerrada'
  const sintesis = datos.sintesis.filter((s) => s.subsalaId === subsala.id)
  const yaEscribi = sintesis.some((s) => s.estudianteId === usuarioId)

  const participantes = subsala.integrantes.length
  const completadas = sintesis.length

  return (
    <>
      <h2 className="titular" style={{ fontSize: 27 }}>
        Cierre del hilo
      </h2>
      <p className="dato mt-2">
        Un foro que no cierra deja la idea en el aire. Acá el hilo termina con lo
        que cada uno se lleva y con la pregunta que le queda abierta.
      </p>

      <div className="d-flex flex-wrap gap-2">
        {datos.subsalas.map((s) => (
          <button
            key={s.id}
            className={`chip ${s.id === subsala.id ? 'activo' : ''}`}
            onClick={() => setSubsalaId(s.id)}
          >
            {s.nombre}
            {s.estado === 'cerrada' && ' ✓'}
          </button>
        ))}
      </div>

      {esDocente && !cerrada && (
        <div className="panel p-3 mt-3">
          <div className="eyebrow mb-2">Cerrar {subsala.nombre}</div>
          <textarea
            className="form-control mb-2"
            rows={2}
            placeholder="Conclusión de la docente sobre lo que se discutió."
            value={conclusion}
            onChange={(e) => setConclusion(e.target.value)}
          />
          <button
            className="btn btn-acento"
            onClick={() => acciones.cerrarSubsala(subsala.id, conclusion)}
          >
            Cerrar y pedir síntesis
          </button>
        </div>
      )}

      {cerrada && !esDocente && !yaEscribi && (
        <div className="panel p-3 mt-3">
          <div className="eyebrow mb-2">Tu síntesis</div>

          <div className="field mb-2">
            <label htmlFor="cierre-cambio">
              ¿Qué idea de un compañero te hizo cambiar algo?
            </label>
            <textarea
              id="cierre-cambio"
              className="form-control"
              rows={2}
              value={cambio}
              onChange={(e) => setCambio(e.target.value)}
            />
          </div>

          <div className="field mb-2">
            <label htmlFor="cierre-pregunta">¿Qué pregunta te queda abierta?</label>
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
            Enviar síntesis
          </button>
        </div>
      )}

      <div className="d-flex justify-content-between align-items-baseline gap-2 mt-4 mb-2">
        <span className="eyebrow">Síntesis del grupo</span>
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
            ? 'Todavía no hay síntesis cargadas.'
            : 'El hilo sigue abierto. La síntesis se pide al cerrarlo.'}
        </div>
      )}

      {sintesis.map((s) => (
        <div key={s.estudianteId} className="regla-fina py-3">
          <div className="titular" style={{ fontSize: 14 }}>
            {nombreDe(s.estudianteId)}
          </div>
          <div className="mt-1">
            <span className="dato">Cambió de idea con: </span>
            {s.cambio || '—'}
          </div>
          <div className="mt-1">
            <span className="dato">Le queda abierto: </span>
            {s.pregunta || '—'}
          </div>
        </div>
      ))}
    </>
  )
}
