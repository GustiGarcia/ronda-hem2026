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

  const subsala = datos.subsalas.find((s) => s.id === subsalaId)
  const cerrada = subsala.estado === 'cerrada'
  const sintesis = datos.sintesis.filter((s) => s.subsalaId === subsalaId)
  const yaEscribi = sintesis.some((s) => s.estudianteId === usuarioId)

  const participantes = subsala.integrantes.length
  const completadas = sintesis.length

  return (
    <>
      <div className="panel p-3 mb-3">
        <div className="fw-semibold mb-1">Cierre del hilo</div>
        <p className="dato mb-3">
          Un foro que no cierra deja la idea en el aire. Acá el hilo termina con lo
          que cada uno se lleva y con la pregunta que le queda abierta.
        </p>

        <div className="d-flex flex-wrap gap-2">
          {datos.subsalas.map((s) => (
            <button
              key={s.id}
              className={`btn btn-sm ${
                s.id === subsalaId ? 'btn-secondary' : 'btn-outline-secondary'
              }`}
              onClick={() => setSubsalaId(s.id)}
            >
              {s.nombre}
              {s.estado === 'cerrada' && ' ✓'}
            </button>
          ))}
        </div>
      </div>

      {esDocente && !cerrada && (
        <div className="panel p-3 mb-3">
          <div className="fw-semibold mb-2">Cerrar {subsala.nombre}</div>
          <textarea
            className="form-control mb-2"
            rows={2}
            placeholder="Conclusión de la docente sobre lo que se discutió."
            value={conclusion}
            onChange={(e) => setConclusion(e.target.value)}
          />
          <button
            className="btn btn-dark"
            onClick={() => acciones.cerrarSubsala(subsalaId, conclusion)}
          >
            Cerrar y pedir síntesis
          </button>
        </div>
      )}

      {cerrada && !esDocente && !yaEscribi && (
        <div className="panel p-3 mb-3">
          <div className="fw-semibold mb-2">Tu síntesis</div>
          <label className="dato">
            ¿Qué idea de un compañero te hizo cambiar algo?
          </label>
          <textarea
            className="form-control mb-2"
            rows={2}
            value={cambio}
            onChange={(e) => setCambio(e.target.value)}
          />
          <label className="dato">¿Qué pregunta te queda abierta?</label>
          <textarea
            className="form-control mb-2"
            rows={2}
            value={pregunta}
            onChange={(e) => setPregunta(e.target.value)}
          />
          <button
            className="btn btn-dark"
            onClick={() => {
              acciones.guardarSintesis(subsalaId, usuarioId, cambio, pregunta)
              setCambio('')
              setPregunta('')
            }}
          >
            Enviar síntesis
          </button>
        </div>
      )}

      <div className="panel p-3">
        <div className="d-flex justify-content-between align-items-baseline mb-2">
          <span className="fw-semibold">Síntesis del grupo</span>
          <span className="dato">
            {completadas} de {participantes}
          </span>
        </div>

        {cerrada && subsala.conclusion && (
          <div className="alert alert-light border">
            <div className="dato fw-semibold">Conclusión de la docente</div>
            <div>{subsala.conclusion}</div>
          </div>
        )}

        {sintesis.length === 0 && (
          <div className="dato">
            {cerrada
              ? 'Todavía no hay síntesis cargadas.'
              : 'El hilo sigue abierto. La síntesis se pide al cerrarlo.'}
          </div>
        )}

        {sintesis.map((s) => (
          <div key={s.estudianteId} className="border-top py-2">
            <div className="fw-semibold">{nombreDe(s.estudianteId)}</div>
            <div>
              <span className="dato">Cambió de idea con: </span>
              {s.cambio || '—'}
            </div>
            <div>
              <span className="dato">Le queda abierto: </span>
              {s.pregunta || '—'}
            </div>
          </div>
        ))}
      </div>
    </>
  )
}