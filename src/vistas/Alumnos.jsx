import { useState } from 'react'
import { Mas, Usuario, Tilde, Qr, Enlace, Cruz } from '../componentes/Iconos'

export default function Alumnos({ datos, setDatos }) {
  const [nombre, setNombre] = useState('')
  const [aviso, setAviso] = useState('')
  const [accesoModal, setAccesoModal] = useState(null)

  function agregar() {
    const limpio = nombre.trim()
    if (!limpio) return
    setDatos((d) => {
      const id = d.estudiantes.reduce((max, e) => (e.id > max ? e.id : max), 0) + 1
      return { ...d, estudiantes: [...d.estudiantes, { id, nombre: limpio }] }
    })
    setAviso(`Se sumó a ${limpio} al curso.`)
    setNombre('')
  }

  return (
    <>
      <div className="d-flex align-items-baseline gap-2">
        <h2 className="titular" style={{ fontSize: 27 }}>
          Alumnos
        </h2>
        <span className="marbete">Solo docentes</span>
      </div>
      <div className="dato mt-1">
        {datos.curso} · {datos.estudiantes.length} integrantes
      </div>

      <div className="panel p-3 mt-3">
        <div className="eyebrow mb-2">Métodos de acceso al curso</div>
        <div className="d-flex flex-wrap gap-2">
          <button
            className="btn btn-secondary d-flex align-items-center gap-2"
            onClick={() => setAccesoModal('qr')}
          >
            <Qr tamanio={15} />
            Código QR
          </button>
          <button
            className="btn btn-secondary d-flex align-items-center gap-2"
            onClick={() => setAccesoModal('enlace')}
          >
            <Enlace tamanio={15} />
            Enlace de invitación
          </button>
        </div>
      </div>

      <div className="panel p-3 mt-3">
        <div className="eyebrow mb-2">Cargar alumno nuevo</div>
        <div className="d-flex gap-2">
          <input
            className="form-control"
            placeholder="Nombre y apellido"
            maxLength={60}
            value={nombre}
            onChange={(e) => setNombre(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && agregar()}
          />
          <button
            className="btn btn-acento d-flex align-items-center gap-2"
            style={{ flex: 'none' }}
            onClick={agregar}
            disabled={!nombre.trim()}
          >
            <Mas tamanio={14} />
            Agregar
          </button>
        </div>
        {aviso && (
          <div className="d-flex align-items-center gap-2 mt-2 dato">
            <Tilde tamanio={13} color="var(--verde)" />
            {aviso}
          </div>
        )}
      </div>

      <div className="eyebrow mt-4 mb-2">Lista del curso</div>
      <div className="row g-2">
        {datos.estudiantes.map((e) => (
          <div className="col-12 col-sm-6" key={e.id}>
            <div className="ficha-nombre" style={{ cursor: 'default' }}>
              <Usuario tamanio={13} color="var(--gris)" />
              <span className="flex-fill" style={{ minWidth: 0 }}>
                {e.nombre}
              </span>
            </div>
          </div>
        ))}
      </div>

      {accesoModal && (
        <div className="fondo-modal" onClick={() => setAccesoModal(null)}>
          <div className="caja-modal" onClick={(e) => e.stopPropagation()}>
            <div className="d-flex align-items-baseline justify-content-between gap-2">
              <span className="eyebrow">
                {accesoModal === 'qr' ? 'Código QR' : 'Enlace de invitación'}
              </span>
              <button className="accion" onClick={() => setAccesoModal(null)}>
                <Cruz tamanio={14} />
              </button>
            </div>

            {accesoModal === 'qr' ? (
              <div className="d-flex flex-column align-items-center gap-2 mt-3">
                <div
                  aria-hidden="true"
                  style={{
                    width: 160,
                    height: 160,
                    background:
                      'repeating-conic-gradient(var(--tinta) 0% 25%, var(--papel) 0% 50%) 0 0/20px 20px',
                    border: '2px solid var(--tinta)',
                  }}
                />
                <div className="dato">Los alumnos escanean para sumarse al curso.</div>
              </div>
            ) : (
              <div className="mt-3">
                <div className="field">
                  <label htmlFor="alu-enlace">Enlace</label>
                  <input
                    id="alu-enlace"
                    className="form-control"
                    readOnly
                    value={`https://ronda.app/c/${datos.catedra.slice(0, 3).toUpperCase()}`}
                    onFocus={(e) => e.target.select()}
                  />
                </div>
                <button
                  className="btn btn-acento mt-2"
                  onClick={(e) => {
                    const input = e.currentTarget.parentElement.querySelector('input')
                    input?.select()
                    navigator.clipboard?.writeText(input.value).catch(() => {})
                  }}
                >
                  Copiar enlace
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  )
}
