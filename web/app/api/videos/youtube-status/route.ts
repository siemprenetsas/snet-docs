import { NextResponse } from 'next/server';
import {
  checkOdysee,
  checkYouTube,
  getSafeOdyseeUrl,
  isYouTubeId,
  type VideoAvailability,
} from '@/lib/video-status';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const id = searchParams.get('id');
  const odyseeUrl = getSafeOdyseeUrl(searchParams.get('odyseeUrl'));

  if (!id || !isYouTubeId(id)) {
    return NextResponse.json(
      { youtube: 'unknown' satisfies VideoAvailability, odysee: 'unknown' satisfies VideoAvailability },
      { status: 400 },
    );
  }

  const [youtube, odysee] = await Promise.all([
    checkYouTube(id),
    checkOdysee(odyseeUrl),
  ]);

  return NextResponse.json(
    { youtube, odysee },
    { headers: { 'Cache-Control': cacheControlFor(youtube, odysee) } },
  );
}

/**
 * Cada guía con video consulta esta ruta al abrirse. Sin caché, cada visita
 * ejecutaría la función en Vercel. Con `s-maxage` la CDN responde las visitas
 * siguientes durante un día (el navegador guarda la respuesta una hora). Si
 * alguna comprobación falló ('unknown'), se guarda solo 5 minutos para
 * reintentar pronto.
 */
function cacheControlFor(youtube: VideoAvailability, odysee: VideoAvailability) {
  if (youtube === 'unknown' || odysee === 'unknown') {
    return 'public, max-age=60, s-maxage=300';
  }
  return 'public, max-age=3600, s-maxage=86400, stale-while-revalidate=604800';
}
