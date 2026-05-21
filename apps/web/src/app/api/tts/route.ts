/**
 * /api/tts : proxy Text-to-Speech mandarin.
 *
 * Source actuelle : endpoint TTS de Google Translate (non officiel, mais
 * stable et utilisé par de nombreux outils éducatifs). Le proxy serveur :
 *   1. évite les blocages CORS côté navigateur
 *   2. autorise un User-Agent crédible (Google bloque les UAs vides)
 *   3. ajoute un cache CDN (Vercel respecte Cache-Control)
 *
 * Si la source upstream devient indisponible, on remplace seulement la
 * fonction `fetchUpstream` ci-dessous. Le contrat de la route ne change pas.
 */

import { NextResponse, type NextRequest } from 'next/server';

export const runtime = 'edge';

const MAX_TEXT_LENGTH = 200;

async function fetchUpstream(text: string, slow: boolean): Promise<Response> {
  // Google Translate split en chunks de 200 char ; on limite à 200 côté
  // entrée pour rester sous la limite et garder la latence basse.
  const params = new URLSearchParams({
    ie: 'UTF-8',
    q: text,
    tl: 'zh-CN',
    client: 'tw-ob',
    total: '1',
    idx: '0',
    textlen: String(text.length),
  });
  if (slow) params.set('ttsspeed', '0.5');

  const url = `https://translate.google.com/translate_tts?${params.toString()}`;

  return fetch(url, {
    headers: {
      // Google rejette les requêtes sans UA crédible.
      'User-Agent':
        'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36',
      Referer: 'https://translate.google.com/',
      'Accept-Language': 'zh-CN,zh;q=0.9,fr;q=0.8,en;q=0.7',
    },
    // Edge runtime respecte la mise en cache automatiquement pour les GET ;
    // on garde no-store côté upstream pour ne pas servir un mauvais MP3 si
    // l'endpoint a hoqueté, et on s'appuie sur Cache-Control en sortie.
    cache: 'no-store',
  });
}

export async function GET(req: NextRequest) {
  const text = req.nextUrl.searchParams.get('text')?.trim();
  const slow = req.nextUrl.searchParams.get('slow') === '1';

  if (!text) {
    return NextResponse.json({ error: 'missing text' }, { status: 400 });
  }
  if (text.length > MAX_TEXT_LENGTH) {
    return NextResponse.json({ error: 'text too long' }, { status: 413 });
  }

  try {
    const upstream = await fetchUpstream(text, slow);
    if (!upstream.ok || !upstream.body) {
      return NextResponse.json(
        { error: 'upstream', status: upstream.status },
        { status: 502 },
      );
    }

    const buf = await upstream.arrayBuffer();
    return new Response(buf, {
      status: 200,
      headers: {
        'Content-Type': 'audio/mpeg',
        // 30 jours sur le CDN + immutable car la sortie est déterministe.
        'Cache-Control': 'public, max-age=2592000, immutable',
        'Content-Length': String(buf.byteLength),
      },
    });
  } catch (err) {
    return NextResponse.json(
      { error: 'fetch failed', detail: err instanceof Error ? err.message : 'unknown' },
      { status: 502 },
    );
  }
}
