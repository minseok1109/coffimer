'use client';

import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Pause, Play, RotateCcw } from 'lucide-react';
import { HERO_DEMO } from './constants';
import { getDemoSnapshot, getNextElapsed } from './brew-demo';
import { PhoneFrame } from './PhoneFrame';
import { formatClock, formatShortClock, RollingDigits } from './RollingDigits';

const TICK_MS = 1000;
const REDUCED_MOTION_QUERY = '(prefers-reduced-motion: reduce)';

function useIsVisible<T extends Element>() {
    const ref = useRef<T>(null);
    const [isVisible, setIsVisible] = useState(true);
    useEffect(() => {
        const element = ref.current;
        if (!element) return;
        const observer = new IntersectionObserver(([entry]) => setIsVisible(entry.isIntersecting));
        observer.observe(element);
        return () => observer.disconnect();
    }, []);
    return { ref, isVisible };
}

function usePrefersReducedMotion() {
    const [prefersReduced, setPrefersReduced] = useState(false);
    useEffect(() => {
        const media = window.matchMedia(REDUCED_MOTION_QUERY);
        setPrefersReduced(media.matches);
        const handleChange = (event: MediaQueryListEvent) => setPrefersReduced(event.matches);
        media.addEventListener('change', handleChange);
        return () => media.removeEventListener('change', handleChange);
    }, []);
    return prefersReduced;
}

