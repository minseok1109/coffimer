'use client';

import { useEffect, useState } from 'react';
import { cn } from '@/lib/utils';
import { APP_STORE_URL, HERO_CTA_ID, PLAY_STORE_URL, SECTION_IDS } from './constants';

const MOBILE_QUERY = '(max-width: 767px)';

export function MobileCtaBar() {
    const [isHeroCtaVisible, setIsHeroCtaVisible] = useState(true);
    const [isFinalCtaVisible, setIsFinalCtaVisible] = useState(false);

    useEffect(() => {
        const heroCta = document.getElementById(HERO_CTA_ID);
        const finalCta = document.getElementById(SECTION_IDS.download);
        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.target === heroCta) setIsHeroCtaVisible(entry.isIntersecting);
                if (entry.target === finalCta) setIsFinalCtaVisible(entry.isIntersecting);
            });
        });
        if (heroCta) observer.observe(heroCta);
        if (finalCta) observer.observe(finalCta);
        return () => observer.disconnect();
    }, []);

    const isShown = !isHeroCtaVisible && !isFinalCtaVisible;

    useEffect(() => {
        const channelIO = (window as Window & { ChannelIO?: (command: string) => void }).ChannelIO;
        const isMobileViewport = window.matchMedia(MOBILE_QUERY).matches;
        if (!channelIO || !isMobileViewport) return;
        channelIO(isShown ? 'hideChannelButton' : 'showChannelButton');
    }, [isShown]);
    const buttonClass =
        'flex h-12 flex-1 items-center justify-center rounded-2xl text-[15px] font-semibold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-crema';

    return (
        <div
            className={cn(
                'fixed inset-x-0 bottom-0 z-40 border-t border-white/10 bg-roast/95 px-4 pb-[calc(env(safe-area-inset-bottom)+12px)] pt-3 backdrop-blur-md transition-[transform,opacity] duration-300 md:hidden',
                isShown ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-full opacity-0',
            )}
            aria-hidden={!isShown}
        >
            <p className="mb-2 text-center text-[13px] text-bean-soft">무료로 받고 첫 잔을 내려 보세요</p>
            <div className="flex gap-2">
                <a href={APP_STORE_URL} target="_blank" rel="noopener noreferrer" tabIndex={isShown ? 0 : -1} className={cn(buttonClass, 'bg-crema text-roast')}>
                    App Store
                </a>
                <a href={PLAY_STORE_URL} target="_blank" rel="noopener noreferrer" tabIndex={isShown ? 0 : -1} className={cn(buttonClass, 'text-crema ring-1 ring-crema/40')}>
                    Google Play
                </a>
            </div>
        </div>
    );
}
