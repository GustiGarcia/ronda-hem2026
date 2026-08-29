import { useState } from 'react'
import { Sortear, Mas, Cruz, Tilde } from '../componentes/Iconos'

const TAMANIOS = [2, 3, 4, 5]

export default function Grupos({ datos, nombreDe, acciones }) {
  const [tipo, setTipo] = useState('debate')
  const [modo, setModo] = useState('azar')
  const [porGrupo, setPorGrupo] = useState(4)
  const [sorteo, setSorteo] = useState(0)
  const [horaSorteo, setHoraSorteo] = useState('')
  const [publicado, setPublicado] = useState('')
  const [activo, setActivo] = useState(0)
  const [grupos, setGrupos] = useState(() =>
    datos.subsalas.map((s, i) => ({
      nombre: `${s.nombre.split(' ')[0]} ${i + 1}`,
      integrantes: [...s.integrantes],
      consigna: s.pregunta || '',
      roles: { ...(s.roles || {}) },
    }))
  )

  const modalidad = datos.modalidades.find((m) => m.id === tipo) || datos.modalidades[0]
  const total = datos.estudiantes.length
  const cantidad = Math.ceil(total / porGrupo)
  const resto = total % porGrupo

  const asignados = grupos.flatMap((g) => g.integrantes)
  const sinAsignar = datos.estudiantes.filter((e) => !asignados.includes(e.id))
  const completo = sinAsignar.length === 0

  const conRol = grupos.filter((g) => Object.keys(g.roles).length > 0).length

  const hora = () =>
    new Date().toLocaleTimeString('es-AR', { hour: '2-digit', minute: '2-digit' })

  // Renombra los grupos según la modalidad: en juego son equipos, no grupos.
  const bautizar = (lista, unidad) =>
    lista.map((g, i) => ({ ...g, nombre: `${unidad} ${i + 1}` }))

  function armar(n, unidad = modalidad.unidad) {
    const mezcla = [...datos.estudiantes].sort(() => Math.random() - 0.5)
    const cuantos = Math.ceil(mezcla.length / n)
    const nuevos = Array.from({ length: cuantos }, (_, i) => ({
      nombre: `${unidad} ${i + 1}`,
      integrantes: [],
      consigna: '',
      roles: {},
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

  // Reparte los tres roles al azar dentro de cada grupo, sin repetir persona.
  function sortearRoles() {
    setGrupos((gs) =>
      gs.map((g) => {
        const mezcla = [...g.integrantes].sort(() => Math.random() - 0.5)
        const roles = {}
        datos.roles.forEach((r, i) => {
          if (mezcla[i] !== undefined) roles[r.id] = mezcla[i]
        })
        return { ...g, roles }
      })
    )
    setPublicado('')
  }

  function asignarRol(indice, rolId, estudianteId) {
    setGrupos((gs) =>
      gs.map((g, i) => {
        if (i !== indice) return g
        const roles = { ...g.roles }
        // Nadie lleva dos roles en el mismo grupo.
        Object.keys(roles).forEach((r) => {
          if (roles[r] === estudianteId) delete roles[r]
        })
        if (estudianteId) roles[rolId] = estudianteId
        else delete roles[rolId]
        return { ...g, roles }
      })
    )
    setPublicado('')
  }

  function cambiarTipo(nuevo) {
    const m = datos.modalidades.find((x) => x.id === nuevo)
    setTipo(nuevo)
    setGrupos((gs) => bautizar(gs, m.unidad))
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
          nombre: `${modalidad.unidad} ${i + 1}`,
          integrantes: [],
          consigna: '',
          roles: {},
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
      gs.map((g) => {
        const roles = { ...g.roles }
        Object.keys(roles).forEach((r) => {
          if (roles[r] === estudianteId) delete roles[r]
        })
        return {
          ...g,
          integrantes: g.integrantes.filter((x) => x !== estudianteId),
          roles,
        }
      })
    )
    setPublicado('')
  }

  function vaciar() {
    setGrupos((gs) => gs.map((g) => ({ ...g, integrantes: [], roles: {} })))
    setPublicado('')
  }

  function editarConsigna(indice, valor) {
    setGrupos((gs) =>
      gs.map((g, i) => (i === indice ? { ...g, consigna: valor } : g))
    )
    setPublicado('')
  }

  return (
    <>
      <div className="d-flex align-items-baseline gap-2">
        <h2 className="titular" style={{ fontSize: 27 }}>
          Armar {modalidad.plural}
        </h2>
        <span className="marbete">Solo docentes</span>
      </div>
      <div className="dato mt-1">
        {datos.catedra} · {datos.curso} · {total} integrantes
      </div>

      {/* Para qué son los grupos. Lo primero, porque cambia todo lo de abajo. */}
      <div className="panel p-3 mt-3">
        <div className="eyebrow mb-2">Para qué</div>
        <div className="row g-2">
          {datos.modalidades.map((m) => (
            <div className="col-4" key={m.id}>
              <button
                className={`tipo-registro ${tipo === m.id ? 'elegida neutra' : ''}`}
                onClick={() => cambiarTipo(m.id)}
              >
                <span className="titular d-block" style={{ fontSize: 13 }}>
                  {m.nombre}
                </span>
                <span
                  className="dato d-block"
                  style={{ fontSize: 10.5, marginTop: 3, lineHeight: 1.3 }}
                >
                  {m.nota}
                </span>
              </button>
            </div>
          ))}
        </div>
      </div>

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
          <span className="eyebrow">Integrantes por {modalidad.unidad.toLowerCase()}</span>
          <span className="titular" style={{ fontSize: 12 }}>
            {cantidad} {modalidad.plural} de {porGrupo}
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
            {total} no se divide justo por {porGrupo}: {resto} {modalidad.plural.slice(0, -1)}
            {resto > 1 ? 's quedan' : ' queda'} con uno más.
          </div>
        )}
      </div>

      {/* Reparto de roles: vale igual para el sorteo y para el armado a dedo. */}
      <div className="d-flex align-items-baseline justify-content-between gap-2 pt-3 pb-1">
        <span className="eyebrow">
          Roles · {conRol} de {grupos.length} {modalidad.plural} con reparto
        </span>
        <button
          className="accion accion-acento d-flex align-items-center gap-2"
          onClick={sortearRoles}
        >
          <Sortear tamanio={14} />
          Sortear roles
        </button>
      </div>
      <div className="d-flex flex-wrap gap-3 pb-2">
        {datos.roles.map((r) => (
          <span key={r.id} className="dato" style={{ fontSize: 11.5 }}>
            <span className="titular" style={{ fontSize: 11.5 }}>
              {r.nombre}
            </span>{' '}
            — {r.desc}
          </span>
        ))}
      </div>

      {modo === 'azar' ? (
        <>
          <div className="d-flex align-items-baseline justify-content-between gap-2 pt-2 pb-1">
            <span className="eyebrow">
              {sorteo > 0
                ? `Sorteo ${sorteo} · ${horaSorteo}`
                : `${modalidad.unidad}s actuales`}
            </span>
            <button
              className="accion accion-acento d-flex align-items-center gap-2"
              onClick={sortear}
            >
              <Sortear tamanio={14} />
              Volver a sortear
            </button>
          </div>

          {grupos.map((g, i) => (
            <TarjetaGrupo
              key={i}
              grupo={g}
              indice={i}
              datos={datos}
              nombreDe={nombreDe}
              modalidad={modalidad}
              asignarRol={asignarRol}
              editarConsigna={editarConsigna}
            />
          ))}
        </>
      ) : (
        <>
          <div className="d-flex align-items-baseline justify-content-between gap-2 pt-2 pb-1">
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
              Todo el curso quedó asignado. Tocá un nombre para sacarlo del{' '}
              {modalidad.unidad.toLowerCase()}.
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
                  <>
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
                    <RepartoRoles
                      grupo={g}
                      indice={i}
                      datos={datos}
                      nombreDe={nombreDe}
                      asignarRol={asignarRol}
                    />
                    <ConsignaGrupo
                      grupo={g}
                      indice={i}
                      modalidad={modalidad}
                      editarConsigna={editarConsigna}
                    />
                  </>
                ) : (
                  <div className="dato p-3">
                    Vacío. Tocá un nombre de arriba con este {modalidad.unidad.toLowerCase()}{' '}
                    activo.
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
              {modalidad.unidad}s publicados en el hilo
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
                acciones.publicarGrupos(grupos, tipo)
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
              ? `Se publica como mensaje de la docente, con los roles de cada ${modalidad.unidad.toLowerCase()}.`
              : `Podés mover a alguien tocando su nombre dentro del ${modalidad.unidad.toLowerCase()}.`}
          </div>
        </div>
      )}
    </>
  )
}

