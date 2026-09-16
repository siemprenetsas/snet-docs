import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, ArrowUpLeft, FileText, Images, LayoutTemplate, Monitor, Users, WandSparkles } from 'lucide-react';
import { SiteFooter } from '@/components/site-footer';
import { SiteHeader } from '@/components/site-header';
import { ProductMark } from '@/components/product-mark';

const sections = [
  { title: 'WordPress', description: 'Qué es, cómo entrar y cómo recuperar el acceso.', href: '/paginas-web/wordpress/que-es-wordpress', icon: LayoutTemplate },
  { title: 'Escritorio', description: 'El panel inicial y las actualizaciones del sitio.', href: '/paginas-web/escritorio/escritorio', icon: Monitor },
  { title: 'Entradas', description: 'Publicar, organizar categorías y etiquetas.', href: '/paginas-web/entradas/todas-las-entradas', icon: FileText },
  { title: 'Medios', description: 'Biblioteca, imágenes y videos del sitio.', href: '/paginas-web/medios/biblioteca', icon: Images },
  { title: 'Usuarios', description: 'Agregar colaboradores y asignar perfiles.', href: '/paginas-web/usuarios/anadir-usuario', icon: Users },
  { title: 'Elementor', description: 'Ventanas emergentes y edición visual.', href: '/paginas-web/elementor/popups', icon: WandSparkles },
];

export function WordPressLanding() {
  return (
    <div className="snet-home snet-product-wordpress">
      <a href="#contenido" className="snet-skip-link">Ir al contenido</a>
      <SiteHeader />
      <main id="contenido">
        <section className="snet-stage snet-wp-hero" aria-labelledby="wp-home-title">
          <div className="snet-wp-hero-media" aria-hidden="true">
            <Image
              src="/images/paginas-web/hero.jpg"
              alt=""
              fill
              priority
              sizes="100vw"
              unoptimized
            />
          </div>
          <div className="snet-stage-inner snet-wp-hero-inner">
            <div className="snet-wp-hero-copy">
              <Link href="/" className="snet-wp-back">
                <ArrowUpLeft aria-hidden="true" />
                Volver al centro de ayuda SIEMPRE.NET
              </Link>
              <p className="snet-hero-kicker">
                <ProductMark slug="paginas-web" placement="hero" />
                Páginas web institucionales
              </p>
              <h1 id="wp-home-title">
                Ayuda de WordPress. <span>El sitio de su institución, paso a paso.</span>
              </h1>
              <p className="snet-hero-lead">
                Consulte cómo entrar al administrador, publicar contenidos, gestionar medios y usar Elementor.
                Este espacio documenta el servicio de páginas web de SIEMPRE.NET.
              </p>
              <div className="snet-hero-actions">
                <Link href="/paginas-web/wordpress/que-es-wordpress" className="snet-btn-primary">
                  Entrar a las guías
                  <ArrowRight aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </section>

        <section className="snet-wp-sections" aria-labelledby="wp-sections-title">
          <div className="snet-wp-sections-inner">
            <p className="snet-eyebrow">Qué encontrará</p>
            <h2 id="wp-sections-title">Seis espacios para administrar su sitio</h2>
            <ul>
              {sections.map(({ title, description, href, icon: Icon }) => (
                <li key={href}>
                  <Link href={href}>
                    <span className="snet-wp-section-icon"><Icon aria-hidden="true" /></span>
                    <strong>{title}</strong>
                    <small>{description}</small>
                    <span>Abrir <ArrowRight aria-hidden="true" /></span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
