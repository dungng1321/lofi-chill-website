import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import { config } from '@fortawesome/fontawesome-svg-core';
import { APP_DESCRIPTION, APP_NAME } from '@/config';
import '@fortawesome/fontawesome-svg-core/styles.css';
import './globals.scss';
import 'bootstrap/dist/css/bootstrap.min.css';

// The icon styles are imported above instead of being injected at runtime
config.autoAddCss = false;

const title = `${APP_NAME} | Music to focus & relax`;

export const metadata: Metadata = {
  title,
  description: APP_DESCRIPTION,
  openGraph: {
    type: 'website',
    siteName: APP_NAME,
    title,
    description: APP_DESCRIPTION,
  },
  twitter: { card: 'summary_large_image' },
  appleWebApp: {
    title: APP_NAME,
    statusBarStyle: 'black-translucent',
  },
};

export const viewport: Viewport = {
  themeColor: '#000000',
  // Draw under the notch: the layout keeps clear of it with safe areas
  viewportFit: 'cover',
};

const RootLayout = ({ children }: { children: ReactNode }) => (
  <html lang='en'>
    <body>
      <div id='root'>{children}</div>
    </body>
  </html>
);

export default RootLayout;
