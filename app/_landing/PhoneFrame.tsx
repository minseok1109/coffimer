import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface PhoneFrameProps {
    children: ReactNode;
    className?: string;
    screenClassName?: string;
    statusTone?: 'dark' | 'light';
}

export function PhoneFrame({
    children,
    className,
    screenClassName,
    statusTone = 'dark',
}: PhoneFrameProps) {
    return (
        <div
            className={cn(
                'relative aspect-[9/19.5] rounded-[2.9rem] bg-[#120c0a] p-[9px] ring-1 ring-white/10',
                'shadow-[inset_0_0_0_1.5px_rgba(255,255,255,0.06),0_50px_80px_-40px_rgba(28,19,16,0.7),0_24px_40px_-24px_rgba(28,19,16,0.5)]',
                className,
            )}
        >
            <div
                className={cn(
                    'relative flex h-full flex-col overflow-hidden rounded-[2.35rem] bg-paper',
                    screenClassName,
                )}
            >
                <StatusBar tone={statusTone} />
                {children}
            </div>
        </div>
    );
}

function StatusBar({ tone }: { tone: 'dark' | 'light' }) {
    const color = tone === 'dark' ? 'text-roast' : 'text-crema';
    return (
        <div
            aria-hidden="true"
            className={cn(
                'relative z-10 flex h-[42px] shrink-0 items-center justify-between px-[8%] pt-1 font-pretendard text-[12px] font-semibold',
                color,
            )}
        >
            <span className="font-numeric tracking-tight">9:41</span>
            <span className="absolute left-1/2 top-[9px] h-[24px] w-[30%] max-w-[84px] -translate-x-1/2 rounded-full bg-[#120c0a]" />
            <span className="flex items-center gap-1.5">
                <svg width="16" height="10" viewBox="0 0 16 10" fill="currentColor">
                    <rect x="0" y="6" width="3" height="4" rx="1" />
                    <rect x="4.3" y="4" width="3" height="6" rx="1" />
                    <rect x="8.6" y="2" width="3" height="8" rx="1" />
                    <rect x="12.9" y="0" width="3" height="10" rx="1" />
                </svg>
                <svg width="22" height="11" viewBox="0 0 22 11" fill="none">
                    <rect x="0.5" y="0.5" width="18" height="10" rx="3" stroke="currentColor" opacity="0.5" />
                    <rect x="2" y="2" width="14" height="7" rx="1.6" fill="currentColor" />
                    <rect x="19.5" y="3.5" width="1.5" height="4" rx="0.75" fill="currentColor" opacity="0.5" />
                </svg>
            </span>
        </div>
    );
}
