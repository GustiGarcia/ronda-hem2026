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
      <div className="panel p-3 mb-3">
        <div className="fw-semibold mb-1">Interacción del curso</div>
        <p className="dato mb-3">
          No cuenta cuánto escribe cada uno, sino a quién le habla. Un foro donde
          todos le escriben solo a la docente es una consigna cumplida, no un debate.
        </p>
        <div className="d-flex align-items-center gap-3">
          <div className="fs-2 fw-bold" style={{ color: 'var(--teal)' }}>
            {ratioCurso}%
          </div>
          <div>
            <div className="fw-semibold">de las intervenciones responden a un compañero</div>
            <div className="dato">
              {totalPares} de {totalMensajes} mensajes de estudiantes
            </div>
          </div>
        </div>
      </div>

      <div className="panel p-3">
        <div className="fw-semibold mb-3">Por estudiante</div>
        {filas.map((f) => (
          <div key={f.id} className="mb-3">
            <div className="d-flex justify-content-between align-items-baseline">
              <button
                className="btn btn-link p-0 fw-semibold text-decoration-none"
                onClick={() => {
                  verAlumno(f.id)
                  irA('historial')
                }}
              >
                {f.nombre}
              </button>
              <span className="dato">
                {f.total} mensajes · {f.aPares} a pares · {f.alDocente} a la docente ·{' '}
                {f.recibidas} respuestas recibidas
              </span>
            </div>
            <div className="barra mt-1">
              <span style={{ width: `${f.ratio}%` }}></span>
            </div>
            {f.total === 0 && (
              <div className="dato mt-1">Sin intervenciones en esta consigna.</div>
            )}
          </div>
        ))}
      </div>
    </>
  )
}