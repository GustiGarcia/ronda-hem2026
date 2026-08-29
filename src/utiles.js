// Dos letras para el avatar del hilo: inicial del nombre e inicial del apellido.
export function iniciales(nombre = '') {
  const partes = nombre.trim().split(/\s+/)
  const primera = partes[0]?.[0] || ''
  const segunda = partes.length > 1 ? partes[partes.length - 1][0] : ''
  return (primera + segunda).toUpperCase()
}

const DIAS = ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado']
const MESES = [
  'enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio',
  'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre',
]

// Rótulo del separador de día del hilo: «martes 8 de septiembre».
export function fechaLarga(fecha = new Date()) {
  return `${DIAS[fecha.getDay()]} ${fecha.getDate()} de ${MESES[fecha.getMonth()]}`
}
