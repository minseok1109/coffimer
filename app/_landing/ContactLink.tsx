'use client';

import type { MouseEvent } from 'react';
import { CONTACT_EMAIL } from './constants';

type ChannelIOFunction = (command: string) => void;

export function ContactLink({ className }: { className?: string }) {
    const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
        const channelIO = (window as Window & { ChannelIO?: ChannelIOFunction }).ChannelIO;
        if (!channelIO) return;
        event.preventDefault();
        channelIO('showMessenger');
    };
    return (
        <a href={`mailto:${CONTACT_EMAIL}`} onClick={handleClick} className={className}>
            문의
        </a>
    );
}
