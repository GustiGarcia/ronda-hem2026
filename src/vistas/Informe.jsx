import { useState } from 'react'
import { Cruz } from '../componentes/Iconos'
import { iniciales, fechaLarga } from '../utiles'

const ETIQUETAS = {
  registrada: 'registrada',
  pendiente_descargo: 'esperando descargo',
  en_revision: 'descargo presentado',
  confirmada: 'confirmada',
  revocada: 'sin efecto',
}

// Métricas de una persona: no cuánto escribe, sino a quién le habla.
function metricasDe(datos, estudiante) {
  const mios = datos.mensajes.filter((m) => m.autorId === estudiante.id)

  const aPares = mios.filter((m) => {
    const citado = datos.mensajes.find((x) => x.id === m.respondeA)
    return citado && citado.autorId !== 0
  }).length

  const recibidas = datos.mensajes.filter((m) => {
    const citado = datos.mensajes.find((x) => x.id === m.respondeA)
    return citado && citado.autorId === estudiante.id
  }).length

  const tarjetas = datos.tarjetas.filter((t) => t.estudianteId === estudiante.id)

  return {
    ...estudiante,
    total: mios.length,
    aPares,
    alDocente: mios.length - aPares,
    recibidas,
    ratio: mios.length ? Math.round((aPares / mios.length) * 100) : 0,
    verdes: tarjetas.filter((t) => t.tipo === 'verde' && t.estado !== 'revocada').length,
    amarillas: tarjetas.filter((t) => t.tipo === 'amarilla' && t.estado !== 'revocada').length,
    rojas: tarjetas.filter((t) => t.tipo === 'roja' && t.estado !== 'revocada').length,
  }
}

export default function Informe({ datos, esDocente, usuarioId }) {
  if (!esDocente) return <MiLegajo datos={datos} usuarioId={usuarioId} />
  return <InformeDocente datos={datos} />
}

/* ── Estudiante: lo suyo y solo lo suyo ──────────────────────────────────── */

function MiLegajo({ datos, usuarioId }) {
  const alumno = datos.estudiantes.find((e) => e.id === usuarioId)
  if (!alumno) return <div className="panel p-3 dato">No encontramos tu legajo.</div>

  const f = metricasDe(datos, alumno)
  const tarjetas = [...datos.tarjetas]
    .filter((t) => t.estudianteId === usuarioId)
    .reverse()

  const misGrupos = datos.subsalas.filter(
    (s) => s.id !== 0 && s.integrantes.includes(usuarioId)
  )

  return (
    <>
      <div className="d-flex align-items-center gap-3">
        <span className="avatar" style={{ width: 44, height: 44, fontSize: 15 }}>
          {iniciales(alumno.nombre)}
        </span>
        <div>
          <h2 className="titular" style={{ fontSize: 27 }}>
            Mi legajo
          </h2>
          <div className="dato mt-1">
            {alumno.nombre} · {datos.catedra} · {datos.curso}
          </div>
        </div>
      </div>

      <div className="eyebrow mt-4 mb-2">Mis interacciones</div>
      <div className="row g-2">
        <Metrica valor={f.total} titulo="mensajes escritos" />
        <Metrica valor={f.aPares} titulo="a un compañero" />
        <Metrica valor={f.recibidas} titulo="respuestas recibidas" />
        <Metrica valor={`${f.ratio}%`} titulo="de tus mensajes van a pares" acento />
      </div>

      {misGrupos.length > 0 && (
        <>
          <div className="eyebrow mt-4 mb-2">Mis grupos</div>
          <div className="d-flex flex-wrap gap-2">
            {misGrupos.map((s) => (
              <span key={s.id} className="chip">
                {s.nombre}
                {s.estado === 'cerrada' && ' ✓'}
              </span>
            ))}
          </div>
        </>
      )}

      <div className="d-flex align-items-baseline justify-content-between gap-2 mt-4 mb-2">
        <span className="eyebrow">Mis acciones disciplinarias</span>
        <span className="titular" style={{ fontSize: 12 }}>
          {tarjetas.length}
        </span>
      </div>

      <div className="d-flex flex-wrap gap-2 mb-2">
        <span className="sello verde">{f.verdes} reconocimientos</span>
        <span className="sello amarilla">{f.amarillas} atenciones</span>
        <span className="sello roja">{f.rojas} faltas</span>
      </div>

      {tarjetas.length === 0 ? (
        <div className="panel p-3 dato">Sin registros. Es una buena noticia.</div>
      ) : (
        tarjetas.map((t) => {
          const mensaje = datos.mensajes.find((m) => m.id === t.mensajeId)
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
                  <span className="sello neutro">{ETIQUETAS[t.estado] || t.estado}</span>
                  <span className="dato" style={{ fontSize: 11 }}>
                    {t.hora}
                  </span>
                </div>
              </div>

              {mensaje && <div className="cita">“{mensaje.texto}”</div>}
              {t.nota && <div className="dato mt-2">{t.nota}</div>}
              {t.resolucion && <div className="dato mt-2">Resolución: {t.resolucion}</div>}
            </div>
          )
        })
      )}
    </>
  )
}

