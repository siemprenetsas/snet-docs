import Link from 'next/link';
import Image from 'next/image';
import {
  ArrowRight,
  ArrowUpLeft,
  CalendarDays,
  FileText,
  History,
  Users,
} from 'lucide-react';
import { SiteFooter } from '@/components/site-footer';
import { SiteHeader } from '@/components/site-header';
import { ProductMark } from '@/components/product-mark';

const sections = [
  { title: 'Introducción', description: 'Qué es RECALH y cómo iniciar sesión.', href: '/recalh/introduccion/que-es-recalh', icon: History },
  { title: 'Cuentas', description: 'Gestión de usuarios de la plataforma.', href: '/recalh/cuentas/gestion-de-usuarios', icon: Users },
  { title: 'Ajustes', description: 'Calendarios, modelos, grados y áreas.', href: '/recalh/ajustes/calendarios', icon: CalendarDays },
  { title: 'Calificaciones', description: 'Estudiantes, notas, recuperaciones y certificado.', href: '/recalh/calificaciones/registrar-estudiantes', icon: FileText },
];

export function RecalhLanding() {
  return (
    <div className="snet-home snet-product-wordpress snet-product-recalh">
      <a href="#contenido" className="snet-skip-link">Ir al contenido</a>
      <SiteHeader />
      <main id="contenido">
        <section className="snet-stage snet-wp-hero" aria-labelledby="recalh-home-title">
          <div className="snet-wp-hero-media" aria-hidden="true">
            <Image
              src="/images/recalh/hero.jpg"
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
                <ProductMark slug="recalh" placement="hero" />
                Registro de calificaciones históricas
              </p>
              <h1 id="recalh-home-title">
                Ayuda de RECALH. <span>Años anteriores, certificados y recuperaciones, paso a paso.</span>
              </h1>
              <p className="snet-hero-lead">
                Consulte cómo entrar, configurar calendarios y registrar estudiantes con sus notas históricas.
                Este espacio documenta el Registro de Calificaciones Históricas de SIEMPRE.NET.
              </p>
              <div className="snet-hero-actions">
                <Link href="/recalh/introduccion/que-es-recalh" className="snet-btn-primary">
                  Entrar a las guías
                  <ArrowRight aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </section>

        <section className="snet-wp-sections" aria-labelledby="recalh-sections-title">
          <div className="snet-wp-sections-inner">
            <p className="snet-eyebrow">Qué encontrará</p>
            <h2 id="recalh-sections-title">Cuatro espacios para consolidar el historial académico</h2>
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
