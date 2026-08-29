import { useState } from 'react'
import initial from './data/initial.json'
import Marca from './componentes/Marca'
import Sala from './vistas/Sala'
import Presencial from './vistas/Presencial'
import Panel from './vistas/Panel'
import Historial from './vistas/Historial'
import Cierre from './vistas/Cierre'
import Grupos from './vistas/Grupos'

export default function App() {
  const [datos, setDatos] = useState(initial)
  const [usuarioId, setUsuarioId] = useState(0)
  const [subsalaId, setSubsalaId] = useState(1)
  const [vista, setVista] = useState('sala')
  const [verAlumno, setVerAlumno] = useState(1)

  const esDocente = usuarioId === 0

  const nombreDe = (id) =>
    id === 0
      ? datos.docente.nombre
      : (datos.estudiantes.find((e) => e.id === id) || {}).nombre || 'Sin nombre'

  // Qué rol cumple alguien dentro de un grupo: null si no le tocó ninguno.
  const rolDe = (estudianteId, salaId) => {
    const sala = datos.subsalas.find((s) => s.id === salaId)
    if (!sala?.roles) return null
    const rolId = Object.keys(sala.roles).find((r) => sala.roles[r] === estudianteId)
    return datos.roles.find((r) => r.id === rolId) || null
  }

  const modalidadDe = (sala) =>
    datos.modalidades.find((m) => m.id === (sala?.tipo || 'debate')) ||
    datos.modalidades[0]

  const ahora = () =>
    new Date().toLocaleTimeString('es-AR', { hour: '2-digit', minute: '2-digit' })

  const nuevoId = (lista) =>
    lista.reduce((max, item) => (item.id > max ? item.id : max), 0) + 1

  function enviarMensaje(texto, respondeA, autorId = usuarioId) {
    if (!texto.trim()) return
    setDatos((d) => ({
      ...d,
      mensajes: [
        ...d.mensajes,
        {
          id: nuevoId(d.mensajes),
          autorId,
          subsalaId,
          respondeA: respondeA ?? null,
          texto: texto.trim(),
          hora: ahora(),
        },
      ],
    }))
  }

  function darTarjeta({ estudianteId, tipo, motivo, nota, origen, mensajeId = null, notifica = [] }) {
    setDatos((d) => {
      const id = nuevoId(d.tarjetas)
      const nuevas = [
        {
          id,
          estudianteId,
          tipo,
          motivo,
          nota: nota || '',
          origen,
          mensajeId,
          notifica,
          hora: ahora(),
          estado: tipo === 'roja' ? 'pendiente_descargo' : 'registrada',
          descargo: '',
          resolucion: '',
        },
      ]

      if (tipo === 'amarilla') {
        const amarillas =
          d.tarjetas.filter(
            (t) => t.estudianteId === estudianteId && t.tipo === 'amarilla'
          ).length + 1
        const acumuladas = d.tarjetas.filter(
          (t) => t.estudianteId === estudianteId && t.motivo.startsWith('Acumulación')
        ).length
        if (amarillas >= 2 && acumuladas < Math.floor(amarillas / 2)) {
          nuevas.push({
            id: id + 1,
            estudianteId,
            tipo: 'roja',
            motivo: 'Acumulación de dos amarillas',
            nota: 'Generada automáticamente por el sistema.',
            origen: 'sistema',
            mensajeId: null,
            notifica: ['Preceptoría'],
            hora: ahora(),
            estado: 'pendiente_descargo',
            descargo: '',
            resolucion: '',
          })
        }
      }

      return { ...d, tarjetas: [...d.tarjetas, ...nuevas] }
    })
  }

  function presentarDescargo(tarjetaId, texto) {
    if (!texto.trim()) return
    setDatos((d) => ({
      ...d,
      tarjetas: d.tarjetas.map((t) =>
        t.id === tarjetaId ? { ...t, descargo: texto.trim(), estado: 'en_revision' } : t
      ),
    }))
  }

  function resolverTarjeta(tarjetaId, decision, texto) {
    setDatos((d) => ({
      ...d,
      tarjetas: d.tarjetas.map((t) =>
        t.id === tarjetaId ? { ...t, estado: decision, resolucion: texto || '' } : t
      ),
    }))
  }

  function cerrarSubsala(id, conclusion) {
    setDatos((d) => ({
      ...d,
      subsalas: d.subsalas.map((s) =>
        s.id === id ? { ...s, estado: 'cerrada', conclusion } : s
      ),
    }))
  }

  function guardarSintesis(id, estudianteId, cambio, pregunta) {
    setDatos((d) => ({
      ...d,
      sintesis: [
        ...d.sintesis.filter(
          (s) => !(s.subsalaId === id && s.estudianteId === estudianteId)
        ),
        { subsalaId: id, estudianteId, cambio, pregunta, hora: ahora() },
      ],
    }))
  }

  function publicarGrupos(grupos, tipo = 'debate') {
    setDatos((d) => {
      const modalidad = d.modalidades.find((m) => m.id === tipo) || d.modalidades[0]

      const subsalas = grupos.map((g, i) => ({
        id: i + 1,
        nombre: g.nombre,
        tipo,
        pregunta: g.consigna || '',
        integrantes: g.integrantes,
        roles: g.roles || {},
        estado: 'abierta',
        conclusion: '',
      }))

      // Cada integrante se lista con su rol al lado, para que el reparto quede
      // asentado en el hilo y no solo en la pantalla de quien armó los grupos.
      const detalle = grupos
        .map((g) => {
          const gente = g.integrantes.map((id) => {
            const rolId = Object.keys(g.roles || {}).find((r) => g.roles[r] === id)
            const rol = d.roles.find((r) => r.id === rolId)
            return rol ? `${nombreDe(id)} (${rol.nombre})` : nombreDe(id)
          })
          return `${g.nombre}: ${gente.join(', ')}`
        })
        .join(' · ')

      return {
        ...d,
        subsalas,
        mensajes: [
          ...d.mensajes,
          {
            id: nuevoId(d.mensajes),
            autorId: 0,
            subsalaId: 1,
            respondeA: null,
            texto: `${modalidad.unidad}s publicados ${modalidad.frase}. ${detalle}`,
            hora: ahora(),
            sistema: true,
          },
        ],
      }
    })
  }

  const acciones = {
    enviarMensaje,
    darTarjeta,
    presentarDescargo,
    resolverTarjeta,
    cerrarSubsala,
    guardarSintesis,
    publicarGrupos,
  }

  const comun = { datos, usuarioId, esDocente, nombreDe, rolDe, modalidadDe, acciones }

  const pestanias = esDocente
    ? [
        ['sala', 'Sala'],
        ['grupos', 'Grupos'],
        ['presencial', 'Aula'],
        ['panel', 'Interacción'],
        ['historial', 'Legajo'],
        ['cierre', 'Cierre'],
      ]
    : [
        ['sala', 'Sala'],
        ['historial', 'Mi legajo'],
        ['cierre', 'Cierre'],
      ]

  const vistaActiva = pestanias.some(([k]) => k === vista) ? vista : 'sala'

  return (
    <div className="container px-3" style={{ maxWidth: 880 }}>
      <header style={{ borderBottom: '2px solid var(--tinta)', paddingTop: 14 }}>
        <div className="d-flex align-items-center justify-content-between gap-2">
          <Marca tamanio={19} />
          <span className="eyebrow">{datos.escuela}</span>
        </div>

        <div className="mt-3">
          <h1 className="titular" style={{ fontSize: 32 }}>
            {datos.catedra}
          </h1>
          <div className="dato mt-1">
            {datos.curso} · Prof. {datos.docente.nombre} ·{' '}
            {datos.estudiantes.length} integrantes
          </div>
        </div>

        <div className="d-flex align-items-center flex-wrap gap-3 py-3">
          <div className="seg">
            <label className="seg-opt" style={{ minHeight: 36 }}>
              <input
                type="radio"
                name="rol"
                checked={esDocente}
                onChange={() => setUsuarioId(0)}
              />
              Docente
            </label>
            <label className="seg-opt" style={{ minHeight: 36 }}>
              <input
                type="radio"
                name="rol"
                checked={!esDocente}
                onChange={() => setUsuarioId(verAlumno)}
              />
              Estudiante
            </label>
          </div>

          {esDocente ? (
            <span className="dato">Ves las herramientas de convivencia</span>
          ) : (
            <label className="d-flex align-items-center gap-2 dato mb-0">
              Como
              <select
                className="form-select form-select-sm w-auto"
                value={usuarioId}
                onChange={(e) => {
                  const id = Number(e.target.value)
                  setUsuarioId(id)
                  setVerAlumno(id)
                }}
              >
                {datos.estudiantes.map((e) => (
                  <option key={e.id} value={e.id}>
                    {e.nombre}
                  </option>
                ))}
              </select>
              {datos.curso}
            </label>
          )}
        </div>

        <nav className="d-flex flex-wrap">
          {pestanias.map(([clave, texto]) => (
            <button
              key={clave}
              className={`pestania ${vistaActiva === clave ? 'activa' : ''}`}
              onClick={() => setVista(clave)}
            >
              {texto}
            </button>
          ))}
        </nav>
      </header>

      <main className="py-3 pb-5">
        {vistaActiva === 'sala' && (
          <Sala {...comun} subsalaId={subsalaId} setSubsalaId={setSubsalaId} />
        )}
        {vistaActiva === 'grupos' && <Grupos {...comun} />}
        {vistaActiva === 'presencial' && <Presencial {...comun} />}
        {vistaActiva === 'panel' && (
          <Panel {...comun} verAlumno={setVerAlumno} irA={setVista} />
        )}
        {vistaActiva === 'historial' && (
          <Historial
            {...comun}
            alumnoId={esDocente ? verAlumno : usuarioId}
            setAlumnoId={setVerAlumno}
          />
        )}
        {vistaActiva === 'cierre' && (
          <Cierre {...comun} subsalaId={subsalaId} setSubsalaId={setSubsalaId} />
        )}
      </main>
    </div>
  )
}