function Metrica({ valor, titulo, acento }) {
  return (
    <div className="col-6 col-sm-3">
      <div className="panel p-3 h-100">
        <div
          className="titular"
          style={{ fontSize: 30, color: acento ? 'var(--acento)' : 'var(--tinta)' }}
        >
          {valor}
        </div>
        <div className="dato mt-1" style={{ fontSize: 11, lineHeight: 1.3 }}>
          {titulo}
        </div>
      </div>
    </div>
  )
}

/* ── Docente: el curso entero ────────────────────────────────────────────── */

function InformeDocente({ datos }) {
  const [verCompleto, setVerCompleto] = useState(false)

  const filas = datos.estudiantes.map((e) => metricasDe(datos, e))

  const totalMensajes = datos.mensajes.filter((m) => m.autorId !== 0).length
  const totalPares = filas.reduce((a, f) => a + f.aPares, 0)
  const ratioCurso = totalMensajes ? Math.round((totalPares / totalMensajes) * 100) : 0

  const masParticipa = [...filas].sort((a, b) => b.total - a.total).slice(0, 3)
  const sinHablar = filas.filter((f) => f.total === 0).length
  const tarjetasOrdenadas = [...datos.tarjetas].reverse()

  return (
    <>
      <div className="d-flex align-items-baseline justify-content-between gap-2 flex-wrap">
        <div className="d-flex align-items-baseline gap-2">
          <h2 className="titular" style={{ fontSize: 27 }}>
            Informe del curso
          </h2>
          <span className="marbete">Solo docentes</span>
        </div>
        <button className="btn btn-acento" onClick={() => setVerCompleto(true)}>
          Ver informe completo
        </button>
      </div>
      <p className="dato mt-2">
        Quién participa, a quién le habla y qué acciones disciplinarias quedaron
        registradas en la sala.
      </p>

      <div className="row g-2 mt-1">
        <Metrica valor={`${ratioCurso}%`} titulo="responden a un compañero" acento />
        <Metrica valor={totalMensajes} titulo="mensajes de estudiantes" />
        <Metrica valor={sinHablar} titulo="todavía no intervinieron" />
        <Metrica valor={datos.tarjetas.length} titulo="registros de convivencia" />
      </div>

      <div className="eyebrow mt-4 mb-2">Quiénes más participaron</div>
      <div className="d-flex flex-wrap gap-2">
        {masParticipa.every((f) => f.total === 0) ? (
          <div className="panel p-3 dato w-100">Todavía no hay mensajes de estudiantes.</div>
        ) : (
          masParticipa.map((f) => (
            <span key={f.id} className="chip">
              {f.nombre} · {f.total}
            </span>
          ))
        )}
      </div>

      <div className="eyebrow mt-4 mb-2">Participación por estudiante</div>
      {filas.map((f) => (
        <FilaEstudiante key={f.id} f={f} />
      ))}

      <div className="eyebrow mt-4 mb-2">
        Acciones disciplinarias · {datos.tarjetas.length}
      </div>

      {tarjetasOrdenadas.length === 0 ? (
        <div className="panel p-3 dato">Sin registros. Es una buena noticia.</div>
      ) : (
        tarjetasOrdenadas.map((t) => (
          <FilaTarjeta key={t.id} t={t} datos={datos} />
        ))
      )}

      {verCompleto && (
        <InformeCompleto
          datos={datos}
          filas={filas}
          ratioCurso={ratioCurso}
          totalMensajes={totalMensajes}
          sinHablar={sinHablar}
          onCerrar={() => setVerCompleto(false)}
        />
      )}
    </>
  )
}