export function HeroTimer() {
    const [elapsedSec, setElapsedSec] = useState<number>(HERO_DEMO.initialSec);
    const [isPausedByUser, setIsPausedByUser] = useState(false);
    const prefersReducedMotion = usePrefersReducedMotion();
    const { ref, isVisible } = useIsVisible<HTMLDivElement>();
    const isRunning = !isPausedByUser && !prefersReducedMotion && isVisible;

    useEffect(() => {
        if (!isRunning) return;
        const intervalId = window.setInterval(() => setElapsedSec(getNextElapsed), TICK_MS);
        return () => window.clearInterval(intervalId);
    }, [isRunning]);

    const snapshot = getDemoSnapshot(elapsedSec);
    const { step, nextStep, stepIndex } = snapshot;
    const isPlaying = !isPausedByUser && !prefersReducedMotion;
    const toggleLabel = isPlaying ? '일시정지' : '재생';
    const clock = formatClock(snapshot.elapsedSec);

    const handleToggle = () => {
        if (prefersReducedMotion) return;
        setIsPausedByUser((paused) => !paused);
    };
    const handleReset = () => setElapsedSec(0);

    return (
        <div ref={ref} className="relative">
            <PhoneFrame className="w-[292px] md:w-[318px]">
                <div className="flex h-10 shrink-0 items-center px-4">
                    <ChevronLeft aria-hidden="true" className="h-5 w-5 text-roast" strokeWidth={2} />
                    <p className="flex-1 text-center text-[13px] font-semibold text-roast">
                        {HERO_DEMO.recipeName}
                    </p>
                    <span className="w-5" />
                </div>
                <p className="mx-4 rounded-full bg-crema py-1.5 text-center font-numeric text-[11px] tracking-tight text-bean-muted">
                    {HERO_DEMO.coffeeGrams}g · {HERO_DEMO.waterGrams}g · {HERO_DEMO.ratioLabel} ·{' '}
                    {HERO_DEMO.temperatureC}°C · {formatShortClock(HERO_DEMO.totalSec)}
                </p>

                <div className="mx-4 mt-3 rounded-[20px] bg-white px-4 pb-3 pt-3 shadow-[0_1px_2px_rgba(28,19,16,0.06)] ring-1 ring-bean-line/70">
                    <p className="text-center text-[11px] font-medium text-bean-muted">현재 시간</p>
                    <div className="mt-1 flex items-center justify-between">
                        <span className="flex h-8 w-8 items-center justify-center rounded-full ring-1 ring-bean-line">
                            <ChevronLeft aria-hidden="true" className="h-4 w-4 text-bean-muted" />
                        </span>
                        <time
                            dateTime={`PT${Math.floor(snapshot.elapsedSec / 60)}M${snapshot.elapsedSec % 60}S`}
                            className="whitespace-nowrap font-numeric text-[48px] font-medium leading-none tracking-[-0.04em] text-roast md:text-[54px]"
                        >
                            <span className="sr-only">{clock}</span>
                            <RollingDigits value={clock} separatorClassName="mx-0.5 text-copper" />
                        </time>
                        <span className="flex h-8 w-8 items-center justify-center rounded-full ring-1 ring-bean-line">
                            <ChevronRight aria-hidden="true" className="h-4 w-4 text-bean-muted" />
                        </span>
                    </div>
                    <div className="mt-3 flex justify-center gap-4 border-t border-bean-line/70 pt-2 text-[11px] text-bean-muted">
                        <span>
                            단계 완료 <b className="font-numeric font-medium text-roast">{formatShortClock(snapshot.stepEndSec)}</b>
                        </span>
                        <span aria-hidden="true" className="w-px bg-bean-line" />
                        <span>
                            전체 <b className="font-numeric font-medium text-roast">{formatShortClock(HERO_DEMO.totalSec)}</b>
                        </span>
                    </div>
                </div>

                <div className="mx-4 mt-3 rounded-[20px] bg-crema px-4 py-3">
                    <p className="text-[11px] font-semibold text-espresso">현재 단계</p>
                    <p className="mt-1 text-[15px] font-semibold text-roast">
                        {snapshot.isComplete ? '추출 완료' : step.title}
                        <span className="font-numeric font-normal text-bean-muted">
                            {' '}
                            · {step.waterGrams}g · 누적 {step.cumulativeGrams}g
                        </span>
                    </p>
                    <div
                        className="mt-2.5 flex h-2.5 gap-[3px] overflow-hidden rounded-full"
                        role="progressbar"
                        aria-label="물 붓기 진행률"
                        aria-valuemin={0}
                        aria-valuemax={HERO_DEMO.waterGrams}
                        aria-valuenow={snapshot.pouredGrams}
                    >
                        {HERO_DEMO.steps.map((demoStep, index) => {
                            const fill = (() => {
                                if (index < stepIndex) return 1;
                                if (index === stepIndex) return snapshot.stepProgress;
                                return 0;
                            })();
                            return (
                                <span key={demoStep.title} className="relative flex-1 overflow-hidden bg-roast/10">
                                    <span
                                        className="water-fill absolute inset-0 bg-copper"
                                        style={{ transform: `scaleX(${fill})` }}
                                    />
                                </span>
                            );
                        })}
                    </div>
                    <div className="mt-2 flex justify-between font-numeric text-[11px] text-bean-muted">
                        <span>
                            이번 <b className="font-medium text-roast">{step.waterGrams}g</b>
                        </span>
                        <span>
                            남은 <b className="font-medium text-roast">{snapshot.remainingGrams}g</b>
                        </span>
                        <span>
                            총 <b className="font-medium text-roast">{HERO_DEMO.waterGrams}g</b>
                        </span>
                    </div>
                </div>

                <div className="mx-4 mt-2.5 flex items-center justify-between rounded-[18px] px-4 py-2.5 ring-1 ring-bean-line">
                    <div>
                        <p className="text-[11px] font-medium text-bean-muted">다음 단계</p>
                        <p className="mt-0.5 text-[14px] font-semibold text-roast">
                            {nextStep ? nextStep.title : '드로다운'}{' '}
                            <span className="font-numeric font-normal">
                                {formatShortClock(nextStep ? nextStep.startSec : HERO_DEMO.totalSec)}
                            </span>
                        </p>
                    </div>
                    <p className="font-numeric text-[14px] font-medium text-espresso">
                        {nextStep ? `${nextStep.waterGrams}g` : '0g'}
                    </p>
                </div>


                <ol aria-label="전체 단계" className="mx-4 mt-2.5 space-y-[3px]">
                    {HERO_DEMO.steps.map((demoStep, index) => {
                        const isCurrent = index === stepIndex && !snapshot.isComplete;
                        const isDone = index < stepIndex || snapshot.isComplete;
                        const rowTone = (() => {
                            if (isCurrent) return 'bg-roast text-paper';
                            if (isDone) return 'text-bean-muted line-through decoration-bean-muted/40';
                            return 'text-bean-muted';
                        })();
                        return (
                            <li
                                key={demoStep.title}
                                aria-current={isCurrent ? 'step' : undefined}
                                className={`flex items-center justify-between rounded-lg px-2.5 py-[5px] font-numeric text-[11px] ${rowTone}`}
                            >
                                <span className="font-pretendard font-medium">{demoStep.title}</span>
                                <span>
                                    {formatShortClock(demoStep.startSec)} · {demoStep.cumulativeGrams}g
                                </span>
                            </li>
                        );
                    })}
                </ol>

                <div className="mx-4 mt-auto mb-5 flex gap-2 pt-3">
                    <button
                        type="button"
                        onClick={handleToggle}
                        aria-pressed={!isPlaying}
                        aria-label={`데모 타이머 ${toggleLabel}`}
                        className="flex h-11 flex-[2] items-center justify-center gap-2 rounded-2xl bg-roast text-[13px] font-semibold text-paper focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-roast"
                    >
                        {isPlaying ? (
                            <Pause aria-hidden="true" className="h-4 w-4" />
                        ) : (
                            <Play aria-hidden="true" className="h-4 w-4" />
                        )}
                        {toggleLabel}
                    </button>
                    <button
                        type="button"
                        onClick={handleReset}
                        aria-label="데모 타이머 처음부터"
                        className="flex h-11 flex-1 items-center justify-center gap-1.5 rounded-2xl text-[13px] font-semibold text-bean-muted ring-1 ring-bean-line focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-roast"
                    >
                        <RotateCcw aria-hidden="true" className="h-4 w-4" />
                        리셋
                    </button>
                </div>
            </PhoneFrame>
        </div>
    );
}
