import { useState } from 'react'
import { Sortear, Mas, Cruz, Tilde } from '../componentes/Iconos'

const TAMANIOS = [2, 3, 4, 5]

export default function Grupos({ datos, nombreDe, acciones }) {
  const [modo, setModo] = useState('azar')
  const [porGrupo, setPorGrupo] = useState(4)
  const [sorteo, setSorteo] = useState(0)
  const [horaSorteo, setHoraSorteo] = useState('')
  const [publicado, setPublicado] = useState('')
  const [activo, setActivo] = useState(0)
  const [grupos, setGrupos] = useState(() =>
    datos.subsalas.map((s, i) => ({
      nombre: `Grupo ${i + 1}`,
      integrantes: [...s.integrantes],
    }))
  )

  const total = datos.estudiantes.length
  const cantidad = Math.ceil(total / porGrupo)
  const resto = total % porGrupo

  const asignados = grupos.flatMap((g) => g.integrantes)
  const sinAsignar = datos.estudiantes.filter((e) => !asignados.includes(e.id))
  const completo = sinAsignar.length === 0

  const hora = () =>
    new Date().toLocaleTimeString('es-AR', { hour: '2-digit', minute: '2-digit' })

  function armar(n) {
    // Reparte parejo: el resto se distribuye entre los primeros grupos en vez
    // de dejar un grupo de uno al final.
    const mezcla = [...datos.estudiantes].sort(() => Math.random() - 0.5)
    const cuantos = Math.ceil(mezcla.length / n)
    const nuevos = Array.from({ length: cuantos }, (_, i) => ({
      nombre: `Grupo ${i + 1}`,
      integrantes: [],
    }))
    mezcla.forEach((e, i) => nuevos[i % cuantos].integrantes.push(e.id))
    return nuevos
  }

  function sortear() {
    setGrupos(armar(porGrupo))
    setSorteo((n) => n + 1)
    setHoraSorteo(hora())
    setPublicado('')
  }

  function elegirTamanio(n) {
    setPorGrupo(n)
    setPublicado('')
    if (modo === 'azar') {
      setGrupos(armar(n))
      setSorteo((s) => s + 1)
      setHoraSorteo(hora())
    } else {
      setGrupos(
        Array.from({ length: Math.ceil(total / n) }, (_, i) => ({
          nombre: `Grupo ${i + 1}`,
          integrantes: [],
        }))
      )
      setActivo(0)
    }
  }

  function agregar(estudianteId) {
    setGrupos((gs) =>
      gs.map((g, i) => ({
        ...g,
        integrantes:
          i === activo
            ? [...g.integrantes.filter((x) => x !== estudianteId), estudianteId]
            : g.integrantes.filter((x) => x !== estudianteId),
      }))
    )
    setPublicado('')
  }

  function sacar(estudianteId) {
    setGrupos((gs) =>
      gs.map((g) => ({
        ...g,
        integrantes: g.integrantes.filter((x) => x !== estudianteId),
      }))
    )
    setPublicado('')
  }

  function vaciar() {
    setGrupos((gs) => gs.map((g) => ({ ...g, integrantes: [] })))
    setPublicado('')
  }

  return (
    <>
      <div className="d-flex align-items-baseline gap-2">
        <h2 className="titular" style={{ fontSize: 27 }}>
          Armar grupos
        </h2>
        <span className="marbete">Solo docentes</span>
      </div>
      <div className="dato mt-1">
        {datos.catedra} · {datos.curso} · {total} integrantes
      </div>
      <p className="dato mt-2 mb-0">
        En un curso de treinta la responsabilidad se diluye. En un grupo de cuatro,
        no. Los grupos se publican como mensaje del hilo.
      </p>

      <nav className="d-flex flex-wrap mt-3" style={{ borderBottom: '2px solid var(--tinta)' }}>
        <button
          className={`pestania ${modo === 'azar' ? 'activa' : ''}`}
          onClick={() => setModo('azar')}
        >
          Al azar
        </button>
        <button
          className={`pestania ${modo === 'dedo' ? 'activa' : ''}`}
          onClick={() => setModo('dedo')}
        >
          Personalizado
        </button>
      </nav>

      <div className="panel p-3">
        <div className="d-flex align-items-baseline justify-content-between gap-2">
          <span className="eyebrow">Integrantes por grupo</span>
          <span className="titular" style={{ fontSize: 12 }}>
            {cantidad} grupos de {porGrupo}
          </span>
        </div>

        <div className="row g-2 mt-1">
          {TAMANIOS.map((n) => (
            <div className="col-3" key={n}>
              <button
                className={`celda-numero w-100 ${porGrupo === n ? 'activa' : ''}`}
                onClick={() => elegirTamanio(n)}
              >
                {n}
              </button>
            </div>
          ))}
        </div>

        {resto > 0 && (
          <div className="dato mt-2">
            {total} no se divide justo por {porGrupo}: {resto} grupo
            {resto > 1 ? 's quedan' : ' queda'} con uno más.
          </div>
        )}
      </div>

      {modo === 'azar' ? (
        <>
          <div className="d-flex align-items-baseline justify-content-between gap-2 pt-3 pb-1">
            <span className="eyebrow">
              {sorteo > 0 ? `Sorteo ${sorteo} · ${horaSorteo}` : 'Grupos actuales'}
            </span>
            <button className="accion accion-acento d-flex align-items-center gap-2" onClick={sortear}>
              <Sortear tamanio={14} />
              Volver a sortear
            </button>
          </div>

          {grupos.map((g, i) => (
            <div className="panel p-3 mt-2" key={i}>
              <div
                className="d-flex align-items-baseline gap-2 pb-2"
                style={{ borderBottom: '1px solid var(--borde)' }}
              >
                <span className="titular" style={{ fontSize: 13.5 }}>
                  {g.nombre}
                </span>
                <span className="dato ms-auto" style={{ fontSize: 11 }}>
                  {g.integrantes.length} integrantes
                </span>
              </div>
              <div className="row g-1 mt-1">
                {g.integrantes.map((id) => (
                  <div className="col-12 col-sm-6" key={id} style={{ fontSize: 13 }}>
                    {nombreDe(id)}
                  </div>
                ))}
                {g.integrantes.length === 0 && (
                  <div className="dato">Vacío.</div>
                )}
              </div>
            </div>
          ))}
        </>
      ) : (
        <>
          <div className="d-flex align-items-baseline justify-content-between gap-2 pt-3 pb-1">
            <span className="eyebrow">Sin asignar · {sinAsignar.length}</span>
            <button className="accion" onClick={vaciar}>
              Vaciar todo
            </button>
          </div>

          {sinAsignar.length > 0 ? (
            <div className="row g-2">
              {sinAsignar.map((e) => (
                <div className="col-12 col-sm-6" key={e.id}>
                  <button className="ficha-nombre" onClick={() => agregar(e.id)}>
                    <Mas tamanio={12} color="var(--acento)" />
                    {e.nombre}
                  </button>
                </div>
              ))}
            </div>
          ) : (
            <div className="panel p-3 dato">
              Todo el curso quedó asignado. Tocá un nombre para sacarlo del grupo.
            </div>
          )}

          {grupos.map((g, i) => {
            const lleno = g.integrantes.length >= porGrupo
            return (
              <div
                key={i}
                className="mt-2"
                style={{
                  border: `1px solid ${i === activo ? 'var(--tinta)' : 'var(--borde)'}`,
                }}
              >
                <button
                  className="d-flex align-items-baseline gap-2 w-100 text-start"
                  style={{
                    background: 'var(--superficie)',
                    border: 0,
                    borderBottom: '1px solid var(--borde)',
                    padding: '10px 12px',
                    cursor: 'pointer',
                  }}
                  onClick={() => setActivo(i)}
                >
                  <span className="titular" style={{ fontSize: 13.5 }}>
                    {g.nombre}
                  </span>
                  <span className="dato" style={{ fontSize: 11 }}>
                    {g.integrantes.length} de {porGrupo}
                  </span>
                  <span className="sello neutro ms-auto">
                    {lleno ? 'Completo' : i === activo ? 'Cargando acá' : 'Tocá para cargar'}
                  </span>
                </button>

                {g.integrantes.length > 0 ? (
                  <div className="row g-2 p-2">
                    {g.integrantes.map((id) => (
                      <div className="col-12 col-sm-6" key={id}>
                        <button className="ficha-nombre" onClick={() => sacar(id)}>
                          <span className="flex-fill" style={{ minWidth: 0 }}>
                            {nombreDe(id)}
                          </span>
                          <Cruz tamanio={11} color="var(--color-neutral-600)" />
                        </button>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="dato p-3">
                    Vacío. Tocá un nombre de arriba con este grupo activo.
                  </div>
                )}
              </div>
            )
          })}
        </>
      )}

      {publicado ? (
        <div
          className="d-flex align-items-center gap-3 mt-3"
          style={{
            borderTop: '2px solid var(--tinta)',
            background: 'var(--color-accent-100)',
            padding: '12px 14px 14px',
          }}
        >
          <Tilde tamanio={18} color="var(--acento-hondo)" />
          <div className="flex-fill" style={{ minWidth: 0 }}>
            <div className="titular" style={{ fontSize: 13 }}>
              Grupos publicados en el hilo
            </div>
            <div className="dato mt-1" style={{ fontSize: 11.5 }}>
              {publicado}
            </div>
          </div>
        </div>
      ) : (
        <div className="barra-inferior mt-3">
          <div className="d-flex gap-2">
            {modo === 'azar' && (
              <button
                className="btn btn-outline-secondary d-grid"
                style={{ width: 44, height: 44, padding: 0, placeItems: 'center', flex: 'none' }}
                title="Volver a sortear"
                onClick={sortear}
              >
                <Sortear tamanio={17} />
              </button>
            )}
            <button
              className="btn btn-acento btn-bloque"
              style={{ minHeight: 44 }}
              disabled={!completo}
              onClick={() => {
                acciones.publicarGrupos(grupos)
                setPublicado(`Publicado a las ${hora()} como mensaje de la docente.`)
              }}
            >
              {completo
                ? 'Publicar en el hilo'
                : `Faltan ${sinAsignar.length} por asignar`}
            </button>
          </div>
          <div className="dato mt-2" style={{ fontSize: 10.5 }}>
            {completo
              ? `Se publica como mensaje del docente, con la consigna del ${datos.consigna.titulo.split('—')[0].trim()}.`
              : 'Podés mover a alguien tocando su nombre dentro del grupo.'}
          </div>
        </div>
      )}
    </>
  )
}
