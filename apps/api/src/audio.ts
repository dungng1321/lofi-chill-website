const PREFIX = '/audio/';

// Range requests let the browser seek, and iPhones refuse to play without them
export const serveAudio = async (
  request: Request,
  bucket: R2Bucket
): Promise<Response> => {
  if (request.method !== 'GET' && request.method !== 'HEAD') {
    return new Response(null, { status: 405, headers: { allow: 'GET, HEAD' } });
  }

  let key: string;
  try {
    key = decodeURIComponent(
      new URL(request.url).pathname.slice(PREFIX.length)
    );
  } catch {
    return new Response('Not found', { status: 404 });
  }

  const info = key ? await bucket.head(key) : null;
  if (!info) return new Response('Not found', { status: 404 });

  const headers = new Headers({
    'accept-ranges': 'bytes',
    // A file name is never reused for another song
    'cache-control': 'public, max-age=31536000, immutable',
    'content-type': info.httpMetadata?.contentType ?? 'audio/mpeg',
    etag: info.httpEtag,
  });
  if (request.headers.get('if-none-match') === info.httpEtag) {
    return new Response(null, { status: 304, headers });
  }

  const range = parseRange(request.headers.get('range'), info.size);
  if (range === 'invalid') {
    headers.set('content-range', `bytes */${info.size}`);
    return new Response(null, { status: 416, headers });
  }

  const { offset, length } = range ?? { offset: 0, length: info.size };
  headers.set('content-length', String(length));
  if (range) {
    headers.set(
      'content-range',
      `bytes ${offset}-${offset + length - 1}/${info.size}`
    );
  }
  const status = range ? 206 : 200;
  if (request.method === 'HEAD') return new Response(null, { status, headers });

  const file = await bucket.get(key, { range: { offset, length } });
  if (!file) return new Response('Not found', { status: 404 });
  return new Response(file.body, { status, headers });
};

/** Reads "bytes=0-99", "bytes=100-" and "bytes=-100". Others are ignored. */
const parseRange = (header: string | null, size: number) => {
  const match = header?.match(/^bytes=(\d*)-(\d*)$/);
  if (!match || (!match[1] && !match[2])) return null;
  const [, first, last] = match;
  const offset = first ? Number(first) : Math.max(size - Number(last), 0);
  const end = first && last ? Math.min(Number(last), size - 1) : size - 1;
  if (offset > end) return 'invalid';
  return { offset, length: end - offset + 1 };
};
