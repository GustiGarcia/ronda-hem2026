# Ronda

**Espacio de intercambio escolar.**

Ronda es un aula virtual donde la clase sigue conversando después del timbre. Lo que pasa en el aula y lo que pasa en el foro se acompañan desde un mismo lugar, con acuerdos claros y espacio para que cada estudiante sea escuchado antes de cualquier decisión.

---

## El problema

Hoy la convivencia escolar se registra en lugares que no se hablan entre sí. Lo que ocurre en el aula queda en preceptoría, en un cuaderno o en la memoria del docente. Lo que ocurre en los espacios digitales que el curso ya usa no queda registrado en ningún lado.

El resultado es que nadie tiene una mirada completa de la trayectoria de un estudiante. Y cuando hay que tomar una decisión, se toma con información parcial.

## Qué propone Ronda

Un mismo espacio para la conversación de la cátedra y para el registro de convivencia, con tres definiciones de diseño:

**Un solo legajo.** Las observaciones que se cargan desde el aula presencial y las que surgen en el foro van al mismo historial del estudiante. No hay dos registros paralelos.

**Se registra lo bueno, no solo lo malo.** La tarjeta verde reconoce actitudes que sostienen al grupo: ayudar a un compañero, sostener un acuerdo, aportar al trabajo colectivo. Hoy eso no queda escrito en ningún lado.

**Derecho a ser escuchado.** Antes de que una sanción se aplique, el estudiante tiene una instancia de descargo. La decisión no es automática.

## Sistema de tarjetas

| Tarjeta | Para qué |
|---|---|
| Verde | Actitudes positivas y aportes a la convivencia del grupo |
| Amarilla | Llamado de atención sobre un acuerdo de convivencia |
| Roja | Situación grave. Habilita descargo del estudiante antes de resolver |

Cada tarjeta registra su origen (aula presencial o espacio virtual), el motivo tomado de un catálogo acordado, quién la cargó y cuándo.

## Estado del proyecto

Prototipo funcional desarrollado durante la Hackathon EduTech Mendoza 2026. No es un producto terminado.

### Pantallas

- **Sala** — el foro de la cátedra
- **Carga presencial** — registro de tarjetas originadas en el aula
- **Historial** — la trayectoria del estudiante con ambos orígenes unificados
- **Descargo** — instancia de respuesta del estudiante

## Tecnología

React + Vite + Bootstrap.

```bash
npm install
npm run dev
```

## Pendientes

- Persistencia y backend
- Autenticación contra el padrón de estudiantes de la escuela
- Funcionamiento offline con sincronización posterior, pensando en escuelas con conectividad intermitente
- Panel de moderación para el docente

## Marco normativo

Ronda no crea un régimen disciplinario propio: se apoya en los acuerdos de convivencia que cada institución ya tiene. El catálogo de faltas es configurable por escuela, y cualquier implementación real requiere el aval del equipo directivo y consentimiento informado de las familias sobre qué se registra y quién accede.

## Equipo

Desarrollado durante la Hackathon EduTech Mendoza 2026, organizada por el IES 9-023 de Maipú y el IES Tomás Alva Edison.

Equipo interdisciplinario integrado por perfiles de educación física, biología, farmacia, diseño gráfico y comunicación social.
