import { useState } from 'react'
import { Sortear, Mas, Cruz, Tilde, Subir } from '../componentes/Iconos'
import { iniciales } from '../utiles'
import CierreModal from '../componentes/CierreModal'

export default function Grupos({ datos, usuarioId, esDocente, nombreDe, rolDe, modalidadDe, acciones }) {
  const [crear, setCrear] = useState(false)
  const [cierreId, setCierreId] = useState(null)
  const [cerrarTodos, setCerrarTodos] = useState(false)

  const todos = datos.subsalas.filter((s) => s.id !== 0)
  const misGrupos = esDocente
    ? todos
    : todos.filter((s) => s.integrantes.includes(usuarioId))
  const hayAbiertos = todos.some((s) => s.estado !== 'cerrada')

  return (
    <>
      <div className="d-flex align-items-baseline justify-content-between gap-2 flex-wrap">
        <div className="d-flex align-items-baseline gap-2">
          <h2 className="titular" style={{ fontSize: 27 }}>
            Grupos
          </h2>
          {esDocente && <span className="marbete">Solo docentes ven todos</span>}
        </div>
        {esDocente && (
          <div className="d-flex gap-2">
            {todos.length > 0 && (
              <button
                className="btn btn-secondary"
                disabled={!hayAbiertos}
                onClick={() => setCerrarTodos(true)}
              >
                Cerrar todos los grupos
              </button>
            )}
            <button
              className="btn btn-acento d-flex align-items-center gap-2"
              onClick={() => setCrear(true)}
            >
              <Mas tamanio={14} />
              Armar grupo
            </button>
          </div>
        )}
      </div>
      <div className="dato mt-1">
        {datos.catedra} · {datos.curso} · {datos.estudiantes.length} integrantes
      </div>

      {misGrupos.length === 0 ? (
        <div className="panel p-3 mt-3 dato">
          {esDocente
            ? 'Todavía no armaste ningún grupo. Tocá "Armar grupo" para empezar.'
            : 'Todavía no te tocó ningún grupo.'}
        </div>
      ) : (
        <div className="row g-3 mt-1">
          {misGrupos.map((s) => (
            <div className="col-12 col-md-6" key={s.id}>
              <TarjetaGrupo
                grupo={s}
                datos={datos}
                usuarioId={usuarioId}
                esDocente={esDocente}
                nombreDe={nombreDe}
                modalidadDe={modalidadDe}
                acciones={acciones}
                onCerrar={() => setCierreId(s.id)}
              />
            </div>
          ))}
        </div>
      )}

      {crear && (
        <CrearGrupoModal
          datos={datos}
          nombreDe={nombreDe}
          acciones={acciones}
          onCerrar={() => setCrear(false)}
        />
      )}

      {cierreId !== null && (
        <CierreModal
          datos={datos}
          usuarioId={usuarioId}
          esDocente={esDocente}
          nombreDe={nombreDe}
          rolDe={rolDe}
          modalidadDe={modalidadDe}
          acciones={acciones}
          subsalaId={cierreId}
          onCerrar={() => setCierreId(null)}
        />
      )}

      {cerrarTodos && (
        <CerrarTodosModal
          grupos={todos.filter((s) => s.estado !== 'cerrada')}
          acciones={acciones}
          onCerrar={() => setCerrarTodos(false)}
        />
      )}
    </>
  )
}

function CerrarTodosModal({ grupos, acciones, onCerrar }) {
  const [conclusion, setConclusion] = useState('')

  return (
    <div className="fondo-modal" onClick={onCerrar}>
      <div className="caja-modal" onClick={(e) => e.stopPropagation()}>
        <div className="d-flex align-items-baseline justify-content-between gap-2">
          <span className="eyebrow">Cerrar todos los grupos</span>
          <button className="accion" onClick={onCerrar} aria-label="Cerrar">
            <Cruz tamanio={14} />
          </button>
        </div>
        <p className="dato mt-2">
          Se cierran los {grupos.length} grupos que siguen abiertos con la misma conclusión.
        </p>

        <textarea
          className="form-control mb-2"
          rows={2}
          placeholder="Conclusión de la docente para todos los grupos."
          value={conclusion}
          onChange={(e) => setConclusion(e.target.value)}
        />
        <button
          className="btn btn-acento"
          onClick={() => {
            grupos.forEach((g) => acciones.cerrarSubsala(g.id, conclusion))
            onCerrar()
          }}
        >
          Cerrar {grupos.length} grupos
        </button>
      </div>
    </div>
  )
}

