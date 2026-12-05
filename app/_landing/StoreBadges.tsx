import Image from 'next/image';
import { cn } from '@/lib/utils';
import { DOWNLOAD_QR } from './assets';
import { APP_STORE_URL, PLAY_STORE_URL } from './constants';

type BadgeTone = 'dark' | 'light';

const TONE_CLASS: Record<BadgeTone, string> = {
    dark: 'bg-roast text-paper hover:bg-[#2b1e18] focus-visible:outline-roast',
    light: 'bg-paper text-roast hover:bg-crema focus-visible:outline-paper',
};

interface StoreBadgesProps {
    tone?: BadgeTone;
    className?: string;
}

export function StoreBadges({ tone = 'dark', className }: StoreBadgesProps) {
    const badgeClass = cn(
        'inline-flex h-[56px] min-w-[164px] items-center gap-3 rounded-2xl px-5 transition-colors',
        'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2',
        TONE_CLASS[tone],
    );
    return (
        <div className={cn('flex flex-wrap gap-3', className)}>
            <a
                href={APP_STORE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className={badgeClass}
            >
                <AppleGlyph />
                <span className="flex flex-col text-left leading-none">
                    <span className="text-[11px] font-medium opacity-70">iPhone · iPad</span>
                    <span className="mt-1 text-[18px] font-semibold tracking-tight">App Store</span>
                    <span className="sr-only">에서 Coffimer 무료로 받기</span>
                </span>
            </a>
            <a
                href={PLAY_STORE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className={badgeClass}
            >
                <PlayGlyph />
                <span className="flex flex-col text-left leading-none">
                    <span className="text-[11px] font-medium opacity-70">Android</span>
                    <span className="mt-1 text-[18px] font-semibold tracking-tight">Google Play</span>
                    <span className="sr-only">에서 Coffimer 무료로 받기</span>
                </span>
            </a>
        </div>
    );
}

export function DownloadQr({ tone = 'dark' }: { tone?: BadgeTone }) {
    const isDark = tone === 'dark';
    return (
        <div className="hidden items-center gap-4 lg:flex">
            <div className="rounded-2xl bg-paper p-3 ring-1 ring-bean-line">
                <Image
                    src={DOWNLOAD_QR.src}
                    width={DOWNLOAD_QR.size}
                    height={DOWNLOAD_QR.size}
                    alt="Coffimer 앱 다운로드 QR 코드"
                    unoptimized
                />
            </div>
            <p
                className={cn(
                    'max-w-[11em] text-[14px] leading-[1.6]',
                    isDark ? 'text-bean-muted' : 'text-bean-soft',
                )}
            >
                휴대폰 카메라로 스캔하면 기기에 맞는 스토어가 열려요.
            </p>
        </div>
    );
}

function AppleGlyph() {
    return (
        <svg aria-hidden="true" className="h-6 w-6" viewBox="0 0 24 24" fill="currentColor">
            <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
        </svg>
    );
}

function PlayGlyph() {
    return (
        <svg aria-hidden="true" className="h-[22px] w-[22px]" viewBox="0 0 24 24" fill="currentColor">
            <path d="M3.609 1.814L13.792 12 3.61 22.186a.996.996 0 0 1-.61-.92V2.734a1 1 0 0 1 .609-.92zm10.89 10.893l2.302 2.302-10.937 6.333 8.635-8.635zm3.199-3.198l2.807 1.626a1 1 0 0 1 0 1.73l-2.808 1.626L15.206 12l2.492-2.491zM5.864 2.658L16.8 8.99l-2.302 2.302-8.634-8.634z" />
        </svg>
    );
}
