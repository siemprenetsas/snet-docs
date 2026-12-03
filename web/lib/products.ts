export type Product = {
  slug: string;
  name: string;
  description: string;
  href: string;
  logo: string;
  logoFit: 'contain' | 'wide';
  featured?: boolean;
  accent: string;
  external?: boolean;
};

/** Origen de este centro de ayuda cuando esté en producción. */
export const helpOrigin = 'https://ayuda.siempre.net.co';

/**
 * Catálogo de productos del centro de ayuda.
 * SINAI va primero y es el único con dominio propio.
 * El resto vive como subrutas de ayuda.siempre.net.co.
 */
export const products: Product[] = [
  {
    slug: 'sinai',
    name: 'SINAI',
    description: 'Sistema de Información Académica Institucional',
    href: 'https://ayudasinai.siempre.net.co/',
    logo: '/images/products/sinai.webp',
    logoFit: 'contain',
    featured: true,
    accent: '#0b2d6b',
    external: true,
  },
  {
    slug: 'chamilo',
    name: 'Chamilo',
    description: 'Plataforma de Educación Virtual LMS',
    href: '/chamilo',
    logo: '/images/products/chamilo.webp',
    logoFit: 'contain',
    accent: '#1aa260',
  },
  {
    slug: 'sistema-electoral',
    name: 'Sistema electoral',
    description: 'Sistema Electoral Estudiantil',
    href: '/sistema-electoral',
    logo: '/images/products/sistema-electoral.webp',
    logoFit: 'contain',
    accent: '#e85d04',
  },
  {
    slug: 'morce',
    name: 'MORCE',
    description: 'Módulo de Orientación y Convivencia Escolar',
    href: '/morce',
    logo: '/images/products/morce.webp',
    logoFit: 'contain',
    accent: '#7b2cbf',
  },
  {
    slug: 'recalh',
    name: 'RECALH',
    description: 'Registro de Calificaciones Históricas',
    href: '/recalh',
    logo: '/images/products/recalh.webp',
    logoFit: 'contain',
    accent: '#111827',
  },
  {
    slug: 'paginas-web',
    name: 'Páginas web',
    description: 'Páginas Web Institucionales',
    href: '/paginas-web',
    logo: '/images/products/paginas-web.svg',
    logoFit: 'contain',
    accent: '#2563eb',
  },
  {
    slug: 'google-workspace',
    name: 'Google Workspace',
    description: 'Google Workspace for Education',
    href: '/google-workspace-for-education',
    logo: '/images/products/google-workspace.webp',
    logoFit: 'wide',
    accent: '#4285f4',
  },
];

export const featuredProduct = products.find((product) => product.featured) ?? products[0];
export const catalogProducts = products.filter((product) => !product.featured);

export function isExternalHref(href: string) {
  return href.startsWith('https://') || href.startsWith('http://');
}

export function isSinaiHref(href: string) {
  const [path] = href.split(/[?#]/);
  return (
    path.startsWith('https://ayudasinai.siempre.net.co') ||
    path.startsWith('http://ayudasinai.siempre.net.co') ||
    path === '/docs/sinai' ||
    path.startsWith('/docs/sinai/') ||
    path === '/sinai' ||
    path.startsWith('/sinai/')
  );
}

export function opensInNewWindow(href: string) {
  return isSinaiHref(href);
}
