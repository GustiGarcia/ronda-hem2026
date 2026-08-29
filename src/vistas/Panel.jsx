export default function Panel({ datos, verAlumno, irA }) {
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

    return { ...e, total: mios.length, aPares, alDocente, recibidas, ratio }
  })

  const totalMensajes = datos.mensajes.filter((m) => m.autorId !== 0).length
  const totalPares = filas.reduce((a, f) => a + f.aPares, 0)
  const ratioCurso = totalMensajes
    ? Math.round((totalPares / totalMensajes) * 100)
    : 0

  return (
    <>
      <div className="d-flex align-items-baseline gap-2">
        <h2 className="titular" style={{ fontSize: 27 }}>
          Interacción del curso
        </h2>
        <span className="marbete">Solo docentes</span>
      </div>
      <p className="dato mt-2">
        No cuenta cuánto escribe cada uno, sino a quién le habla. Un foro donde
        todos le escriben solo a la docente es una consigna cumplida, no un debate.
      </p>

      <div className="panel p-3 d-flex align-items-center gap-3">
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

      <div className="eyebrow mt-4 mb-2">Por estudiante</div>

      {filas.map((f) => (
        <div key={f.id} className="regla-fina py-3">
          <div className="d-flex justify-content-between align-items-baseline flex-wrap gap-2">
            <button
              className="titular accion"
              style={{ fontSize: 14 }}
              onClick={() => {
                verAlumno(f.id)
                irA('historial')
              }}
            >
              {f.nombre}
            </button>
            <span className="dato" style={{ fontSize: 11.5 }}>
              {f.total} mensajes · {f.aPares} a pares · {f.alDocente} a la docente ·{' '}
              {f.recibidas} respuestas recibidas
            </span>
          </div>
          <div className="barra mt-2">
            <span style={{ width: `${f.ratio}%` }}></span>
          </div>
          {f.total === 0 && (
            <div className="dato mt-2">Sin intervenciones en esta consigna.</div>
          )}
        </div>
      ))}
    </>
  )
}
