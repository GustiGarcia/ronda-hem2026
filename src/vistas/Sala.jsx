import { useState } from 'react'
import { iniciales, fechaLarga } from '../utiles'
import { Bandera, Mas } from '../componentes/Iconos'

export default function Sala({
  datos,
  usuarioId,
  esDocente,
  nombreDe,
  rolDe,
  modalidadDe,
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
  const modalidad = modalidadDe(subsala)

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
      <div className="consigna">
        <span className="filo"></span>
        <div className="flex-fill">
          <div className="eyebrow eyebrow-acento">Consigna fijada</div>
          <div className="titular mt-1" style={{ fontSize: 16 }}>
            {datos.consigna.titulo}
          </div>
          <div className="dato mt-1">{datos.consigna.detalle}</div>
        </div>
      </div>

      <div className="d-flex flex-wrap align-items-center gap-2 pt-3">
        {misSalas.map((s) => (
          <button
            key={s.id}
            className={`chip ${s.id === subsala.id ? 'activo' : ''}`}
            onClick={() => setSubsalaId(s.id)}
          >
            {s.nombre} · {s.integrantes.length}
            {s.estado === 'cerrada' && ' ✓'}
          </button>
        ))}
        {cerrada && <span className="sello verde">cerrada con síntesis</span>}
      </div>

      <div className="d-flex align-items-baseline gap-2 mt-3">
        <span className="marbete marbete-neutro">{modalidad.nombre}</span>
        {subsala.pregunta && <span className="dato">{subsala.pregunta}</span>}
      </div>

      {datos.roles.some((r) => subsala.roles?.[r.id]) && (
        <div className="d-flex flex-wrap gap-3 mt-2">
          {datos.roles.map((r) => {
            const quien = subsala.roles?.[r.id]
            if (!quien) return null
            return (
              <span key={r.id} className="dato" style={{ fontSize: 11.5 }}>
                <span className="eyebrow">{r.nombre}</span> {nombreDe(quien)}
              </span>
            )
          })}
        </div>
      )}

      <div className="separador-dia">
        <span className="eyebrow">{fechaLarga()}</span>
        <span className="linea"></span>
      </div>

      {mensajes.map((m) => {
        const citado = datos.mensajes.find((x) => x.id === m.respondeA)
        const autor = nombreDe(m.autorId)
        const esDelDocente = m.autorId === 0
        const rol = esDelDocente ? null : rolDe(m.autorId, subsala.id)

        // El estudiante ve el sello solo sobre su propio mensaje.
        const visibles = datos.tarjetas.filter(
          (t) => t.mensajeId === m.id && (esDocente || m.autorId === usuarioId)
        )

        return (
          <div key={m.id} className="mensaje">
            <span className={`avatar ${esDelDocente ? 'docente' : ''}`}>
              {iniciales(autor)}
            </span>

            <div className="flex-fill" style={{ minWidth: 0 }}>
              <div className="d-flex align-items-center gap-2">
                <span
                  className="titular"
                  style={{ fontSize: 13.5, lineHeight: 1.2 }}
                >
                  {autor}
                </span>
                {esDelDocente && <span className="marbete">Docente</span>}
                {rol && (
                  <span className="marbete marbete-neutro" title={rol.desc}>
                    {rol.nombre}
                  </span>
                )}
                <span className="dato ms-auto" style={{ fontSize: 11 }}>
                  {m.hora}
                </span>

                {esDocente && !esDelDocente && !cerrada && (
                  <button
                    className="boton-observar"
                    title="Registrar observación de convivencia"
                    onClick={() => setModal(m)}
                  >
                    <span>
                      <Bandera tamanio={14} />
                    </span>
                  </button>
                )}
              </div>

              {citado && (
                <div className="cita">
                  <span className="fw-semibold">{nombreDe(citado.autorId)}</span> ·{' '}
                  {citado.texto.slice(0, 60)}…
                </div>
              )}

              <div
                className="cuerpo-mensaje"
                style={m.sistema ? { fontStyle: 'italic', color: 'var(--gris)' } : undefined}
              >
                {m.texto}
              </div>

              {visibles.map((t) => (
                <div key={t.id} className={`chip-observacion ${t.tipo}`}>
                  <span
                    className="eyebrow"
                    style={{ fontWeight: 600, color: 'var(--tinta)' }}
                  >
                    {t.motivo}
                  </span>
                  <span className="dato" style={{ fontSize: 11 }}>
                    {t.origen === 'sistema' ? 'automática' : 'registrada por la docente'}
                  </span>
                </div>
              ))}

              {!cerrada && (
                <button className="accion mt-2" onClick={() => setRespondeA(m.id)}>
                  Responder
                </button>
              )}
            </div>
          </div>
        )
      })}

      {cerrada && subsala.conclusion && (
        <div className="panel p-3 mt-3">
          <div className="eyebrow">Conclusión de la docente</div>
          <div className="mt-1">{subsala.conclusion}</div>
        </div>
      )}

      {!cerrada && (
        <div className="barra-inferior mt-3">
          {respondeA && (
            <div className="cita mb-2 mt-0">
              Respondiendo a{' '}
              {nombreDe(datos.mensajes.find((m) => m.id === respondeA).autorId)}
              <button className="accion ms-2" onClick={() => setRespondeA(null)}>
                cancelar
              </button>
            </div>
          )}

          <div className="d-flex align-items-end gap-2">
            <button
              className="btn btn-outline-secondary d-grid"
              style={{ width: 44, height: 44, padding: 0, placeItems: 'center' }}
              title="Adjuntar"
              type="button"
            >
              <Mas tamanio={17} />
            </button>
            <input
              className="form-control"
              style={{ minHeight: 44 }}
              placeholder={esDocente ? 'Escribir al curso…' : 'Escribir en el hilo…'}
              value={texto}
              onChange={(e) => setTexto(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && enviar()}
            />
            <button
              className="btn btn-acento px-4"
              style={{ height: 44 }}
              onClick={enviar}
            >
              Enviar
            </button>
          </div>

          <div className="dato mt-2" style={{ fontSize: 10.5 }}>
            {esDocente
              ? `Tu mensaje llega a las ${datos.estudiantes.length} familias del curso.`
              : 'Lo que escribís lo ve todo el curso y la docente.'}
          </div>
        </div>
      )}

      {modal && (
        <DialogoObservacion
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

// Los tres registros, en el orden y con el color del sistema: la franja de
// arriba es lo único que distingue una tarjeta de otra hasta que se elige.
const TIPOS = [
  { tipo: 'verde', label: 'Reconocimiento', desc: 'Actitud a destacar', color: 'var(--verde)' },
  { tipo: 'amarilla', label: 'Atención', desc: 'Llamado de atención', color: 'var(--amarilla)' },
  { tipo: 'roja', label: 'Falta', desc: 'Falta de convivencia', color: 'var(--roja)' },
]

const DESTINOS = ['Preceptoría', 'Tutoría', 'Familia']

function DialogoObservacion({ mensaje, datos, nombreDe, cerrar, registrar }) {
  const [tipo, setTipo] = useState(null)
  const [faltaId, setFaltaId] = useState(null)
  const [nota, setNota] = useState('')
  const [notifica, setNotifica] = useState([])

  const motivos = datos.faltas.filter((f) => f.tipo === tipo)
  const falta = datos.faltas.find((f) => f.id === faltaId)

  const alternar = (quien) =>
    setNotifica((n) =>
      n.includes(quien) ? n.filter((x) => x !== quien) : [...n, quien]
    )

  return (
    <div className="fondo-modal" onClick={cerrar}>
      <div className="caja-modal" onClick={(e) => e.stopPropagation()}>
        <div className="d-flex align-items-baseline justify-content-between gap-2">
          <span className="eyebrow">Observación de convivencia</span>
          <span className="eyebrow">Solo docentes</span>
        </div>
        <div className="titular mt-1" style={{ fontSize: 19 }}>
          Registrar sobre {nombreDe(mensaje.autorId)}
        </div>

        <div className="cita mt-3" style={{ fontSize: 13 }}>
          “{mensaje.texto}”
        </div>

        <div className="eyebrow mt-3 mb-2">Tipo de registro</div>
        <div className="row g-2">
          {TIPOS.map((t) => (
            <div className="col-4" key={t.tipo}>
              <button
                className={`tipo-registro ${t.tipo} ${tipo === t.tipo ? 'elegida' : ''}`}
                onClick={() => {
                  setTipo(t.tipo)
                  setFaltaId(null)
                }}
              >
                <span className="franja" style={{ background: t.color }}></span>
                <span
                  className="titular d-block"
                  style={{ fontSize: 13, marginTop: 9 }}
                >
                  {t.label}
                </span>
                <span
                  className="dato d-block"
                  style={{ fontSize: 10.5, marginTop: 3, lineHeight: 1.3 }}
                >
                  {t.desc}
                </span>
              </button>
            </div>
          ))}
        </div>

        {tipo && (
          <>
            <div className="eyebrow mt-3 mb-2">Motivo</div>
            <div className="d-flex flex-column gap-2">
              {motivos.map((f) => (
                <button
                  key={f.id}
                  className={`chip text-start ${faltaId === f.id ? 'activo' : ''}`}
                  onClick={() => setFaltaId(f.id)}
                >
                  {f.motivo}
                </button>
              ))}
            </div>
          </>
        )}

        <div className="field mt-3">
          <label htmlFor="obs-nota">
            Nota breve — queda en el registro de convivencia del curso
          </label>
          <textarea
            id="obs-nota"
            className="form-control"
            rows={2}
            placeholder="Qué se observó y qué se acordó con el estudiante."
            value={nota}
            onChange={(e) => setNota(e.target.value)}
          />
        </div>

        <div className="eyebrow mt-3 mb-2">Notificar a</div>
        <div className="d-flex flex-wrap gap-2">
          {DESTINOS.map((quien) => (
            <button
              key={quien}
              className={`chip ${notifica.includes(quien) ? 'activo' : ''}`}
              onClick={() => alternar(quien)}
            >
              {quien}
            </button>
          ))}
        </div>

        <div className="d-flex gap-2 regla-fina mt-3 pt-3">
          <button
            className="btn btn-outline-secondary btn-bloque"
            style={{ flex: 1, minHeight: 44 }}
            onClick={cerrar}
          >
            Cancelar
          </button>
          <button
            className="btn btn-acento btn-bloque"
            style={{ flex: 1.4, minHeight: 44 }}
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
        </div>
      </div>
    </div>
  )
}
