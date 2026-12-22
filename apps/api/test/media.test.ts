import { expect, test } from 'vitest';
import { serveMedia } from '../src/media.ts';

const URL = 'http://localhost/assets/video/a.mp4';

// Like the assets of Cloudflare, which ignore range requests
const assets = (status = 200) => ({
  fetch: async () =>
    new Response(status === 200 ? '0123456789' : null, {
      status,
      headers: { etag: '"a"', 'content-type': 'video/mp4' },
    }),
});

test.each([
  ['bytes=0-1', 206, 'bytes 0-1/10', '01'],
  ['bytes=7-', 206, 'bytes 7-9/10', '789'],
  ['bytes=20-', 416, 'bytes */10', ''],
  [null, 200, null, '0123456789'],
])('media range %s', async (range, status, contentRange, body) => {
  const request = new Request(URL, { headers: range ? { range } : {} });
  const response = await serveMedia(request, assets());
  expect(response.status).toBe(status);
  expect(response.headers.get('content-range')).toBe(contentRange);
  expect(response.headers.get('accept-ranges')).toBe('bytes');
  expect(response.headers.get('content-type')).toBe('video/mp4');
  expect(await response.text()).toBe(body);
});

test.each([304, 404])('a %s answer is passed on', async (status) => {
  const request = new Request(URL, { headers: { range: 'bytes=0-1' } });
  expect((await serveMedia(request, assets(status))).status).toBe(status);
});