function FilaEstudiante({ f }) {
  return (
    <div className="regla-fina py-3">
      <div className="d-flex justify-content-between align-items-baseline flex-wrap gap-2">
        <span className="titular" style={{ fontSize: 14 }}>
          {f.nombre}
        </span>
        <span className="dato" style={{ fontSize: 11.5 }}>
          {f.total} mensajes · {f.aPares} a pares · {f.alDocente} a la docente ·{' '}
          {f.recibidas} respuestas recibidas
        </span>
      </div>
      <div className="barra mt-2">
        <span style={{ width: `${f.ratio}%` }}></span>
      </div>
      <div className="d-flex flex-wrap gap-2 mt-2">
        {f.verdes > 0 && <span className="sello verde">{f.verdes} reconocimientos</span>}
        {f.amarillas > 0 && <span className="sello amarilla">{f.amarillas} atenciones</span>}
        {f.rojas > 0 && <span className="sello roja">{f.rojas} faltas</span>}
        {f.total === 0 && f.verdes === 0 && f.amarillas === 0 && f.rojas === 0 && (
          <span className="dato">Sin registros en esta consigna.</span>
        )}
      </div>
    </div>
  )
}

function FilaTarjeta({ t, datos }) {
  const alumno = datos.estudiantes.find((e) => e.id === t.estudianteId)
  return (
    <div className="regla-fina d-flex align-items-center gap-2 py-2">
      <span className={`punto ${t.tipo}`}></span>
      <span className="titular" style={{ fontSize: 13.5 }}>
        {alumno?.nombre}
      </span>
      <span className="dato">{t.motivo}</span>
      <span className="dato ms-auto" style={{ fontSize: 11 }}>
        {t.hora}
      </span>
    </div>
  )
}

/* ── Informe completo: página aparte, pensada para leer o imprimir ───────── */

