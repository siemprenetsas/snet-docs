import type { Metadata } from 'next';
import { NotFoundView } from '@/components/not-found-view';

export const metadata: Metadata = {
  title: 'Página no encontrada',
  description: 'Esta ruta no existe o la guía todavía no está publicada en el centro de ayuda SIEMPRE.NET.',
};

export default function NotFound() {
  return <NotFoundView />;
}
