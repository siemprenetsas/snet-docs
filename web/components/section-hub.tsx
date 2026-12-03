import fs from 'node:fs';
import path from 'node:path';
import Image from 'next/image';
import Link from '@/components/no-prefetch-link';
import { ProductMark } from '@/components/product-mark';
import { ProductIntroBanner } from '@/components/product-intro-banner';
import { ArrowRight } from 'lucide-react';

type SectionCard = {
  title: string;
  description: string;
  href: string;
};

type SectionContent = {
  introduction?: string;
  cards: SectionCard[];
};

function readSectionContent(section: string): SectionContent {
  const sourcePath = path.join(process.cwd(), 'content', 'docs', ...section.split('/'), 'index.mdx');
  if (!fs.existsSync(sourcePath)) return { cards: [] };

  const source = fs.readFileSync(sourcePath, 'utf8');
  const expression = /<Card\s+title=(?:"([^"]+)"|\{'([^']+)'\})\s+href="([^"]+)"\s+description=(?:"([^"]+)"|\{'([^']+)'\})\s*\/>/g;
  const cards: SectionCard[] = [];
  let match = expression.exec(source);

  while (match) {
    const title = match[1] ?? match[2];
    const description = match[4] ?? match[5];
    cards.push({ title, description, href: match[3] });
    match = expression.exec(source);
  }

  const body = source.replace(/^---[\s\S]*?---\s*/m, '');
  const introduction = body
    .split(/^##\s/m)[0]
    .split(/\r?\n/)
    .map((line) => line.trim())
    .find((line) => line && !line.startsWith('#') && !line.startsWith('<'))
    ?.replace(/\*\*(.*?)\*\*/g, '$1')
    .replace(/`(.*?)`/g, '$1');

  return { introduction, cards };
}

function illustrationFor(card: SectionCard) {
  const value = `${card.title} ${card.description}`.toLocaleLowerCase('es-CO');
  if (/(acceso|ingresar|sesi[oó]n|contrase[nñ]a)/.test(value)) return '/images/section-hubs/access.webp';
  if (/(instituci[oó]n|sede|electoral|votaci[oó]n|candidato)/.test(value)) return '/images/section-hubs/institution.webp';
  if (/(usuario|cuenta|rol|permiso|personal|funcionario|grupo)/.test(value)) return '/images/section-hubs/users.webp';
  if (/(calendario|periodo|agenda|asistencia|cronograma)/.test(value)) return '/images/section-hubs/calendar.webp';
  if (/(calific|nota|resultado|logro|evaluaci[oó]n)/.test(value)) return '/images/section-hubs/grades.webp';
  if (/(curso|lecci[oó]n|aula|chamilo|capacitaci[oó]n)/.test(value)) return '/images/section-hubs/virtual-classroom.webp';
  if (/(estudiante|matr[ií]cula)/.test(value)) return '/images/section-hubs/students.webp';
  if (/(foro|mensaje|comunidad|comentario|convivencia)/.test(value)) return '/images/section-hubs/messages.webp';
  if (/(reuni[oó]n|meet|videollamada)/.test(value)) return '/images/section-hubs/meetings.webp';
  if (/(reporte|informe|certificado|consulta)/.test(value)) return '/images/section-hubs/reports.webp';
  if (/(archivo|documento|medio|biblioteca|entrada|p[aá]gina|wordpress)/.test(value)) return '/images/section-hubs/files.webp';
  if (/(ajuste|configuraci[oó]n|administraci[oó]n|herramienta)/.test(value)) return '/images/section-hubs/settings.webp';
  if (/(curr[ií]culo|libro|contenido|ejercicio|tarea)/.test(value)) return '/images/section-hubs/books.webp';
  return '/images/section-hubs/completion.webp';
}

function CardIllustration({ card }: { card: SectionCard }) {
  return (
    <Image
      className="snet-section-card-image"
      src={illustrationFor(card)}
      alt=""
      aria-hidden="true"
      width={360}
      height={360}
      sizes="(max-width: 640px) 12rem, 14rem"
    />
  );
}

export function SectionHub({
  section,
  productSlug,
  title,
  description,
  productLanding = false,
}: {
  section: string;
  productSlug: string;
  title: string;
  description?: string;
  productLanding?: boolean;
}) {
  const { cards, introduction } = readSectionContent(section);
  if (!cards.length) return null;

  return (
    <div className={`snet-section-hub${productLanding ? ' snet-product-hub' : ''}`}>
      {productLanding ? (
        <>
          <ProductIntroBanner slug={productSlug} title={title} description={description} />
          {introduction ? <p className="snet-section-hub-introduction">{introduction}</p> : null}
        </>
      ) : (
        <header className="snet-section-hub-hero">
          <ProductMark slug={productSlug} placement="page" />
          <div className="snet-section-hub-title-lockup">
            <span aria-hidden="true" />
            <div>
              <h1>{title}</h1>
              {description ? <p>{description}</p> : null}
            </div>
          </div>
          {introduction ? <p className="snet-section-hub-introduction">{introduction}</p> : null}
        </header>
      )}
      <section className="snet-section-hub-options" aria-labelledby="section-options">
        <h2 id="section-options">{productLanding ? 'Explore las secciones' : 'Contenido de esta sección'}</h2>
        <div className="snet-section-hub-grid">
          {cards.map((card) => (
            <Link className="snet-section-hub-card" href={card.href} key={card.href}>
              <div className="snet-section-hub-card-art"><CardIllustration card={card} /></div>
              <div className="snet-section-hub-card-copy">
                <h3>{card.title}</h3>
                <p>{card.description}</p>
                <ArrowRight aria-hidden="true" />
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
