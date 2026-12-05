import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface SectionHeadingProps {
    id?: string;
    index: string;
    eyebrow: string;
    title: ReactNode;
    description?: ReactNode;
    tone?: 'light' | 'dark';
    className?: string;
}

export function SectionHeading({
    id,
    index,
    eyebrow,
    title,
    description,
    tone = 'light',
    className,
}: SectionHeadingProps) {
    const isDark = tone === 'dark';
    return (
        <div className={cn('max-w-[40rem]', className)}>
            <h2 id={id}>
                <span
                    className={cn(
                        'flex items-center gap-3 text-[13px] font-semibold tracking-[0.06em]',
                        isDark ? 'text-bean-soft' : 'text-espresso',
                    )}
                >
                    <span className="font-numeric font-medium tracking-[0.12em]">{index}</span>
                    <span aria-hidden="true" className="h-px w-8 bg-current opacity-60" />
                    <span>{eyebrow}</span>
                </span>
                <span
                    className={cn(
                        'mt-5 block font-editorial text-[31px] font-bold leading-[1.28] tracking-[-0.02em] md:text-[46px] md:leading-[1.22]',
                        isDark ? 'text-crema' : 'text-roast',
                    )}
                >
                    {title}
                </span>
            </h2>
            {description ? (
                <p
                    className={cn(
                        'mt-5 text-[17px] leading-[1.75] md:text-[18px]',
                        isDark ? 'text-bean-soft' : 'text-bean-muted',
                    )}
                >
                    {description}
                </p>
            ) : null}
        </div>
    );
}
