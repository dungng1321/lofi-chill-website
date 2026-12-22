import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import './globals.scss';
import 'bootstrap/dist/css/bootstrap.min.css';

export const metadata: Metadata = {
  title: 'Lofi Chill | Music to focus & relax',
  description: 'Lofi music, background noises and a focus timer',
  manifest: '/manifest.json',
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: '48x48' },
      { url: '/favicon.svg', type: 'image/svg+xml' },
    ],
    apple: '/logo192.png',
  },
  appleWebApp: {
    title: 'Lofi Chill',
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
    <head>
      <link
        rel='stylesheet'
        href='https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0-beta2/css/all.min.css'
        integrity='sha512-YWzhKL2whUzgiheMoBFwW8CKV4qpHQAEuvilg9FAn5VJUDwKZZxkJNuGM4XkWuk94WCrrwslk8yWNGmY1EduTA=='
        crossOrigin='anonymous'
        referrerPolicy='no-referrer'
      />
    </head>
    <body>
      <div id='root'>{children}</div>
    </body>
  </html>
);

export default RootLayout;
