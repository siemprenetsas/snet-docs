import { BookOpen } from 'lucide-react';
import { ProductCampus } from '@/components/product-campus';
import { SiteFooter } from '@/components/site-footer';
import { SiteHeader } from '@/components/site-header';
import { SupportChannels } from '@/components/support-channels';
import { products } from '@/lib/products';

export default function Home() {
  return (
    <div className="snet-home">
      <a href="#contenido" className="snet-skip-link">Ir al contenido</a>
      <SiteHeader />
      <main id="contenido">
        <section className="snet-stage" aria-labelledby="snet-home-title">
          <div className="snet-stage-glow" aria-hidden="true" />
          <div className="snet-stage-inner">
            <header className="snet-stage-intro">
              <p className="snet-hero-kicker">
                <BookOpen aria-hidden="true" />
                Centro de ayuda SIEMPRE.NET
              </p>
              <h1 id="snet-home-title">
                Sus herramientas. <span>La ayuda que necesita.</span>
              </h1>
              <p className="snet-hero-lead">
                Un solo lugar para aprender a usar nuestros productos. Elija su espacio y consulte
                guías paso a paso para el trabajo diario de su institución.
              </p>
            </header>

            <ProductCampus productCount={products.length} />
          </div>
        </section>
        <SupportChannels />
      </main>
      <SiteFooter />
    </div>
  );
}
