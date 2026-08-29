import { useState } from 'react'
import initial from './data/initial.json'
import cursosIniciales from './data/cursos.json'
import Marca from './componentes/Marca'
import { Usuario, Volver } from './componentes/Iconos'
import Login from './vistas/Login'
import DashboardDocente from './vistas/DashboardDocente'
import DashboardEstudiante from './vistas/DashboardEstudiante'
import Perfil from './componentes/Perfil'
import Alumnos from './vistas/Alumnos'
import Sala from './vistas/Sala'
import Grupos from './vistas/Grupos'
import Informe from './vistas/Informe'

const SALA_GENERAL_ID = 0

export default function App() {
  const [pantalla, setPantalla] = useState('login')
  const [rol, setRol] = useState(null)
  const [cursoActivo, setCursoActivo] = useState(null)
  const [cursos, setCursos] = useState(cursosIniciales)
  // Vive acá y no en CursoApp para que lo que carga la docente siga estando al
  // cambiar de rol: es lo que permite mostrar la vuelta completa en la demo.
  const [datos, setDatos] = useState(initial)

  function elegirRol(nuevoRol) {
    setRol(nuevoRol)
    setPantalla(nuevoRol === 'docente' ? 'dashboardDocente' : 'dashboardEstudiante')
  }

  function entrarCurso(curso) {
    setCursoActivo(curso)
    setPantalla('curso')
  }

  function volverADashboard() {
    setCursoActivo(null)
    setPantalla(rol === 'docente' ? 'dashboardDocente' : 'dashboardEstudiante')
  }

  function salir() {
    setRol(null)
    setCursoActivo(null)
    setPantalla('login')
  }

  function crearCurso({ nombre, curso }) {
    const id = cursos.reduce((max, c) => (c.id > max ? c.id : max), 0) + 1
    setCursos((cs) => [...cs, { id, nombre, curso, alumnos: 0, activo: false }])
  }

  if (pantalla === 'login') {
    return (
      <div className="container px-3" style={{ maxWidth: 880 }}>
        <Login onElegirRol={elegirRol} />
      </div>
    )
  }

  if (pantalla === 'dashboardDocente') {
    return (
      <div className="container px-3" style={{ maxWidth: 880 }}>
        <DashboardDocenteConPerfil
          datos={datos}
          cursos={cursos}
          onEntrarCurso={entrarCurso}
          onCrearCurso={crearCurso}
          onSalir={salir}
        />
      </div>
    )
  }

  if (pantalla === 'dashboardEstudiante') {
    // Prototipo: un estudiante ve como propios los cursos marcados como activos.
    const misCursos = cursos.filter((c) => c.activo)
    return (
      <div className="container px-3" style={{ maxWidth: 880 }}>
        <DashboardEstudianteConPerfil
          datos={datos}
          cursos={misCursos}
          onEntrarCurso={entrarCurso}
          onSalir={salir}
        />
      </div>
    )
  }

  return (
    <div className="container px-3" style={{ maxWidth: 880 }}>
      <CursoApp
        rol={rol}
        cursoMeta={cursoActivo}
        datos={datos}
        setDatos={setDatos}
        onVolver={volverADashboard}
        onSalir={salir}
      />
    </div>
  )
}

function DashboardDocenteConPerfil({ datos, cursos, onEntrarCurso, onCrearCurso, onSalir }) {
  const [verPerfil, setVerPerfil] = useState(false)
  return (
    <>
      <DashboardDocente
        cursos={cursos}
        nombreDocente={datos.docente.nombre}
        onEntrarCurso={onEntrarCurso}
        onCrearCurso={onCrearCurso}
        onVerPerfil={() => setVerPerfil(true)}
      />
      {verPerfil && (
        <Perfil
          rol="docente"
          datos={datos}
          usuarioId={0}
          nombreDe={() => datos.docente.nombre}
          onCerrar={() => setVerPerfil(false)}
          onSalir={onSalir}
        />
      )}
    </>
  )
}

function DashboardEstudianteConPerfil({ datos, cursos, onEntrarCurso, onSalir }) {
  const [verPerfil, setVerPerfil] = useState(false)
  const alumno = datos.estudiantes[0]
  return (
    <>
      <DashboardEstudiante
        cursos={cursos}
        nombreAlumno={alumno.nombre}
        onEntrarCurso={onEntrarCurso}
        onVerPerfil={() => setVerPerfil(true)}
      />
      {verPerfil && (
        <Perfil
          rol="estudiante"
          datos={datos}
          usuarioId={alumno.id}
          nombreDe={() => alumno.nombre}
          onCerrar={() => setVerPerfil(false)}
          onSalir={onSalir}
        />
      )}
    </>
  )
}

