# Ronda · aula virtual

Aula virtual con el registro de convivencia integrado: lo que pasa en la sala y
lo que pasa en el aula presencial van al mismo legajo.

React + Vite. Bootstrap aporta la grilla y las utilidades; todo lo visual sale
del sistema de diseño.

```bash
npm install
npm run dev
```

El ejemplo cargado es Psicología del Desarrollo, 1.º año de terciario, 24
estudiantes (`src/data/initial.json`).

## Grupos: para qué y quién es quién

Armar grupos no es solo repartir gente. Ronda pregunta primero **para qué** son,
y eso cambia el vocabulario y el cierre de toda la pantalla:

| Modalidad | Unidad | Cada uno recibe | Cierra con |
| --- | --- | --- | --- |
| **Debate** | Grupo | una pregunta que discutir | una síntesis |
| **Trabajo** | Grupo | una tarea | un cierre |
| **Juego** | Equipo | una consigna | una devolución |

Se agregan en `modalidades` dentro de `initial.json`; no hay nada cableado en el
código.

Dentro de cada grupo se reparten tres **roles**, a mano o al azar:

- **Vocero** — habla por el grupo y presenta la conclusión al curso.
- **Puente** — se asegura de que todos entren. Es el rol que sostiene la tesis de
  Ronda: el círculo que no se cierra.
- **Relator** — registra lo que se acordó.

Nadie lleva dos roles en el mismo grupo. El reparto viaja con la publicación: el
mensaje que la docente deja en el hilo lista a cada integrante con su rol al
lado, y el rol después aparece junto al nombre en cada mensaje y en el cierre.

## Sistema de diseño — Modernist

Plano y arquitectónico, todo en Archivo, un único acento rojo sobre fondo claro,
reglas de 2 px y **radio cero en todos lados**. Nada flota y nada se decora: la
alineación y la fuerza de los divisores organizan la página.

- `src/estilos/modernist.css` — los tokens y las clases del sistema. Es la copia
  de trabajo: todo color, tipografía, espaciado y sombra sale de sus variables
  (`--color-*`, `--font-*`, `--space-*`, `--radius-*`, `--shadow-*`). No escribas
  un hex ni un px que los tokens ya tengan.
- `src/index.css` — la capa de la aplicación: alias en castellano sobre los
  tokens, las clases propias de Ronda (`.mensaje`, `.avatar`, `.sello`,
  `.chip`, `.tipo-registro`…) y el puente que reviste los componentes de
  Bootstrap con el sistema.
- `diseno/sistema/` — el sistema tal como vino, con su `readme.md`. Si cambia el
  sistema, se retoca ahí y se vuelve a copiar a `src/estilos/`.
- `diseno/referencia/` — las pantallas y los lienzos de los que salió esta
  implementación (hilo, armado de grupos, diálogo de observación, logo).

Los íconos son de trazo, al modo [Lucide](https://lucide.dev), en
`src/componentes/Iconos.jsx`.

### La marca

El círculo abre hacia arriba a la derecha: la ronda que deja entrar a alguien
más. Trazo 2,4 sobre caja de 16 · apertura de 9 sobre 39 · nunca se cierra ni se
rellena. Por debajo de 18 px va solo la marca, sin la palabra
(`src/componentes/Marca.jsx`).

## Estructura

| Ruta | Qué hay |
| --- | --- |
| `src/App.jsx` | Estado de toda la app, las acciones y el encabezado con el cambio de rol |
| `src/vistas/Sala.jsx` | El hilo de la cátedra y el diálogo de observación de convivencia |
| `src/vistas/Grupos.jsx` | Modalidad, armado al azar o personalizado, reparto de roles y publicación |
| `src/vistas/Presencial.jsx` | Registro de lo que pasa en el aula |
| `src/vistas/Panel.jsx` | A quién le habla cada estudiante, no cuánto escribe |
| `src/vistas/Historial.jsx` | Legajo de convivencia, con descargo y resolución |
| `src/vistas/Cierre.jsx` | Cierre del grupo, con las preguntas que pide cada modalidad |
| `src/data/initial.json` | Curso, modalidades, roles y datos de ejemplo |

## Convivencia

Tres registros, con el color del sistema: **reconocimiento** (verde),
**atención** (amarillo) y **falta** (rojo). Dos atenciones acumuladas generan
una falta automática. Toda falta abre un descargo del estudiante antes de que la
docente la confirme o la deje sin efecto.
