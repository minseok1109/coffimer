'use client';

import { useId, useState } from 'react';
import { cn } from '@/lib/utils';
import { GRINDERS } from './constants';
import { clicksToMicrons, micronsToClicks } from './grind';

type InputMode = 'clicks' | 'microns';
const MICRON_STEP = 10;

export function GrindConverter() {
    const [grinderId, setGrinderId] = useState(GRINDERS[0].id);
    const [mode, setMode] = useState<InputMode>('clicks');
    const [clicks, setClicks] = useState(GRINDERS[0].defaultClicks);
    const sliderId = useId();

    const grinder = GRINDERS.find((item) => item.id === grinderId) ?? GRINDERS[0];
    const microns = clicksToMicrons(grinder, clicks);

    const selectGrinder = (id: string) => {
        const next = GRINDERS.find((item) => item.id === id) ?? GRINDERS[0];
        setGrinderId(next.id);
        setClicks(next.defaultClicks);
    };

    const isClickMode = mode === 'clicks';
    const slider = isClickMode
        ? { min: grinder.clickRange.min, max: grinder.clickRange.max, step: 1, value: clicks, label: '클릭 수' }
        : { min: grinder.micronRange.min, max: grinder.micronRange.max, step: MICRON_STEP, value: microns, label: '마이크론' };

    const handleSlider = (value: number) => {
        if (isClickMode) setClicks(value);
        else setClicks(micronsToClicks(grinder, value));
    };

    return (
        <div className="rounded-[28px] bg-white p-6 ring-1 ring-bean-line md:p-8">
            <p className="text-[13px] font-semibold text-espresso">분쇄도 변환</p>
            <div role="radiogroup" aria-label="그라인더 선택" className="mt-4 grid grid-cols-3 gap-2">
                {GRINDERS.map((item) => (
                    <button
                        key={item.id}
                        type="button"
                        role="radio"
                        aria-checked={item.id === grinder.id}
                        onClick={() => selectGrinder(item.id)}
                        className={cn(
                            'min-h-[52px] rounded-2xl px-2 text-[13px] font-semibold leading-tight transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-roast',
                            item.id === grinder.id ? 'bg-roast text-paper' : 'bg-crema/70 text-bean-muted hover:text-roast',
                        )}
                    >
                        {item.label}
                    </button>
                ))}
            </div>

            <div role="radiogroup" aria-label="입력 방식" className="mt-6 inline-flex rounded-full bg-crema p-1">
                {(['clicks', 'microns'] as InputMode[]).map((option) => (
                    <button
                        key={option}
                        type="button"
                        role="radio"
                        aria-checked={mode === option}
                        onClick={() => setMode(option)}
                        className={cn(
                            'h-9 rounded-full px-4 text-[13px] font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-roast',
                            mode === option ? 'bg-white text-roast shadow-sm' : 'text-bean-muted',
                        )}
                    >
                        {option === 'clicks' ? '클릭 수로 입력' : '마이크론으로 입력'}
                    </button>
                ))}
            </div>

            <div className="mt-7 grid grid-cols-2 gap-4 border-t border-bean-line pt-6">
                <div>
                    <p className="text-[13px] text-bean-muted">클릭</p>
                    <p className="mt-1 font-numeric text-[40px] font-medium leading-none tracking-[-0.03em] text-roast">
                        {clicks}
                    </p>
                </div>
                <div>
                    <p className="text-[13px] text-bean-muted">약 마이크론</p>
                    <p className="mt-1 font-numeric text-[40px] font-medium leading-none tracking-[-0.03em] text-roast">
                        {microns}
                        <span className="ml-1 text-[18px] text-bean-muted">μm</span>
                    </p>
                </div>
            </div>

            <label htmlFor={sliderId} className="mt-6 block text-[13px] font-medium text-bean-muted">
                {slider.label} 조절
            </label>
            <input
                id={sliderId}
                type="range"
                min={slider.min}
                max={slider.max}
                step={slider.step}
                value={slider.value}
                onChange={(event) => handleSlider(Number(event.target.value))}
                className="mt-3 w-full accent-roast"
            />
            <div className="mt-1 flex justify-between font-numeric text-[12px] text-bean-muted">
                <span>{slider.min}</span>
                <span>{slider.max}</span>
            </div>
        </div>
    );
}
