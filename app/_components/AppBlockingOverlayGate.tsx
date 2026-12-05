'use client';

import { usePathname } from 'next/navigation';
import { AppBlockingOverlay } from './AppBlockingOverlay';

const OVERLAY_FREE_PATHS = new Set(['/', '/privacy', '/privacy-en', '/terms', '/terms-en']);

export function AppBlockingOverlayGate() {
    const pathname = usePathname();
    if (OVERLAY_FREE_PATHS.has(pathname)) return null;
    return <AppBlockingOverlay />;
}
