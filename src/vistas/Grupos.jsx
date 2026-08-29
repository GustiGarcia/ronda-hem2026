import { useState } from 'react'

export default function Grupos({ datos, nombreDe, acciones }) {
  const [modo, setModo] = useState('azar')
  const [porGrupo, setPorGrupo] = useState(4)
  const [grupos, setGrupos] = useState(
    datos.subsalas.map((s) => ({ nombre: s.nombre, integrantes: [...s.integrantes] }))
  )
  const [aviso, setAviso] = useState('')

  const asignados = grupos.flatMap((g) => g.integrantes)
  const sinAsignar = datos.estudiantes.filter((e) => !asignados.includes(e.id))

  function sortear() {
    const mezcla = [...datos.estudiantes].sort(() => Math.random() - 0.5)
    const cantidad = Math.ceil(mezcla.length / porGrupo)
    const nuevos = Array.from({ length: cantidad }, (_, i) => ({
      nombre: `Grupo ${String.fromCharCode(65 + i)}`,
      integrantes: [],
    }))
    mezcla.forEach((e, i) => nuevos[i % cantidad].integrantes.push(e.id))
    setGrupos(nuevos)
    setAviso('')
  }

  function mover(estudianteId, destino) {
    setGrupos((gs) =>
      gs.map((g, i) => ({
        ...g,
        integrantes:
          i === destino
            ? [...g.integrantes.filter((x) => x !== estudianteId), estudianteId]
            : g.integrantes.filter((x) => x !== estudianteId),
      }))
    )
  }

  function sacar(estudianteId) {
    setGrupos((gs) =>
      gs.map((g) => ({
        ...g,
        integrantes: g.integrantes.filter((x) => x !== estudianteId),
      }))
    )
  }

  const completo = sinAsignar.length === 0

  return (
    <>
      <div className="regla pt-3 mb-3">
        <div className="eyebrow">Armar grupos</div>
        <p className="dato mb-0">
          En un curso de treinta la responsabilidad se diluye. En un grupo de cuatro,
          no. Los grupos se publican como mensaje del hilo.
        </p>
      </div>

      <div className="d-flex flex-wrap align-items-end gap-3 mb-4">
        <div>
          <div className="eyebrow mb-1">Modo</div>
          <div className="btn-group">
            <button
              className={`btn btn-sm ${modo === 'azar' ? 'btn-tinta' : 'btn-outline-secondary'}`}
              onClick={() => setModo('azar')}
            >
              Al azar
            </button>
            <button
              className={`btn btn-sm ${modo === 'dedo' ? 'btn-tinta' : 'btn-outline-secondary'}`}
              onClick={() => setModo('dedo')}
            >
              A dedo
            </button>
          </div>
        </div>

        {modo === 'azar' && (
          <>
            <div>
              <div className="eyebrow mb-1">De a cuántos</div>
              <input
                type="number"
                min={2}
                max={8}
                className="form-control form-control-sm"
                style={{ width: 90 }}
                value={porGrupo}
                onChange={(e) => setPorGrupo(Number(e.target.value))}
              />
            </div>
            <button className="btn btn-sm btn-outline-dark" onClick={sortear}>
              Sortear
            </button>
          </>
        )}
      </div>

      {modo === 'dedo' && (
        <div className="panel p-3 mb-3">
          <div className="eyebrow mb-2">Sin asignar · {sinAsignar.length}</div>
          {sinAsignar.length === 0 ? (
            <div className="dato">No falta nadie.</div>
          ) : (
            <div className="d-flex flex-wrap gap-2">
              {sinAsignar.map((e) => (
                <div key={e.id} className="d-flex align-items-center gap-1">
                  <span className="sello neutro">{e.nombre}</span>
                  {grupos.map((g, i) => (
                    <button
                      key={i}
                      className="accion"
                      onClick={() => mover(e.id, i)}
                      title={`Mover a ${g.nombre}`}
                    >
                      {g.nombre.replace('Grupo ', '')}
                    </button>
                  ))}
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      <div className="row g-3 mb-4">
        {grupos.map((g, i) => (
          <div className="col-12 col-md-6" key={i}>
            <div className="panel p-3 h-100">
              <div className="fw-bold mb-2">
                {g.nombre} <span className="dato">· {g.integrantes.length}</span>
              </div>
              {g.integrantes.map((id) => (
                <div
                  key={id}
                  className="d-flex justify-content-between align-items-center py-1"
                >
                  <span>{nombreDe(id)}</span>
                  {modo === 'dedo' && (
                    <button className="accion" onClick={() => sacar(id)}>
                      quitar
                    </button>
                  )}
                </div>
              ))}
              {g.integrantes.length === 0 && (
                <div className="dato">Vacío.</div>
              )}
            </div>
          </div>
        ))}
      </div>

      <button
        className="btn btn-acento px-4"
        disabled={!completo}
        onClick={() => {
          acciones.publicarGrupos(grupos)
          setAviso('Grupos publicados en el hilo.')
        }}
      >
        Publicar grupos
      </button>
      {!completo && (
        <span className="dato ms-3">
          Falta asignar a {sinAsignar.length} estudiante
          {sinAsignar.length > 1 ? 's' : ''}.
        </span>
      )}
      {aviso && <div className="dato mt-3">{aviso}</div>}
    </>
  )
}
