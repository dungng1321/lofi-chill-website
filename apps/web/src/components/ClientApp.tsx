'use client';

import dynamic from 'next/dynamic';

// The first render depends on the settings saved in the browser, which the
// server does not know: rendering there would show the wrong scene first
const ClientApp = dynamic(() => import('./App'), { ssr: false });

export default ClientApp;