function InformeCompleto({ datos, filas, ratioCurso, totalMensajes, sinHablar, onCerrar }) {
  const ordenadas = [...filas].sort((a, b) => b.total - a.total)
  const maximo = Math.max(1, ...filas.map((f) => f.total))
  const conRegistros = filas.filter((f) => f.verdes + f.amarillas + f.rojas > 0)

  const cuenta = (tipo) =>
    datos.tarjetas.filter((t) => t.tipo === tipo && t.estado !== 'revocada').length

  return (
    <div className="hoja-informe">
      <div className="hoja-informe-barra">
        <div className="hoja-informe-ancho d-flex align-items-center justify-content-between gap-2">
          <span className="eyebrow">Informe completo</span>
          <div className="d-flex gap-2">
            <button className="btn btn-secondary" onClick={() => window.print()}>
              Imprimir
            </button>
            <button className="btn btn-secondary d-flex align-items-center gap-2" onClick={onCerrar}>
              <Cruz tamanio={13} />
              Cerrar
            </button>
          </div>
        </div>
      </div>

      <div className="hoja-informe-ancho pb-5">
        <header className="pt-4" style={{ borderBottom: '2px solid var(--tinta)', paddingBottom: 18 }}>
          <div className="eyebrow">{datos.escuela}</div>
          <h1 className="titular mt-2" style={{ fontSize: 38, lineHeight: 1.05 }}>
            {datos.catedra}
          </h1>
          <div className="dato mt-2">
            {datos.curso} · Prof. {datos.docente.nombre} · {datos.estudiantes.length}{' '}
            integrantes · {fechaLarga()}
          </div>
          <div className="dato mt-1">{datos.consigna.titulo}</div>
        </header>

        {/* Titular del informe: el número que resume la conversación. */}
        <section className="py-4" style={{ borderBottom: '1px solid var(--borde)' }}>
          <div className="d-flex align-items-center gap-4 flex-wrap">
            <div>
              <div className="titular" style={{ fontSize: 76, lineHeight: 1, color: 'var(--acento)' }}>
                {ratioCurso}%
              </div>
            </div>
            <div className="flex-fill" style={{ minWidth: 220 }}>
              <div className="titular" style={{ fontSize: 19, lineHeight: 1.25 }}>
                de las intervenciones responden a un compañero
              </div>
              <p className="dato mt-2 mb-0">
                No cuenta cuánto escribe cada uno, sino a quién le habla. Un foro
                donde todos le escriben solo a la docente es una consigna
                cumplida, no un debate.
              </p>
            </div>
          </div>

          <div className="row g-2 mt-3">
            <Metrica valor={totalMensajes} titulo="mensajes de estudiantes" />
            <Metrica valor={sinHablar} titulo="todavía no intervinieron" />
            <Metrica valor={datos.subsalas.filter((s) => s.id !== 0).length} titulo="grupos armados" />
            <Metrica valor={datos.tarjetas.length} titulo="registros de convivencia" />
          </div>
        </section>

        <section className="py-4" style={{ borderBottom: '1px solid var(--borde)' }}>
          <h2 className="titular" style={{ fontSize: 21 }}>
            Participación
          </h2>
          <p className="dato mt-1">Ordenado por cantidad de intervenciones.</p>

          <div className="mt-3">
            {ordenadas.map((f) => (
              <div key={f.id} className="d-flex align-items-center gap-3 py-2 regla-fina">
                <span className="flex-fill titular" style={{ fontSize: 13.5, minWidth: 0 }}>
                  {f.nombre}
                </span>
                <div style={{ width: '46%', minWidth: 120 }}>
                  <div className="barra">
                    <span style={{ width: `${(f.total / maximo) * 100}%` }}></span>
                  </div>
                </div>
                <span className="dato" style={{ fontSize: 11, width: 96, textAlign: 'right' }}>
                  {f.total} · {f.aPares} a pares
                </span>
              </div>
            ))}
          </div>
        </section>

        <section className="py-4">
          <h2 className="titular" style={{ fontSize: 21 }}>
            Convivencia
          </h2>
          <div className="d-flex flex-wrap gap-2 mt-2">
            <span className="sello verde">{cuenta('verde')} reconocimientos</span>
            <span className="sello amarilla">{cuenta('amarilla')} atenciones</span>
            <span className="sello roja">{cuenta('roja')} faltas</span>
          </div>

          {conRegistros.length === 0 ? (
            <div className="panel p-3 dato mt-3">
              Sin registros de convivencia en este período.
            </div>
          ) : (
            <div className="mt-3">
              {conRegistros.map((f) => (
                <div key={f.id} className="d-flex align-items-center gap-2 py-2 regla-fina">
                  <span className="titular flex-fill" style={{ fontSize: 13.5, minWidth: 0 }}>
                    {f.nombre}
                  </span>
                  {f.verdes > 0 && <span className="sello verde">{f.verdes}</span>}
                  {f.amarillas > 0 && <span className="sello amarilla">{f.amarillas}</span>}
                  {f.rojas > 0 && <span className="sello roja">{f.rojas}</span>}
                </div>
              ))}
            </div>
          )}

          <div className="eyebrow mt-4 mb-2">Detalle cronológico</div>
          {datos.tarjetas.length === 0 ? (
            <div className="panel p-3 dato">Sin registros. Es una buena noticia.</div>
          ) : (
            [...datos.tarjetas]
              .reverse()
              .map((t) => <FilaTarjeta key={t.id} t={t} datos={datos} />)
          )}
        </section>

        <footer className="dato pt-3" style={{ borderTop: '2px solid var(--tinta)', fontSize: 11 }}>
          Ronda · informe generado el {fechaLarga()} · {datos.escuela}
        </footer>
      </div>
    </div>
  )
}
