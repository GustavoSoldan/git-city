import type { Translation } from './pt-br'

export const es: Translation = {
  common: {
    username: 'Usuario de GitHub',
    seeCity: 'Ver ciudad',
    language: 'Idioma',
    loading: 'Cargando',
    noLanguage: 'Sin lenguaje',
  },
  home: {
    title: 'Cada GitHub es una ciudad',
    description:
      'Escribe un usuario y recorre la ciudad que ha construido. Cada repositorio es un edificio.',
    examples: 'O visita una de estas:',
    howToRead: 'Cómo leer la ciudad',
    height: 'Altura',
    heightMeaning: 'tamaño del proyecto',
    color: 'Color',
    colorMeaning: 'lenguaje principal',
    windows: 'Ventanas encendidas',
    windowsMeaning: 'actividad reciente',
  },
  city: {
    building: 'Construyendo la ciudad de {{username}}',
    errorTitle: 'No se pudo construir esta ciudad',
    emptyTitle: 'Terreno vacío',
    emptyDescription:
      '{{username}} todavía no tiene repositorios públicos propios.',
    buildings_one: '{{count}} edificio',
    buildings_other: '{{count}} edificios',
    chooseRepo: 'Elegir repositorio',
    legendCommits: 'Altura: commits. Ventanas encendidas: actividad reciente.',
    legendSize:
      'Altura: tamaño del repositorio. Ventanas encendidas: actividad reciente.',
  },
  repo: {
    close: 'Cerrar detalles',
    commits: 'Commits',
    size: 'Tamaño',
    stars: 'Estrellas',
    lastPush: 'Último push',
    neverPushed: 'sin registro',
    open: 'Abrir en GitHub',
  },
  errors: {
    invalid_username: 'Ese nombre de usuario de GitHub no es válido.',
    not_found: 'Usuario no encontrado en GitHub.',
    rate_limited:
      'Se alcanzó el límite de consultas a GitHub. Inténtalo más tarde.',
    unexpected: 'GitHub no respondió como se esperaba. Inténtalo de nuevo.',
    network:
      'No se pudo conectar con el servidor. Inténtalo de nuevo en un momento.',
  },
  notFound: {
    title: 'Esta calle no existe',
    description: 'No se encontró la página o algo falló en el camino.',
    back: 'Volver al inicio',
  },
}
