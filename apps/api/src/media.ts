import { parseRange } from './range.js';

/** Adds the range requests that iPhones need for video and sound, which the
 * assets of Cloudflare do not support. The files are a few megabytes. */
export const serveMedia = async (
  request: Request,
  assets: { fetch: (request: Request) => Promise<Response> }
): Promise<Response> => {
  const file = await assets.fetch(request);
  if (file.status !== 200) return file;

  const headers = new Headers(file.headers);
  headers.set('accept-ranges', 'bytes');
  const range = request.headers.get('range');
  if (!range || request.method !== 'GET') {
    return new Response(file.body, { status: 200, headers });
  }

  const content = await file.arrayBuffer();
  const part = parseRange(range, content.byteLength);
  if (part === null) return new Response(content, { status: 200, headers });
  headers.delete('content-length');
  if (part === 'invalid') {
    headers.set('content-range', `bytes */${content.byteLength}`);
    return new Response(null, { status: 416, headers });
  }
  const { offset, length } = part;
  headers.set(
    'content-range',
    `bytes ${offset}-${offset + length - 1}/${content.byteLength}`
  );
  const body = new Uint8Array(content, offset, length);
  return new Response(body, { status: 206, headers });
};
