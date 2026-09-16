/** Títulos de agrupación de Páginas web: siempre visibles, como en SINAI. */
export const wordpressSectionHrefs = [
  '/docs/paginas-web/wordpress',
  '/docs/paginas-web/escritorio',
  '/docs/paginas-web/entradas',
  '/docs/paginas-web/medios',
  '/docs/paginas-web/usuarios',
  '/docs/paginas-web/elementor',
] as const;

export const wordpressSectionByName: Record<string, string> = {
  WordPress: '/docs/paginas-web/wordpress',
  Escritorio: '/docs/paginas-web/escritorio',
  Entradas: '/docs/paginas-web/entradas',
  Medios: '/docs/paginas-web/medios',
  Usuarios: '/docs/paginas-web/usuarios',
  Elementor: '/docs/paginas-web/elementor',
};
