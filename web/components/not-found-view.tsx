import Link from '@/components/no-prefetch-link';
import { ArrowRight, Compass } from 'lucide-react';
import { SiteFooter } from '@/components/site-footer';
import { SiteHeader } from '@/components/site-header';

export function NotFoundView() {
  return (
    <div className="snet-home snet-not-found-screen">
      <a href="#contenido" className="snet-skip-link">
        Ir al contenido
      </a>
      <SiteHeader />
      <main id="contenido">
        <section className="snet-stage snet-not-found-stage" aria-labelledby="snet-not-found-title">
          <div className="snet-stage-glow" aria-hidden="true" />
          <div className="snet-stage-inner">
            <header className="snet-stage-intro snet-not-found-intro">
              <p className="snet-hero-kicker">
                <Compass aria-hidden="true" />
                Página no encontrada
              </p>
              <p className="snet-not-found-code" aria-hidden="true">
                404
              </p>
              <h1 id="snet-not-found-title">Esta ruta no está en el centro de ayuda.</h1>
              <p className="snet-hero-lead">
                El enlace puede estar incompleto, o esa guía todavía no se ha publicado.
                Vuelva al inicio y elija el producto que necesita consultar.
              </p>
              <div className="snet-not-found-actions">
                <Link href="/" className="snet-not-found-primary">
                  Volver al centro de ayuda
                  <ArrowRight aria-hidden="true" />
                </Link>
                <Link href="/#productos" className="snet-not-found-secondary">
                  Ver productos
                </Link>
              </div>
            </header>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
