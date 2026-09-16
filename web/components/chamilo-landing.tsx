import Link from 'next/link';
import Image from 'next/image';
import {
  ArrowRight,
  ArrowUpLeft,
  BookOpen,
  ClipboardList,
  FolderOpen,
  GraduationCap,
  Info,
  LayoutDashboard,
  Link2,
  ListChecks,
  LogIn,
  MessagesSquare,
  Users,
} from 'lucide-react';
import { SiteFooter } from '@/components/site-footer';
import { SiteHeader } from '@/components/site-header';
import { ProductMark } from '@/components/product-mark';

const sections = [
  { title: 'Pasos iniciales', description: 'Qué es Chamilo, cómo entrar y crear cursos.', href: '/chamilo/pasos-iniciales/que-es-chamilo', icon: LogIn },
  { title: 'Página principal', description: 'Introducción, iconos y herramientas del curso.', href: '/chamilo/pagina-principal/texto-de-introduccion', icon: LayoutDashboard },
  { title: 'Descripción del curso', description: 'Objetivos, temas y metodología visibles para los estudiantes.', href: '/chamilo/descripcion-del-curso/descripcion', icon: Info },
  { title: 'Documentos', description: 'Archivos, carpetas, dibujos y presentaciones.', href: '/chamilo/documentos/documentos', icon: FolderOpen },
  { title: 'Lecciones', description: 'Secuencias de aprendizaje y prerrequisitos.', href: '/chamilo/lecciones/lecciones', icon: BookOpen },
  { title: 'Enlaces', description: 'Sitios web relacionados con el curso.', href: '/chamilo/enlaces/enlaces', icon: Link2 },
  { title: 'Ejercicios', description: 'Pruebas, tipos de pregunta y calificación.', href: '/chamilo/ejercicios/ejercicios', icon: ListChecks },
  { title: 'Foros', description: 'Conversación y participación en el aula.', href: '/chamilo/foros/foro', icon: MessagesSquare },
  { title: 'Usuarios', description: 'Inscripción y seguimiento de participantes.', href: '/chamilo/usuarios/usuarios', icon: Users },
  { title: 'Tareas', description: 'Trabajos, entrega y calificación.', href: '/chamilo/tareas/tareas', icon: ClipboardList },
  { title: 'Capacitación', description: 'Ruta de videos para docentes.', href: '/chamilo/capacitacion/capacitacion-docente', icon: GraduationCap },
];

export function ChamiloLanding() {
  return (
    <div className="snet-home snet-product-wordpress snet-product-chamilo">
      <a href="#contenido" className="snet-skip-link">Ir al contenido</a>
      <SiteHeader />
      <main id="contenido">
        <section className="snet-stage snet-wp-hero" aria-labelledby="chamilo-home-title">
          <div className="snet-wp-hero-media" aria-hidden="true">
            <Image
              src="/images/chamilo/hero.jpg"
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
                <ProductMark slug="chamilo" placement="hero" />
                Aula virtual LMS
              </p>
              <h1 id="chamilo-home-title">
                Ayuda de Chamilo. <span>Cursos, actividades y seguimiento, paso a paso.</span>
              </h1>
              <p className="snet-hero-lead">
                Consulte cómo ingresar, organizar documentos y lecciones, crear ejercicios y acompañar a los estudiantes.
                Este espacio documenta el aula virtual de SIEMPRE.NET.
              </p>
              <div className="snet-hero-actions">
                <Link href="/chamilo/pasos-iniciales/que-es-chamilo" className="snet-btn-primary">
                  Entrar a las guías
                  <ArrowRight aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </section>

        <section className="snet-wp-sections" aria-labelledby="chamilo-sections-title">
          <div className="snet-wp-sections-inner">
            <p className="snet-eyebrow">Qué encontrará</p>
            <h2 id="chamilo-sections-title">Once espacios para gestionar su aula</h2>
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
