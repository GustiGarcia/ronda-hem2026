# Ronda

**Espacio de intercambio escolar.**

Ronda es un aula virtual donde la clase sigue conversando después del timbre. Organiza el curso en subsalas de trabajo, con roles rotativos por integrante, y un registro de convivencia que unifica lo que pasa en el aula presencial con lo que pasa en el foro.

🔗 **Demo:** https://gustigarcia.github.io/ronda-hem2026/

---

## El problema

Los foros educativos pierden el objetivo pedagógico: se escribe para cumplir la consigna y no para debatir, cada intervención se dirige al docente evaluador y no a los compañeros, y el hilo queda abierto sin ninguna instancia de cierre. En un curso de treinta, además, la responsabilidad individual se diluye.

## Qué propone Ronda

**Subsalas con roles.** El docente arma grupos reducidos —al azar o a mano— y cada integrante recibe un rol con una tarea concreta: moderador, relator, sintetizador, cuestionador. La rotación evita que siempre sea el mismo el que modera o el que se cuelga.

**Un legajo, dos entornos.** Las observaciones de convivencia que surgen en el aula presencial y las que surgen en el foro van al mismo historial del estudiante. Tres tarjetas —verde, amarilla, roja— y la roja siempre habilita una instancia de descargo antes de resolverse.

**Un panel que mide interacción real, no participación.** No cuenta cuántos mensajes escribe cada uno, sino a quién le habla: si responde a un compañero o solo al docente. Esa es la señal de si hay debate genuino o cumplimiento de consigna.

**Cierre con metacognición.** El docente cierra el hilo y pide síntesis: qué idea de un compañero te hizo cambiar algo, qué pregunta te queda abierta. La idea deja de quedar en el aire.

## Estado del proyecto

Prototipo funcional desarrollado durante la Hackathon EduTech Mendoza 2026. No es un producto terminado.

### Pantallas

- **Sala** — el foro de la cátedra, por subsala
- **Grupos** — armado de subsalas al azar o a dedo, con roles
- **Aula** — registro de tarjetas originadas en la clase presencial
- **Interacción** — panel agregado por estudiante
- **Legajo** — historial unificado con instancia de descargo
- **Cierre** — síntesis metacognitiva del hilo

## Tecnología

React + Vite + Bootstrap. Sin backend: el estado vive en memoria del navegador, con datos de prueba precargados.

```bash
npm install
npm run dev
```

### Deploy

```bash
npm run deploy
```

Publica el build en la rama `gh-pages`, servida por GitHub Pages.

## Pendientes

- Persistencia y backend
- Autenticación contra el padrón de estudiantes de la escuela
- Funcionamiento offline con sincronización posterior
- Canal de audio para las intervenciones del foro

## Marco normativo

Ronda no crea un régimen disciplinario propio: se apoya en los acuerdos de convivencia que cada institución ya tiene. El catálogo de faltas es configurable por escuela, y cualquier implementación real requiere aval del equipo directivo y consentimiento informado de las familias sobre qué se registra y quién accede.

## Equipo — Los Simuladores

Desarrollado durante la Hackathon EduTech Mendoza 2026, organizada por el IES 9-023 de Maipú y el IES Tomás Alva Edison.

- Ulises Daniel Nuñez — Capitán 
- Nydia Vitale — Comunicadora, pregunta clave y pitch
- Matías Amat Sánchez — Facilitador, meta
- Guillermo Juliá — Desarrollador, problemática
- Gustavo Alejandro García — Programador, diseño
  
