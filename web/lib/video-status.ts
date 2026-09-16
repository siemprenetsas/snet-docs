export type VideoAvailability = 'available' | 'unavailable' | 'embedding-blocked' | 'unknown';

export type GuideVideoRef = {
  id: string;
  title?: string;
  odyseeUrl?: string;
};

const YOUTUBE_TAG = /<YouTube\b([^>]*?)(?:\/>|>\s*<\/YouTube>)/g;
const ATTR = (name: string) => new RegExp(`${name}=(?:"([^"]*)"|'([^']*)')`);

export function parseGuideVideos(markdown: string): GuideVideoRef[] {
  const videos: GuideVideoRef[] = [];

  for (const match of markdown.matchAll(YOUTUBE_TAG)) {
    const attrs = match[1] ?? '';
    const id = readAttr(attrs, 'id');
    if (!id || !isYouTubeId(id)) continue;

    videos.push({
      id,
      title: readAttr(attrs, 'title'),
      odyseeUrl: getSafeOdyseeUrl(readAttr(attrs, 'odyseeUrl')),
    });
  }

  return videos;
}

export function isYouTubeId(id: string) {
  return /^[a-zA-Z0-9_-]{11}$/.test(id);
}

export function getSafeOdyseeUrl(value: string | null | undefined) {
  if (!value) return undefined;

  try {
    const url = new URL(value);
    if (url.protocol === 'https:' && (url.hostname === 'odysee.com' || url.hostname.endsWith('.odysee.com'))) {
      return url.toString();
    }
  } catch {
    // Una URL no válida se trata como una copia ausente.
  }

  return undefined;
}

export async function checkYouTube(id: string): Promise<VideoAvailability> {
  const apiKey = process.env.YOUTUBE_API_KEY;

  if (apiKey) {
    try {
      const query = new URLSearchParams({ part: 'status', id, key: apiKey });
      const response = await fetch(`https://www.googleapis.com/youtube/v3/videos?${query}`, {
        next: { revalidate: 60 * 60 * 24 },
      });

      if (response.ok) {
        const data = await response.json() as { items?: Array<{ status?: { embeddable?: boolean } }> };
        const video = data.items?.[0];
        if (!video) return 'unavailable';
        return video.status?.embeddable === false ? 'embedding-blocked' : 'available';
      }
    } catch {
      // Se continúa con la comprobación pública de oEmbed.
    }
  }

  try {
    const url = new URL('https://www.youtube.com/oembed');
    url.searchParams.set('url', `https://www.youtube.com/watch?v=${id}`);
    url.searchParams.set('format', 'json');
    const response = await fetch(url, { next: { revalidate: 60 * 60 * 24 } });

    if (response.ok) return 'available';
    if ([400, 401, 403, 404].includes(response.status)) return 'unavailable';
  } catch {
    // La detección del reproductor cubre los casos que no se puedan verificar aquí.
  }

  return 'unknown';
}

export async function checkOdysee(url: string | undefined): Promise<VideoAvailability> {
  if (!url) return 'unavailable';

  try {
    const response = await fetch(url, { next: { revalidate: 60 * 60 * 24 } });
    if (response.ok) return 'available';
    if ([404, 410].includes(response.status)) return 'unavailable';
  } catch {
    // No se sustituye una copia existente por un estado pendiente ante un fallo temporal.
  }

  return 'unknown';
}

export async function describeGuideVideos(markdown: string) {
  const videos = parseGuideVideos(markdown);
  if (videos.length === 0) return '';

  const lines = await Promise.all(videos.map(async (video) => {
    const [youtube, odysee] = await Promise.all([
      checkYouTube(video.id),
      checkOdysee(video.odyseeUrl),
    ]);
    const youtubeLabel = availabilityLabel(youtube);
    const odyseeLabel = video.odyseeUrl
      ? availabilityLabel(odysee)
      : 'sin copia alternativa (pendiente)';
    const pending = (youtube === 'unavailable' || youtube === 'embedding-blocked') && odysee !== 'available';
    const title = video.title ?? video.id;

    return `- "${title}": YouTube ${youtubeLabel}. Alternativo: ${odyseeLabel}.${pending ? ' Tutorial pendiente de publicación.' : ''}`;
  }));

  return [
    'Estado comprobado del video tutorial (no inventes disponibilidad distinta a esta):',
    ...lines,
  ].join('\n');
}

function availabilityLabel(status: VideoAvailability) {
  if (status === 'available') return 'disponible';
  if (status === 'unavailable') return 'no disponible';
  if (status === 'embedding-blocked') return 'no permite reproducción dentro de la guía';
  return 'no se pudo comprobar ahora';
}

function readAttr(attrs: string, name: string) {
  const match = attrs.match(ATTR(name));
  return match?.[1] ?? match?.[2];
}
