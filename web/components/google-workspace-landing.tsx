import Link from 'next/link';
import Image from 'next/image';
import {
  ArrowRight,
  ArrowUpLeft,
  CircleHelp,
  HardDrive,
  Mail,
  Shield,
} from 'lucide-react';
import { SiteFooter } from '@/components/site-footer';
import { SiteHeader } from '@/components/site-header';
import { ProductMark } from '@/components/product-mark';

const sections = [
  { title: 'Plataforma', description: 'Qué es Google Workspace for Education y para quién es cada guía.', href: '/google-workspace-for-education/introduccion/que-es-google-workspace', icon: Mail },
  { title: 'Consola Admin', description: 'Ingreso, correos, usuarios, grupos e informes de SINAI.', href: '/google-workspace-for-education/consola-admin/ingresar-consola-admin', icon: Shield },
  { title: 'Todos los usuarios', description: 'Correo, contraseña, Calendar, Meet y Drive.', href: '/google-workspace-for-education/todos-los-usuarios/como-ingresar', icon: HardDrive },
  { title: 'Dudas frecuentes', description: 'Licencias, grabaciones, errores y correo asignado.', href: '/google-workspace-for-education/dudas-frecuentes/preguntas-frecuentes', icon: CircleHelp },
];

export function GoogleWorkspaceLanding() {
  return (
    <div className="snet-home snet-product-wordpress snet-product-google-workspace">
      <a href="#contenido" className="snet-skip-link">Ir al contenido</a>
      <SiteHeader />
      <main id="contenido">
        <section className="snet-stage snet-wp-hero" aria-labelledby="gwe-home-title">
          <div className="snet-wp-hero-media" aria-hidden="true">
            <Image
              src="/images/google-workspace/hero.jpg"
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
                <ProductMark slug="google-workspace" placement="hero" />
                Google Workspace for Education
              </p>
              <h1 id="gwe-home-title">
                Ayuda de Google Workspace. <span>Correo institucional, consola Admin y herramientas, paso a paso.</span>
              </h1>
              <p className="snet-hero-lead">
                Consulte cómo entrar al correo, administrar usuarios y usar Calendar, Meet y Drive.
                Este espacio documenta Google Workspace for Education con SIEMPRE.NET.
              </p>
              <div className="snet-hero-actions">
                <Link href="/google-workspace-for-education/introduccion/que-es-google-workspace" className="snet-btn-primary">
                  Entrar a las guías
                  <ArrowRight aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </section>

        <section className="snet-wp-sections" aria-labelledby="gwe-sections-title">
          <div className="snet-wp-sections-inner">
            <p className="snet-eyebrow">Qué encontrará</p>
            <h2 id="gwe-sections-title">Cuatro espacios para el correo institucional</h2>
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
