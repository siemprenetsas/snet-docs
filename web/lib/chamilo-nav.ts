/** Agrupaciones de Chamilo en el menú, como en Páginas web. */
export const chamiloSectionHrefs = [
  '/docs/chamilo/pasos-iniciales',
  '/docs/chamilo/pagina-principal',
  '/docs/chamilo/descripcion-del-curso',
  '/docs/chamilo/documentos',
  '/docs/chamilo/lecciones',
  '/docs/chamilo/enlaces',
  '/docs/chamilo/ejercicios',
  '/docs/chamilo/foros',
  '/docs/chamilo/usuarios',
  '/docs/chamilo/tareas',
  '/docs/chamilo/capacitacion',
] as const;

export const chamiloSectionByName: Record<string, string> = {
  'Pasos iniciales': '/docs/chamilo/pasos-iniciales',
  'Página principal del curso': '/docs/chamilo/pagina-principal',
  'Descripción del curso': '/docs/chamilo/descripcion-del-curso',
  Documentos: '/docs/chamilo/documentos',
  Lecciones: '/docs/chamilo/lecciones',
  Enlaces: '/docs/chamilo/enlaces',
  Ejercicios: '/docs/chamilo/ejercicios',
  Foros: '/docs/chamilo/foros',
  Usuarios: '/docs/chamilo/usuarios',
  Tareas: '/docs/chamilo/tareas',
  Capacitación: '/docs/chamilo/capacitacion',
};