function CursoApp({ rol, cursoMeta, datos, setDatos, onVolver, onSalir }) {
  const esDocente = rol === 'docente'
  const [usuarioId] = useState(esDocente ? 0 : datos.estudiantes[0].id)
  const [vista, setVista] = useState('sala')
  const [verPerfil, setVerPerfil] = useState(false)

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
    datos.modalidades.find((m) => m.id === (sala?.tipo || 'general')) ||
    datos.modalidades[0]

  const ahora = () =>
    new Date().toLocaleTimeString('es-AR', { hour: '2-digit', minute: '2-digit' })

  const nuevoId = (lista) =>
    lista.reduce((max, item) => (item.id > max ? item.id : max), 0) + 1

  function enviarMensaje(texto, respondeA, subsalaId = SALA_GENERAL_ID, autorId = usuarioId) {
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

  function actualizarConsigna(titulo, detalle) {
    setDatos((d) => ({ ...d, consigna: { titulo, detalle } }))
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

  function cerrarSubsala(id, conclusion) {
    setDatos((d) => ({
      ...d,
      subsalas: d.subsalas.map((s) =>
        s.id === id ? { ...s, estado: 'cerrada', conclusion } : s
      ),
    }))
  }

  // Reparto de roles sobre un grupo ya publicado: nadie lleva dos roles en el
  // mismo grupo, así que primero se le saca el que tuviera.
  function asignarRolSubsala(subsalaId, rolId, estudianteId) {
    setDatos((d) => ({
      ...d,
      subsalas: d.subsalas.map((s) => {
        if (s.id !== subsalaId) return s
        const roles = { ...(s.roles || {}) }
        Object.keys(roles).forEach((r) => {
          if (roles[r] === estudianteId) delete roles[r]
        })
        if (estudianteId) roles[rolId] = estudianteId
        else delete roles[rolId]
        return { ...s, roles }
      }),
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
      const general = d.subsalas.find((s) => s.id === SALA_GENERAL_ID)

      const nuevos = grupos.map((g, i) => ({
        id: i + 1,
        nombre: g.nombre,
        tipo,
        pregunta: g.consigna || '',
        integrantes: g.integrantes,
        roles: g.roles || {},
        estado: 'abierta',
        conclusion: '',
      }))

      const subsalas = general ? [general, ...nuevos] : nuevos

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
            subsalaId: SALA_GENERAL_ID,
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
    actualizarConsigna,
    darTarjeta,
    cerrarSubsala,
    asignarRolSubsala,
    guardarSintesis,
    publicarGrupos,
  }

  const comun = { datos, usuarioId, esDocente, nombreDe, rolDe, modalidadDe, acciones }

  const pestanias = esDocente
    ? [
        ['sala', 'Sala'],
        ['grupos', 'Grupos'],
        ['alumnos', 'Alumnos'],
        ['informe', 'Informe'],
      ]
    : [
        ['sala', 'Sala'],
        ['grupos', 'Grupos'],
        ['informe', 'Mi legajo'],
      ]

  const vistaActiva = pestanias.some(([k]) => k === vista) ? vista : 'sala'

  return (
    <>
      <header style={{ borderBottom: '2px solid var(--tinta)', paddingTop: 14 }}>
        <div className="d-flex align-items-center justify-content-between gap-2">
          <button className="accion d-flex align-items-center gap-2" onClick={onVolver}>
            <Volver tamanio={14} />
            Mis cursos
          </button>
          <Marca tamanio={19} />
          <button
            className="accion d-flex align-items-center gap-2"
            onClick={() => setVerPerfil(true)}
          >
            <Usuario tamanio={16} />
          </button>
        </div>

        <div className="mt-3">
          <h1 className="titular" style={{ fontSize: 32 }}>
            {cursoMeta?.nombre || datos.catedra}
          </h1>
          <div className="dato mt-1">
            {cursoMeta?.curso || datos.curso} · Prof. {datos.docente.nombre} ·{' '}
            {datos.estudiantes.length} integrantes
          </div>
        </div>

        <nav className="d-flex flex-wrap pt-3">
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

      <main className="py-3" style={{ paddingBottom: vistaActiva === 'sala' ? 110 : 48 }}>
        {vistaActiva === 'sala' && <Sala {...comun} />}
        {vistaActiva === 'grupos' && <Grupos {...comun} />}
        {vistaActiva === 'alumnos' && <Alumnos datos={datos} setDatos={setDatos} />}
        {vistaActiva === 'informe' && (
          <Informe datos={datos} esDocente={esDocente} usuarioId={usuarioId} />
        )}
      </main>

      {verPerfil && (
        <Perfil
          rol={rol}
          datos={datos}
          usuarioId={usuarioId}
          nombreDe={nombreDe}
          onCerrar={() => setVerPerfil(false)}
          onSalir={onSalir}
        />
      )}
    </>
  )
}
