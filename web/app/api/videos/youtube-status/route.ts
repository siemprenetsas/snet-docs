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

  return NextResponse.json({ youtube, odysee });
}
