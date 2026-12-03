import Link from '@/components/no-prefetch-link';
import { ArrowUpRight, BookOpenCheck, ChevronRight, ShieldCheck } from 'lucide-react';
import { BrandMark } from '@/components/brand-mark';
import { siteLinks } from '@/lib/site-links';

export function SiteFooter() {
  return (
    <footer className="snet-footer">
      <div className="snet-footer-inner">
        <section className="snet-footer-brand">
          <BrandMark />
          <p>Conocimiento y acompañamiento para aprovechar las herramientas de su institución.</p>
          <span className="snet-footer-trust"><ShieldCheck aria-hidden="true" /> Tecnología al servicio de la educación</span>
        </section>
        <nav className="snet-footer-group" aria-labelledby="footer-navigation">
          <p className="snet-footer-kicker">Explorar</p><h2 id="footer-navigation">Centro de ayuda</h2>
          <ul>
            <li><Link href="/"><ChevronRight aria-hidden="true" />Inicio</Link></li>
            <li><Link href="/#productos"><ChevronRight aria-hidden="true" />Nuestros productos</Link></li>
            <li><a href={siteLinks.webinars} target="_blank" rel="noopener noreferrer"><ChevronRight aria-hidden="true" />Webinar</a></li>
            <li><Link href="/#atencion"><ChevronRight aria-hidden="true" />Canales de atención</Link></li>
          </ul>
        </nav>
        <nav className="snet-footer-group" aria-labelledby="footer-company">
          <p className="snet-footer-kicker">Nuestra empresa</p><h2 id="footer-company">SIEMPRE.NET</h2>
          <ul>
            <li><a href={siteLinks.about} target="_blank" rel="noopener noreferrer"><ChevronRight aria-hidden="true" />Acerca de nosotros</a></li>
            <li><a href={siteLinks.website} target="_blank" rel="noopener noreferrer"><ChevronRight aria-hidden="true" />Sitio corporativo</a></li>
            <li><a href={siteLinks.privacy} target="_blank" rel="noopener noreferrer"><ChevronRight aria-hidden="true" />Protección de datos</a></li>
          </ul>
        </nav>
        <section className="snet-footer-contact" aria-labelledby="footer-help">
          <BookOpenCheck aria-hidden="true" /><p className="snet-footer-kicker">Seguimos a su lado</p>
          <h2 id="footer-help">¿No encontró la guía?</h2>
          <p>Indíquenos el producto y el proceso que necesita realizar.</p>
          <a href={siteLinks.email}>Escríbanos <ArrowUpRight aria-hidden="true" /></a>
        </section>
      </div>
      <div className="snet-footer-legal"><div><span>© {new Date().getFullYear()} SIEMPRE.NET S.A.S.</span><span>Centro de ayuda y base de conocimiento</span><a href={siteLinks.website} target="_blank" rel="noopener noreferrer">siempre.net.co <ArrowUpRight aria-hidden="true" /></a></div></div>
    </footer>
  );
}
