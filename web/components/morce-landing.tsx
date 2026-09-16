import Link from 'next/link';
import Image from 'next/image';
import {
  ArrowRight,
  ArrowUpLeft,
  Building2,
  FolderKanban,
  GraduationCap,
  HeartHandshake,
  Info,
  LayoutDashboard,
  Settings,
  Shield,
} from 'lucide-react';
import { SiteFooter } from '@/components/site-footer';
import { SiteHeader } from '@/components/site-header';
import { ProductMark } from '@/components/product-mark';

const sections = [
  { title: 'Primeros pasos', description: 'Qué es MORCE y cómo está organizada la capacitación.', href: '/morce/pasos-iniciales/que-es-morce', icon: Info },
  { title: 'Interfaz', description: 'Menús, tablero, perfil y cambio de contraseña.', href: '/morce/interfaz/interfaz-de-usuario', icon: LayoutDashboard },
  { title: 'Institución', description: 'Directivos, docentes, estudiantes y acudientes.', href: '/morce/institucion/comunidad-educativa', icon: Building2 },
  { title: 'Administración', description: 'Procesos básicos para configurar y operar la plataforma.', href: '/morce/administracion/administracion', icon: Settings },
  { title: 'Proyectos', description: 'Promoción y prevención de la ruta de atención integral.', href: '/morce/proyectos/proyectos', icon: FolderKanban },
  { title: 'Orientación', description: 'Registro y seguimiento de atenciones psico-sociales.', href: '/morce/orientacion/orientacion-escolar', icon: HeartHandshake },
  { title: 'Convivencia', description: 'Casos tipo I, II y III, y seguimiento del protocolo.', href: '/morce/convivencia/ruta-de-atencion', icon: Shield },
  { title: 'Capacitación virtual', description: 'Ocho videos, cerca de 90 minutos, en el orden sugerido.', href: '/morce/capacitacion/capacitacion', icon: GraduationCap },
];

export function MorceLanding() {
  return (
    <div className="snet-home snet-product-wordpress snet-product-morce">
      <a href="#contenido" className="snet-skip-link">Ir al contenido</a>
      <SiteHeader />
      <main id="contenido">
        <section className="snet-stage snet-wp-hero" aria-labelledby="morce-home-title">
          <div className="snet-wp-hero-media" aria-hidden="true">
            <Image
              src="/images/morce/hero.jpg"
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
                <ProductMark slug="morce" placement="hero" />
                Orientación y convivencia escolar
              </p>
              <h1 id="morce-home-title">
                Ayuda de MORCE. <span>Ruta de atención, proyectos y seguimiento, paso a paso.</span>
              </h1>
              <p className="snet-hero-lead">
                Consulte cómo registrar casos, orientar a los estudiantes y documentar proyectos de promoción y prevención.
                Este espacio documenta el módulo de orientación y convivencia escolar de SIEMPRE.NET.
              </p>
              <div className="snet-hero-actions">
                <Link href="/morce/pasos-iniciales/que-es-morce" className="snet-btn-primary">
                  Entrar a las guías
                  <ArrowRight aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </section>

        <section className="snet-wp-sections" aria-labelledby="morce-sections-title">
          <div className="snet-wp-sections-inner">
            <p className="snet-eyebrow">Qué encontrará</p>
            <h2 id="morce-sections-title">Ocho espacios para gestionar orientación y convivencia</h2>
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
