'use client';

import { useState } from 'react';
import { ArrowUpRight, Check, Copy, Headphones, Mail, Phone, type LucideIcon } from 'lucide-react';
import { siteLinks } from '@/lib/site-links';

type Channel = {
  href: string;
  copyValue: string;
  copyLabel: string;
  copiedLabel: string;
  icon: LucideIcon;
  label: string;
  value: string;
  /** Clase opcional para el valor; solo el correo la usa. */
  valueClassName?: string;
  note: string;
};

const CHANNELS: readonly Channel[] = [
  {
    href: siteLinks.phone,
    copyValue: '300 913 4455',
    copyLabel: 'Copiar número 300 913 4455',
    copiedLabel: 'Número copiado',
    icon: Phone,
    label: 'Atención telefónica',
    value: '300 913 4455',
    note: 'Converse con nuestro equipo',
  },
  {
    href: siteLinks.email,
    copyValue: 'servicioalcliente@siempre.net.co',
    copyLabel: 'Copiar correo servicioalcliente@siempre.net.co',
    copiedLabel: 'Correo copiado',
    icon: Mail,
    label: 'Correo electrónico',
    value: 'servicioalcliente@siempre.net.co',
    valueClassName: 'snet-channel-email',
    note: 'Cuéntenos cómo podemos ayudarle',
  },
];

function ChannelBody({
  icon: Icon,
  label,
  value,
  valueClassName,
  note,
}: (typeof CHANNELS)[number]) {
  return (
    <>
      <span className="snet-channel-icon">
        <Icon aria-hidden="true" />
      </span>
      <span>
        <span className="snet-channel-label">{label}</span>
        <strong className={valueClassName}>{value}</strong>
        <span className="snet-channel-note">{note}</span>
      </span>
    </>
  );
}

function SupportChannel(channel: (typeof CHANNELS)[number]) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(channel.copyValue);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  }

  return (
    <>
      <a href={channel.href} className="snet-channel snet-channel-mobile">
        <ChannelBody {...channel} />
        <ArrowUpRight aria-hidden="true" />
      </a>
      <button
        type="button"
        className="snet-channel snet-channel-desktop"
        onClick={copy}
        aria-label={copied ? channel.copiedLabel : channel.copyLabel}
      >
        <ChannelBody {...channel} />
        {copied ? <Check aria-hidden="true" /> : <Copy aria-hidden="true" />}
        <span className="snet-visually-hidden" aria-live="polite">
          {copied ? channel.copiedLabel : ''}
        </span>
      </button>
    </>
  );
}

export function SupportChannels() {
  return (
    <section id="atencion" className="snet-support" aria-labelledby="snet-support-title">
      <div className="snet-support-intro">
        <span className="snet-support-icon">
          <Headphones aria-hidden="true" />
        </span>
        <p className="snet-eyebrow">Canales de atención</p>
        <h2 id="snet-support-title">Estamos para acompañarle.</h2>
        <p>Si necesita ayuda con nuestros productos, comuníquese con el equipo de SIEMPRE.NET.</p>
      </div>
      <div className="snet-support-channels">
        {CHANNELS.map((channel) => (
          <SupportChannel key={channel.copyValue} {...channel} />
        ))}
      </div>
    </section>
  );
}
