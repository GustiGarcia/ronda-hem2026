import { useState } from 'react'
import Marca from '../componentes/Marca'
import { Usuario, Libro, Mas, Cruz } from '../componentes/Iconos'

export default function DashboardDocente({
  cursos,
  nombreDocente,
  onEntrarCurso,
  onCrearCurso,
  onVerPerfil,
}) {
  const [crear, setCrear] = useState(false)

  return (
    <>
      <header
        className="d-flex align-items-center justify-content-between gap-2"
        style={{ borderBottom: '2px solid var(--tinta)', paddingTop: 14, paddingBottom: 14 }}
      >
        <Marca tamanio={19} />
        <button
          className="accion d-flex align-items-center gap-2"
          onClick={onVerPerfil}
        >
          <Usuario tamanio={16} />
          {nombreDocente}
        </button>
      </header>

      <div className="d-flex align-items-baseline justify-content-between gap-2 pt-3 flex-wrap">
        <div>
          <h1 className="titular" style={{ fontSize: 27 }}>
            Tus cursos
          </h1>
          <p className="dato mt-1">Elegí un curso para entrar a su sala.</p>
        </div>
        <button
          className="btn btn-acento d-flex align-items-center gap-2"
          onClick={() => setCrear(true)}
        >
          <Mas tamanio={14} />
          Crear curso
        </button>
      </div>

      <div className="row g-3 pt-2">
        {cursos.map((c) => (
          <div className="col-12 col-sm-6" key={c.id}>
            <button
              className="panel p-3 w-100 text-start"
              style={{ cursor: 'pointer' }}
              onClick={() => onEntrarCurso(c)}
            >
              <div className="d-flex align-items-start justify-content-between gap-2">
                <Libro tamanio={20} color="var(--acento)" />
                {c.activo && <span className="sello verde">en curso</span>}
              </div>
              <div className="titular mt-2" style={{ fontSize: 16 }}>
                {c.nombre}
              </div>
              <div className="dato mt-1">
                {c.curso} · {c.alumnos} alumnos
              </div>
            </button>
          </div>
        ))}
      </div>

      {crear && (
        <CrearCursoModal
          onCerrar={() => setCrear(false)}
          onCrear={(curso) => {
            onCrearCurso(curso)
            setCrear(false)
          }}
        />
      )}
    </>
  )
}

function CrearCursoModal({ onCerrar, onCrear }) {
  const [nombre, setNombre] = useState('')
  const [curso, setCurso] = useState('')

  return (
    <div className="fondo-modal" onClick={onCerrar}>
      <div className="caja-modal" onClick={(e) => e.stopPropagation()}>
        <div className="d-flex align-items-baseline justify-content-between gap-2">
          <span className="eyebrow">Crear curso</span>
          <button className="accion" onClick={onCerrar} aria-label="Cerrar">
            <Cruz tamanio={14} />
          </button>
        </div>

        <div className="field mt-3">
          <label htmlFor="curso-nombre">Nombre de la materia</label>
          <input
            id="curso-nombre"
            className="form-control"
            maxLength={60}
            placeholder="Ej: Historia Argentina"
            value={nombre}
            onChange={(e) => setNombre(e.target.value)}
          />
        </div>

        <div className="field mt-2">
          <label htmlFor="curso-anio">Curso / año</label>
          <input
            id="curso-anio"
            className="form-control"
            maxLength={20}
            placeholder="Ej: 2.º año"
            value={curso}
            onChange={(e) => setCurso(e.target.value)}
          />
        </div>

        <button
          className="btn btn-acento mt-3"
          disabled={!nombre.trim() || !curso.trim()}
          onClick={() => onCrear({ nombre: nombre.trim(), curso: curso.trim() })}
        >
          Crear curso
        </button>
      </div>
    </div>
  )
}
