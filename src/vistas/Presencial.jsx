import { useState } from 'react'

export default function Presencial({ datos, acciones }) {
  const [alumno, setAlumno] = useState(datos.estudiantes[0].id)
  const [faltaId, setFaltaId] = useState(datos.faltas[0].id)
  const [aviso, setAviso] = useState('')

  const ultimas = [...datos.tarjetas]
    .filter((t) => t.origen === 'presencial')
    .reverse()
    .slice(0, 5)

  function registrar() {
    const falta = datos.faltas.find((f) => f.id === faltaId)
    acciones.darTarjeta({
      estudianteId: Number(alumno),
      tipo: falta.tipo,
      motivo: falta.motivo,
      origen: 'presencial',
    })
    const nombre = datos.estudiantes.find((e) => e.id === Number(alumno)).nombre
    setAviso(`Registrado para ${nombre}: ${falta.motivo}`)
  }

  return (
    <>
      <div className="panel p-3 mb-3">
        <div className="fw-semibold mb-1">Registro en el aula</div>
        <p className="dato mb-3">
          Lo que ocurre en la clase presencial se carga acá y va al mismo legajo
          que lo que ocurre en la sala. Un solo registro, dos entornos.
        </p>

        <div className="row g-2 mb-3">
          <div className="col-12 col-md-5">
            <label className="dato">Estudiante</label>
            <select
              className="form-select"
              value={alumno}
              onChange={(e) => setAlumno(e.target.value)}
            >
              {datos.estudiantes.map((e) => (
                <option key={e.id} value={e.id}>
                  {e.nombre}
                </option>
              ))}
            </select>
          </div>
          <div className="col-12 col-md-7">
            <label className="dato">Observación</label>
            <select
              className="form-select"
              value={faltaId}
              onChange={(e) => setFaltaId(e.target.value)}
            >
              {datos.faltas.map((f) => (
                <option key={f.id} value={f.id}>
                  {f.tipo.toUpperCase()} · {f.motivo}
                </option>
              ))}
            </select>
          </div>
        </div>

        <button className="btn btn-dark" onClick={registrar}>
          Registrar en el legajo
        </button>

        {aviso && <div className="alert alert-success mt-3 mb-0 py-2">{aviso}</div>}
      </div>

      <div className="panel p-3">
        <div className="fw-semibold mb-2">Últimos registros del aula</div>
        {ultimas.length === 0 ? (
          <div className="dato">Todavía no cargaste ninguno.</div>
        ) : (
          ultimas.map((t) => (
            <div key={t.id} className="d-flex align-items-center gap-2 py-1">
              <span className={`punto ${t.tipo}`}></span>
              <span className="fw-semibold">
                {datos.estudiantes.find((e) => e.id === t.estudianteId).nombre}
              </span>
              <span className="dato">{t.motivo}</span>
              <span className="dato ms-auto">{t.hora}</span>
            </div>
          ))
        )}
      </div>
    </>
  )
}