function TarjetaGrupo({
  grupo,
  indice,
  datos,
  nombreDe,
  modalidad,
  asignarRol,
  editarConsigna,
}) {
  return (
    <div className="panel mt-2">
      <div
        className="d-flex align-items-baseline gap-2 p-3 pb-2"
        style={{ borderBottom: '1px solid var(--borde)' }}
      >
        <span className="titular" style={{ fontSize: 13.5 }}>
          {grupo.nombre}
        </span>
        <span className="dato ms-auto" style={{ fontSize: 11 }}>
          {grupo.integrantes.length} integrantes
        </span>
      </div>

      <div className="row g-1 px-3 pt-2">
        {grupo.integrantes.map((id) => {
          const rolId = Object.keys(grupo.roles).find((r) => grupo.roles[r] === id)
          const rol = datos.roles.find((r) => r.id === rolId)
          return (
            <div
              className="col-12 col-sm-6 d-flex align-items-center gap-2"
              key={id}
              style={{ fontSize: 13 }}
            >
              {nombreDe(id)}
              {rol && <span className="marbete marbete-neutro">{rol.nombre}</span>}
            </div>
          )
        })}
        {grupo.integrantes.length === 0 && <div className="dato">Vacío.</div>}
      </div>

      <RepartoRoles
        grupo={grupo}
        indice={indice}
        datos={datos}
        nombreDe={nombreDe}
        asignarRol={asignarRol}
      />
      <ConsignaGrupo
        grupo={grupo}
        indice={indice}
        modalidad={modalidad}
        editarConsigna={editarConsigna}
      />
    </div>
  )
}

