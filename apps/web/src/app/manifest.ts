import type { MetadataRoute } from 'next';
import { APP_DESCRIPTION, APP_NAME } from '@/config';

// Needed for the static export
export const dynamic = 'force-static';

const manifest = (): MetadataRoute.Manifest => ({
  id: '/',
  name: APP_NAME,
  short_name: APP_NAME,
  description: APP_DESCRIPTION,
  start_url: '/',
  scope: '/',
  display: 'standalone',
  theme_color: '#000000',
  background_color: '#000000',
  icons: [
    { src: '/logo192.png', type: 'image/png', sizes: '192x192' },
    { src: '/logo512.png', type: 'image/png', sizes: '512x512' },
    {
      src: '/logo512.png',
      type: 'image/png',
      sizes: '512x512',
      purpose: 'maskable',
    },
  ],
});

export default manifest;
