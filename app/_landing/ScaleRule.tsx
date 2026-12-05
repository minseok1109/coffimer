import { cn } from '@/lib/utils';

interface ScaleRuleProps {
    labels: string[];
    tone?: 'light' | 'dark';
    className?: string;
}

export function ScaleRule({ labels, tone = 'light', className }: ScaleRuleProps) {
    const isDark = tone === 'dark';
    return (
        <div aria-hidden="true" className={cn('mx-auto w-full max-w-[1200px] px-5 md:px-10', className)}>
            <div className={cn('scale-ticks h-[14px] w-full', isDark ? 'text-white/20' : 'text-roast/20')} />
            <div
                className={cn(
                    'mt-2 flex justify-between font-numeric text-[11px] tracking-[0.08em]',
                    isDark ? 'text-bean-soft/70' : 'text-bean-muted/80',
                )}
            >
                {labels.map((label) => (
                    <span key={label}>{label}</span>
                ))}
            </div>
        </div>
    );
}