function RepartoRoles({ grupo, indice, datos, nombreDe, asignarRol }) {
  return (
    <div className="row g-2 p-3 pb-2">
      {datos.roles.map((r) => (
        <div className="col-12 col-sm-4" key={r.id}>
          <div className="field">
            <label htmlFor={`rol-${indice}-${r.id}`}>{r.nombre}</label>
            <select
              id={`rol-${indice}-${r.id}`}
              className="form-select form-select-sm"
              value={grupo.roles[r.id] || ''}
              onChange={(e) =>
                asignarRol(indice, r.id, e.target.value ? Number(e.target.value) : null)
              }
            >
              <option value="">Sin asignar</option>
              {grupo.integrantes.map((id) => (
                <option key={id} value={id}>
                  {nombreDe(id)}
                </option>
              ))}
            </select>
          </div>
        </div>
      ))}
    </div>
  )
}

function ConsignaGrupo({ grupo, indice, modalidad, editarConsigna }) {
  return (
    <div className="px-3 pb-3">
      <div className="field">
        <label htmlFor={`consigna-${indice}`}>{modalidad.campo}</label>
        <input
          id={`consigna-${indice}`}
          className="form-control form-control-sm"
          placeholder={modalidad.ejemplo}
          value={grupo.consigna}
          onChange={(e) => editarConsigna(indice, e.target.value)}
        />
      </div>
    </div>
  )
}
