import { useState } from 'react'

export default function Sala({
  datos,
  usuarioId,
  esDocente,
  nombreDe,
  acciones,
  subsalaId,
  setSubsalaId,
}) {
  const [texto, setTexto] = useState('')
  const [respondeA, setRespondeA] = useState(null)
  const [modal, setModal] = useState(null)

  const subsala = datos.subsalas.find((s) => s.id === subsalaId) || datos.subsalas[0]
  const mensajes = datos.mensajes.filter((m) => m.subsalaId === subsala.id)
  const cerrada = subsala.estado === 'cerrada'

  const misSalas = esDocente
    ? datos.subsalas
    : datos.subsalas.filter((s) => s.integrantes.includes(usuarioId))

  function enviar() {
    acciones.enviarMensaje(texto, respondeA)
    setTexto('')
    setRespondeA(null)
  }

  return (
    <>
      <div className="panel p-3 mb-4">
        <div className="eyebrow">Consigna fijada</div>
        <div className="fw-bold">{datos.consigna.titulo}</div>
        <div className="dato">{datos.consigna.detalle}</div>
      </div>

      <div className="d-flex flex-wrap gap-2 mb-3">
        {misSalas.map((s) => (
          <button
            key={s.id}
            className={`btn btn-sm ${
              s.id === subsala.id ? 'btn-tinta' : 'btn-outline-secondary'
            }`}
            onClick={() => setSubsalaId(s.id)}
          >
            {s.nombre} · {s.integrantes.length}
            {s.estado === 'cerrada' && ' ✓'}
          </button>
        ))}
      </div>

      <div className="d-flex justify-content-between align-items-start mb-2">
        <div>
          <div className="fw-bold">{subsala.nombre}</div>
          <div className="dato">{subsala.pregunta}</div>
        </div>
        {cerrada && <span className="sello verde">cerrada con síntesis</span>}
      </div>

      <div className="panel px-3 mb-3">
        {mensajes.map((m) => {
          const citado = datos.mensajes.find((x) => x.id === m.respondeA)

          // El estudiante ve el sello solo sobre su propio mensaje.
          const visibles = datos.tarjetas.filter(
            (t) =>
              t.mensajeId === m.id &&
              (esDocente || m.autorId === usuarioId)
          )

          return (
            <div
              key={m.id}
              className={`mensaje ${m.respondeA ? 'respuesta' : ''}`}
            >
              {citado && (
                <div className="cita">
                  responde a {nombreDe(citado.autorId)}: {citado.texto.slice(0, 60)}…
                </div>
              )}

              <div className="d-flex justify-content-between align-items-baseline">
                <span className="fw-bold">
                  {nombreDe(m.autorId)}
                  {m.autorId === 0 && <span className="dato fw-normal"> · docente</span>}
                </span>
                <span className="dato">{m.hora}</span>
              </div>

              <div className={m.sistema ? 'dato fst-italic' : ''}>{m.texto}</div>

              <div className="d-flex align-items-center gap-3 mt-2 flex-wrap">
                {visibles.map((t) => (
                  <span key={t.id} className={`sello ${t.tipo}`}>
                    <span className={`punto ${t.tipo}`}></span>
                    {t.motivo}
                  </span>
                ))}

                {!cerrada && (
                  <button className="accion" onClick={() => setRespondeA(m.id)}>
                    Responder
                  </button>
                )}

                {esDocente && m.autorId !== 0 && !cerrada && (
                  <button className="accion" onClick={() => setModal(m)}>
                    Observar
                  </button>
                )}
              </div>
            </div>
          )
        })}

        {cerrada && subsala.conclusion && (
          <div className="py-3">
            <div className="eyebrow">Conclusión de la docente</div>
            <div>{subsala.conclusion}</div>
          </div>
        )}
      </div>

      {!cerrada && (
        <div>
          {respondeA && (
            <div className="dato mb-1">
              Respondiendo a{' '}
              {nombreDe(datos.mensajes.find((m) => m.id === respondeA).autorId)}{' '}
              <button className="accion ms-2" onClick={() => setRespondeA(null)}>
                cancelar
              </button>
            </div>
          )}
          <div className="d-flex gap-2">
            <input
              className="form-control"
              placeholder="Escribí en la ronda…"
              value={texto}
              onChange={(e) => setTexto(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && enviar()}
            />
            <button className="btn btn-tinta px-4" onClick={enviar}>
              Enviar
            </button>
          </div>
        </div>
      )}

      {modal && (
        <ModalObservacion
          mensaje={modal}
          datos={datos}
          nombreDe={nombreDe}
          cerrar={() => setModal(null)}
          registrar={acciones.darTarjeta}
        />
      )}
    </>
  )
}

function ModalObservacion({ mensaje, datos, nombreDe, cerrar, registrar }) {
  const [faltaId, setFaltaId] = useState(null)
  const [nota, setNota] = useState('')
  const [notifica, setNotifica] = useState(['estudiante'])

  const falta = datos.faltas.find((f) => f.id === faltaId)

  const alternar = (quien) =>
    setNotifica((n) =>
      n.includes(quien) ? n.filter((x) => x !== quien) : [...n, quien]
    )

  return (
    <div className="fondo-modal" onClick={cerrar}>
      <div className="caja-modal" onClick={(e) => e.stopPropagation()}>
        <div className="eyebrow">Registrar observación</div>
        <div className="fs-5 fw-bold mb-1">{nombreDe(mensaje.autorId)}</div>
        <div className="cita mb-3">{mensaje.texto}</div>

        <div className="eyebrow mb-2">Tipo de registro</div>
        <div className="d-flex flex-column gap-2 mb-3">
          {['verde', 'amarilla', 'roja'].map((tipo) => (
            <div key={tipo}>
              <div className="d-flex align-items-center gap-2 mb-1">
                <span className={`punto ${tipo}`}></span>
                <span className="fw-bold text-capitalize">{tipo}</span>
              </div>
              {datos.faltas
                .filter((f) => f.tipo === tipo)
                .map((f) => (
                  <button
                    key={f.id}
                    className={`opcion-tarjeta mb-1 ${
                      faltaId === f.id ? 'elegida' : ''
                    }`}
                    onClick={() => setFaltaId(f.id)}
                  >
                    {f.motivo}
                  </button>
                ))}
            </div>
          ))}
        </div>

        <div className="eyebrow mb-1">Nota breve</div>
        <textarea
          className="form-control mb-3"
          rows={2}
          placeholder="Queda en el registro del curso."
          value={nota}
          onChange={(e) => setNota(e.target.value)}
        />

        <div className="eyebrow mb-1">A quién se notifica</div>
        <div className="d-flex gap-3 mb-4">
          {['estudiante', 'preceptoría', 'familia'].map((quien) => (
            <label key={quien} className="dato">
              <input
                type="checkbox"
                className="form-check-input me-1"
                checked={notifica.includes(quien)}
                onChange={() => alternar(quien)}
              />
              {quien}
            </label>
          ))}
        </div>

        <div className="d-flex gap-2">
          <button
            className="btn btn-acento px-4"
            disabled={!falta}
            onClick={() => {
              registrar({
                estudianteId: mensaje.autorId,
                tipo: falta.tipo,
                motivo: falta.motivo,
                nota,
                origen: 'virtual',
                mensajeId: mensaje.id,
                notifica,
              })
              cerrar()
            }}
          >
            Registrar
          </button>
          <button className="btn btn-outline-secondary" onClick={cerrar}>
            Cancelar
          </button>
        </div>
      </div>
    </div>
  )
}
