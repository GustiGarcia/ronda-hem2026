import { useState } from 'react'
import { Tilde } from '../componentes/Iconos'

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
      <div className="d-flex align-items-baseline gap-2">
        <h2 className="titular" style={{ fontSize: 27 }}>
          Registro en el aula
        </h2>
        <span className="marbete">Solo docentes</span>
      </div>
      <p className="dato mt-2">
        Lo que ocurre en la clase presencial se carga acá y va al mismo legajo
        que lo que ocurre en la sala. Un solo registro, dos entornos.
      </p>

      <div className="panel p-3">
        <div className="row g-3">
          <div className="col-12 col-md-5">
            <div className="field">
              <label htmlFor="pres-alumno">Estudiante</label>
              <select
                id="pres-alumno"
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
          </div>
          <div className="col-12 col-md-7">
            <div className="field">
              <label htmlFor="pres-falta">Observación</label>
              <select
                id="pres-falta"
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
        </div>

        <button className="btn btn-acento mt-3" onClick={registrar}>
          Registrar en el legajo
        </button>

        {aviso && (
          <div className="alert alert-success d-flex align-items-center gap-2 mt-3 mb-0 py-2">
            <Tilde tamanio={15} color="var(--verde)" />
            {aviso}
          </div>
        )}
      </div>

      <div className="eyebrow mt-4 mb-2">Últimos registros del aula</div>

      {ultimas.length === 0 ? (
        <div className="panel p-3 dato">Todavía no cargaste ninguno.</div>
      ) : (
        ultimas.map((t) => (
          <div key={t.id} className="regla-fina d-flex align-items-center gap-2 py-2">
            <span className={`punto ${t.tipo}`}></span>
            <span className="titular" style={{ fontSize: 13.5 }}>
              {datos.estudiantes.find((e) => e.id === t.estudianteId).nombre}
            </span>
            <span className="dato">{t.motivo}</span>
            <span className="dato ms-auto" style={{ fontSize: 11 }}>
              {t.hora}
            </span>
          </div>
        ))
      )}
    </>
  )
}
