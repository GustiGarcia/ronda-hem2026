export default function Informe({ datos }) {
  const filas = datos.estudiantes.map((e) => {
    const mios = datos.mensajes.filter((m) => m.autorId === e.id)

    const aPares = mios.filter((m) => {
      const citado = datos.mensajes.find((x) => x.id === m.respondeA)
      return citado && citado.autorId !== 0
    }).length

    const alDocente = mios.length - aPares

    const recibidas = datos.mensajes.filter((m) => {
      const citado = datos.mensajes.find((x) => x.id === m.respondeA)
      return citado && citado.autorId === e.id
    }).length

    const ratio = mios.length ? Math.round((aPares / mios.length) * 100) : 0

    const tarjetas = datos.tarjetas.filter((t) => t.estudianteId === e.id)
    const verdes = tarjetas.filter((t) => t.tipo === 'verde').length
    const amarillas = tarjetas.filter((t) => t.tipo === 'amarilla').length
    const rojas = tarjetas.filter((t) => t.tipo === 'roja').length

    return { ...e, total: mios.length, aPares, alDocente, recibidas, ratio, verdes, amarillas, rojas }
  })

  const totalMensajes = datos.mensajes.filter((m) => m.autorId !== 0).length
  const totalPares = filas.reduce((a, f) => a + f.aPares, 0)
  const ratioCurso = totalMensajes
    ? Math.round((totalPares / totalMensajes) * 100)
    : 0

  const masParticipa = [...filas].sort((a, b) => b.total - a.total).slice(0, 3)

  const tarjetasOrdenadas = [...datos.tarjetas].sort((a, b) => b.id - a.id)

  return (
    <>
      <div className="d-flex align-items-baseline gap-2">
        <h2 className="titular" style={{ fontSize: 27 }}>
          Informe del curso
        </h2>
        <span className="marbete">Solo docentes</span>
      </div>
      <p className="dato mt-2">
        Quién participa, a quién le habla y qué acciones disciplinarias quedaron
        registradas en la sala.
      </p>

      <div className="panel p-3 d-flex align-items-center gap-3 mt-3">
        <div className="titular" style={{ fontSize: 42, color: 'var(--acento)' }}>
          {ratioCurso}%
        </div>
        <div>
          <div className="titular" style={{ fontSize: 15 }}>
            de las intervenciones responden a un compañero
          </div>
          <div className="dato mt-1">
            {totalPares} de {totalMensajes} mensajes de estudiantes
          </div>
        </div>
      </div>

      <div className="eyebrow mt-4 mb-2">Quiénes más participaron</div>
      <div className="d-flex flex-wrap gap-2">
        {masParticipa.map((f) => (
          <span key={f.id} className="chip">
            {f.nombre} · {f.total}
          </span>
        ))}
        {masParticipa.every((f) => f.total === 0) && (
          <div className="panel p-3 dato">Todavía no hay mensajes de estudiantes.</div>
        )}
      </div>

      <div className="eyebrow mt-4 mb-2">Participación por estudiante</div>
      {filas.map((f) => (
        <div key={f.id} className="regla-fina py-3">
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
      ))}

      <div className="eyebrow mt-4 mb-2">
        Acciones disciplinarias · {datos.tarjetas.length}
      </div>

      {tarjetasOrdenadas.length === 0 ? (
        <div className="panel p-3 dato">Sin registros. Es una buena noticia.</div>
      ) : (
        tarjetasOrdenadas.map((t) => {
          const alumno = datos.estudiantes.find((e) => e.id === t.estudianteId)
          return (
            <div key={t.id} className="regla-fina d-flex align-items-center gap-2 py-2">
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
        })
      )}
    </>
  )
}
