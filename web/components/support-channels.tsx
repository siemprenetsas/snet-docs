import { ArrowUpRight, Headphones, Mail, Phone } from 'lucide-react';
import { siteLinks } from '@/lib/site-links';

export function SupportChannels() {
  return (
    <section id="atencion" className="snet-support" aria-labelledby="snet-support-title">
      <div className="snet-support-intro">
        <span className="snet-support-icon"><Headphones aria-hidden="true" /></span>
        <p className="snet-eyebrow">Canales de atención</p>
        <h2 id="snet-support-title">Estamos para acompañarle.</h2>
        <p>Si necesita ayuda con nuestros productos, comuníquese con el equipo de SIEMPRE.NET.</p>
      </div>
      <div className="snet-support-channels">
        <a href={siteLinks.phone} className="snet-channel">
          <span className="snet-channel-icon"><Phone aria-hidden="true" /></span>
          <span><span className="snet-channel-label">Atención telefónica</span><strong>300 913 4455</strong><span className="snet-channel-note">Converse con nuestro equipo</span></span>
          <ArrowUpRight aria-hidden="true" />
        </a>
        <a href={siteLinks.email} className="snet-channel">
          <span className="snet-channel-icon"><Mail aria-hidden="true" /></span>
          <span><span className="snet-channel-label">Correo electrónico</span><strong className="snet-channel-email">servicioalcliente@siempre.net.co</strong><span className="snet-channel-note">Cuéntenos cómo podemos ayudarle</span></span>
          <ArrowUpRight aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}