function TarjetaGrupo({ grupo, datos, usuarioId, esDocente, nombreDe, modalidadDe, acciones, onCerrar }) {
  const [archivo, setArchivo] = useState('')
  const [texto, setTexto] = useState('')
  const [editarRoles, setEditarRoles] = useState(false)
  const modalidad = modalidadDe(grupo)
  const cerrada = grupo.estado === 'cerrada'
  const puedeParticipar = esDocente || grupo.integrantes.includes(usuarioId)
  const mensajes = datos.mensajes.filter((m) => m.subsalaId === grupo.id)

  function enviar() {
    acciones.enviarMensaje(texto, null, grupo.id)
    setTexto('')
  }

  return (
    <div className="panel h-100">
      <div
        className="d-flex align-items-baseline gap-2 p-3 pb-2"
        style={{ borderBottom: '1px solid var(--borde)' }}
      >
        <span className="titular" style={{ fontSize: 15 }}>
          {grupo.nombre}
        </span>
        <span className="marbete marbete-neutro">{modalidad.nombre}</span>
        <span className="dato ms-auto" style={{ fontSize: 11 }}>
          {grupo.integrantes.length} integrantes
        </span>
      </div>

      <div className="p-3">
        {cerrada && <span className="sello verde mb-2 d-inline-block">cerrado</span>}

        {grupo.pregunta && <div className="dato mb-2">{grupo.pregunta}</div>}

        <div className="row g-1">
          {grupo.integrantes.map((id) => {
            const rolId = Object.keys(grupo.roles || {}).find((r) => grupo.roles[r] === id)
            const rol = datos.roles.find((r) => r.id === rolId)
            return (
              <div
                className="col-12 col-sm-6 d-flex align-items-center gap-2"
                key={id}
                style={{ fontSize: 13 }}
              >
                {nombreDe(id)}
                {!modalidad.sinRoles && rol && (
                  <span className="marbete marbete-neutro">{rol.nombre}</span>
                )}
              </div>
            )
          })}
          {grupo.integrantes.length === 0 && <div className="dato">Vacío.</div>}
        </div>

        {/* El reparto se puede rehacer sobre el grupo ya publicado: alguien
            falta, cambia de rol o quedó mal asignado en el sorteo. */}
        {!modalidad.sinRoles && esDocente && !cerrada && (
          <>
            <div className="d-flex align-items-baseline justify-content-between gap-2 mt-3">
              <span className="eyebrow">Roles</span>
              <button
                className="accion accion-acento"
                onClick={() => setEditarRoles((v) => !v)}
              >
                {editarRoles ? 'Listo' : 'Editar roles'}
              </button>
            </div>

            {editarRoles && (
              <div className="row g-2 mt-1">
                {datos.roles.map((r) => (
                  <div className="col-12 col-sm-4" key={r.id}>
                    <div className="field">
                      <label htmlFor={`rol-${grupo.id}-${r.id}`}>{r.nombre}</label>
                      <select
                        id={`rol-${grupo.id}-${r.id}`}
                        className="form-select form-select-sm"
                        value={grupo.roles?.[r.id] || ''}
                        onChange={(e) =>
                          acciones.asignarRolSubsala(
                            grupo.id,
                            r.id,
                            e.target.value ? Number(e.target.value) : null
                          )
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
            )}
          </>
        )}

        {!modalidad.sinRoles && (
          <div className="field mt-3">
            <label htmlFor={`tarea-${grupo.id}`}>Subir tarea del subgrupo</label>
            <input
              id={`tarea-${grupo.id}`}
              type="file"
              className="form-control form-control-sm"
              onChange={(e) => setArchivo(e.target.files?.[0]?.name || '')}
            />
            {archivo && (
              <div className="dato mt-1 d-flex align-items-center gap-2" style={{ fontSize: 11 }}>
                <Subir tamanio={11} color="var(--verde)" />
                {archivo} cargado.
              </div>
            )}
          </div>
        )}

        {cerrada && grupo.conclusion && (
          <div className="dato mt-3" style={{ fontStyle: 'italic' }}>
            “{grupo.conclusion}”
          </div>
        )}

        <div className="mt-3" style={{ borderTop: '1px solid var(--borde)', paddingTop: 10 }}>
          <div className="eyebrow mb-2">Conversación del grupo</div>

          <div style={{ maxHeight: 220, overflowY: 'auto' }}>
            {mensajes.length === 0 ? (
              <div className="dato">Todavía nadie escribió acá.</div>
            ) : (
              mensajes.map((m) => {
                const esDelDocente = m.autorId === 0
                return (
                  <div key={m.id} className="d-flex align-items-start gap-2 py-1">
                    <span
                      className={`avatar ${esDelDocente ? 'docente' : ''}`}
                      style={{ width: 24, height: 24, fontSize: 10 }}
                    >
                      {iniciales(nombreDe(m.autorId))}
                    </span>
                    <div className="flex-fill" style={{ minWidth: 0 }}>
                      <span className="titular" style={{ fontSize: 12 }}>
                        {nombreDe(m.autorId)}
                      </span>{' '}
                      <span className="dato" style={{ fontSize: 11 }}>
                        {m.hora}
                      </span>
                      <div style={{ fontSize: 13 }}>{m.texto}</div>
                    </div>
                  </div>
                )
              })
            )}
          </div>

          {!cerrada && puedeParticipar && (
            <div className="d-flex gap-2 mt-2">
              <input
                className="form-control form-control-sm"
                placeholder="Escribir al grupo…"
                maxLength={280}
                value={texto}
                onChange={(e) => setTexto(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && enviar()}
              />
              <button className="btn btn-acento btn-sm" onClick={enviar} disabled={!texto.trim()}>
                Enviar
              </button>
            </div>
          )}
        </div>

        <button className="accion accion-acento mt-3" onClick={onCerrar}>
          {cerrada ? 'Ver cierre' : 'Cerrar grupo'}
        </button>
      </div>
    </div>
  )
}

function CrearGrupoModal({ datos, nombreDe, acciones, onCerrar }) {
  const modalidadesElegibles = datos.modalidades.filter((m) => m.id !== 'general')

  const [tipo, setTipo] = useState(modalidadesElegibles[0].id)
  const [modo, setModo] = useState('azar')
  const [porGrupo, setPorGrupo] = useState(4)
  const [cantidadGrupos, setCantidadGrupos] = useState('')
  const [sorteo, setSorteo] = useState(0)
  const [horaSorteo, setHoraSorteo] = useState('')
  const [publicado, setPublicado] = useState('')
  const [activo, setActivo] = useState(0)
  const [grupos, setGrupos] = useState([])

  const modalidad = datos.modalidades.find((m) => m.id === tipo) || modalidadesElegibles[0]
  const total = datos.estudiantes.length
  const cantidad = Math.max(1, Math.ceil(total / porGrupo))
  const resto = total % porGrupo

  const asignados = grupos.flatMap((g) => g.integrantes)
  const sinAsignar = datos.estudiantes.filter((e) => !asignados.includes(e.id))
  const completo = grupos.length > 0 && sinAsignar.length === 0

  const conRol = grupos.filter((g) => Object.keys(g.roles).length > 0).length

  const hora = () =>
    new Date().toLocaleTimeString('es-AR', { hour: '2-digit', minute: '2-digit' })

  function armar(n, unidad = modalidad.unidad) {
    const mezcla = [...datos.estudiantes].sort(() => Math.random() - 0.5)
    const cuantos = Math.max(1, Math.ceil(mezcla.length / n))
    const nuevos = Array.from({ length: cuantos }, (_, i) => ({
      nombre: `${unidad} ${i + 1}`,
      integrantes: [],
      consigna: '',
      roles: {},
    }))
    mezcla.forEach((e, i) => nuevos[i % cuantos].integrantes.push(e.id))
    return nuevos
  }

  // Requiere un click explícito: nada se arma solo con tipear un número.
  function crearAlAzar() {
    setGrupos(armar(porGrupo))
    setSorteo((n) => n + 1)
    setHoraSorteo(hora())
    setPublicado('')
  }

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
    setGrupos((gs) => gs.map((g, i) => ({ ...g, nombre: `${m.unidad} ${i + 1}` })))
    setPublicado('')
  }

  function iniciarPersonalizado(n) {
    setGrupos(
      Array.from({ length: Math.max(1, Math.ceil(total / n)) }, (_, i) => ({
        nombre: `${modalidad.unidad} ${i + 1}`,
        integrantes: [],
        consigna: '',
        roles: {},
      }))
    )
    setActivo(0)
    setPublicado('')
  }

  function cambiarModo(nuevo) {
    setModo(nuevo)
    if (nuevo === 'dedo') iniciarPersonalizado(porGrupo)
    else setGrupos([])
  }

  function cambiarPorGrupo(valor) {
    const n = Math.max(1, Number(valor) || 1)
    setPorGrupo(n)
    setCantidadGrupos('')
    if (modo === 'dedo') iniciarPersonalizado(n)
  }

  function cambiarPorCantidadGrupos(valor) {
    setCantidadGrupos(valor)
    const n = Number(valor)
    if (!n || n < 1) return
    const n2 = Math.max(1, Math.ceil(total / n))
    setPorGrupo(n2)
    if (modo === 'dedo') iniciarPersonalizado(n2)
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
    <div className="fondo-modal" onClick={onCerrar}>
      <div className="caja-modal caja-modal-ancha" onClick={(e) => e.stopPropagation()}>
        <div className="d-flex align-items-baseline justify-content-between gap-2">
          <span className="eyebrow">Armar {modalidad.plural}</span>
          <button className="accion" onClick={onCerrar} aria-label="Cerrar">
            <Cruz tamanio={14} />
          </button>
        </div>
        <div className="dato mt-1">
          {datos.catedra} · {datos.curso} · {total} integrantes
        </div>

        <div className="panel p-3 mt-3">
          <div className="eyebrow mb-2">Para qué</div>
          <div className="row g-2">
            {modalidadesElegibles.map((m) => (
              <div className="col-6" key={m.id}>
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
            onClick={() => cambiarModo('azar')}
          >
            Al azar
          </button>
          <button
            className={`pestania ${modo === 'dedo' ? 'activa' : ''}`}
            onClick={() => cambiarModo('dedo')}
          >
            Personalizado
          </button>
        </nav>

        <div className="panel p-3">
          <div className="row g-2">
            <div className="col-12 col-sm-6">
              <div className="field">
                <label htmlFor="grp-porgrupo">Alumnos por {modalidad.unidad.toLowerCase()}</label>
                <input
                  id="grp-porgrupo"
                  type="number"
                  min={1}
                  max={total}
                  className="form-control"
                  value={porGrupo}
                  onChange={(e) => cambiarPorGrupo(e.target.value)}
                />
                <div className="dato mt-1" style={{ fontSize: 11 }}>
                  Se crearán {cantidad} {modalidad.plural}.
                </div>
              </div>
            </div>
            <div className="col-12 col-sm-6">
              <div className="field">
                <label htmlFor="grp-cantidad">Cantidad de {modalidad.plural}</label>
                <input
                  id="grp-cantidad"
                  type="number"
                  min={1}
                  max={total}
                  className="form-control"
                  value={cantidadGrupos}
                  placeholder={String(cantidad)}
                  onChange={(e) => cambiarPorCantidadGrupos(e.target.value)}
                />
                <div className="dato mt-1" style={{ fontSize: 11 }}>
                  Cada {modalidad.unidad.toLowerCase()} tendrá {porGrupo} alumnos.
                </div>
              </div>
            </div>
          </div>

          {resto > 0 && (
            <div className="dato mt-2">
              {total} no se divide justo por {porGrupo}: {resto} {modalidad.plural.slice(0, -1)}
              {resto > 1 ? 's quedan' : ' queda'} con uno más.
            </div>
          )}

          {modo === 'azar' && (
            <button
              className="btn btn-acento d-flex align-items-center gap-2 mt-3"
              onClick={crearAlAzar}
            >
              <Sortear tamanio={15} />
              {grupos.length === 0 ? 'Crear grupos al azar' : 'Volver a sortear'}
            </button>
          )}
        </div>

        {grupos.length > 0 && (
          <>
            {modalidad.sinRoles ? (
              <div className="panel p-3 mt-3 dato">
                Modalidad presencial: se arman los {modalidad.plural} sin roles específicos.
              </div>
            ) : (
              <>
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
              </>
            )}

            {modo === 'azar' ? (
              <>
                <div className="eyebrow pt-2 pb-1">
                  {sorteo > 0 ? `Sorteo ${sorteo} · ${horaSorteo}` : `${modalidad.unidad}s actuales`}
                </div>
                {grupos.map((g, i) => (
                  <TarjetaArmado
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

                {grupos.map((g, i) => (
                  <div
                    key={i}
                    className="mt-2"
                    style={{ border: `1px solid ${i === activo ? 'var(--tinta)' : 'var(--borde)'}` }}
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
                        {g.integrantes.length >= porGrupo
                          ? 'Completo'
                          : i === activo
                            ? 'Cargando acá'
                            : 'Tocá para cargar'}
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
                        {!modalidad.sinRoles && (
                          <RepartoRoles
                            grupo={g}
                            indice={i}
                            datos={datos}
                            nombreDe={nombreDe}
                            asignarRol={asignarRol}
                          />
                        )}
                        {!modalidad.sinConsigna && (
                          <ConsignaGrupo
                            grupo={g}
                            indice={i}
                            modalidad={modalidad}
                            editarConsigna={editarConsigna}
                          />
                        )}
                      </>
                    ) : (
                      <div className="dato p-3">
                        Vacío. Tocá un nombre de arriba con este {modalidad.unidad.toLowerCase()}{' '}
                        activo.
                      </div>
                    )}
                  </div>
                ))}
              </>
            )}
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
                {modalidad.unidad}s publicados en la sala
              </div>
              <div className="dato mt-1" style={{ fontSize: 11.5 }}>
                {publicado}
              </div>
            </div>
          </div>
        ) : (
          grupos.length > 0 && (
            <div className="barra-inferior mt-3">
              <button
                className="btn btn-acento btn-bloque"
                style={{ minHeight: 44 }}
                disabled={!completo}
                onClick={() => {
                  acciones.publicarGrupos(grupos, tipo)
                  setPublicado(`Publicado a las ${hora()} en la sala.`)
                }}
              >
                {completo ? 'Publicar en la sala' : `Faltan ${sinAsignar.length} por asignar`}
              </button>
            </div>
          )
        )}
      </div>
    </div>
  )
}

function TarjetaArmado({ grupo, indice, datos, nombreDe, modalidad, asignarRol, editarConsigna }) {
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
              {!modalidad.sinRoles && rol && (
                <span className="marbete marbete-neutro">{rol.nombre}</span>
              )}
            </div>
          )
        })}
        {grupo.integrantes.length === 0 && <div className="dato">Vacío.</div>}
      </div>

      {!modalidad.sinRoles && (
        <RepartoRoles
          grupo={grupo}
          indice={indice}
          datos={datos}
          nombreDe={nombreDe}
          asignarRol={asignarRol}
        />
      )}
      {!modalidad.sinConsigna && (
        <ConsignaGrupo
          grupo={grupo}
          indice={indice}
          modalidad={modalidad}
          editarConsigna={editarConsigna}
        />
      )}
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
          maxLength={140}
          value={grupo.consigna}
          onChange={(e) => editarConsigna(indice, e.target.value)}
        />
      </div>
    </div>
  )
}
