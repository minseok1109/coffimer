'use client';

import { useEffect, useState, type ReactNode } from 'react';
import { APP_STORE_URL, PLAY_STORE_URL } from './constants';

const ANDROID_PATTERN = /android/i;

interface SmartStoreLinkProps {
    className?: string;
    children: ReactNode;
}

export function SmartStoreLink({ className, children }: SmartStoreLinkProps) {
    const [href, setHref] = useState(APP_STORE_URL);
    useEffect(() => {
        if (ANDROID_PATTERN.test(navigator.userAgent)) setHref(PLAY_STORE_URL);
    }, []);
    return (
        <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
            {children}
        </a>
    );
}
