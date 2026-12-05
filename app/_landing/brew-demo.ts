import { HERO_DEMO, type DemoStep } from './constants';

export interface DemoSnapshot {
    elapsedSec: number;
    stepIndex: number;
    step: DemoStep;
    nextStep: DemoStep | null;
    stepEndSec: number;
    stepProgress: number;
    pouredGrams: number;
    remainingGrams: number;
    isComplete: boolean;
}

export const DEMO_COMPLETE_HOLD_SEC = 4;

export function getDemoSnapshot(elapsedSec: number): DemoSnapshot {
    const { steps, totalSec, waterGrams } = HERO_DEMO;
    const clampedSec = Math.min(Math.max(elapsedSec, 0), totalSec);
    const stepIndex = steps.reduce(
        (current, step, index) => (step.startSec <= clampedSec ? index : current),
        0,
    );
    const step = steps[stepIndex];
    const nextStep = steps[stepIndex + 1] ?? null;
    const stepEndSec = nextStep ? nextStep.startSec : totalSec;
    const stepDuration = stepEndSec - step.startSec;
    const stepProgress = stepDuration > 0 ? (clampedSec - step.startSec) / stepDuration : 1;
    const previousCumulative = step.cumulativeGrams - step.waterGrams;
    const pouredGrams = Math.round(previousCumulative + step.waterGrams * stepProgress);

    return {
        elapsedSec: clampedSec,
        stepIndex,
        step,
        nextStep,
        stepEndSec,
        stepProgress,
        pouredGrams,
        remainingGrams: waterGrams - step.cumulativeGrams,
        isComplete: clampedSec >= totalSec,
    };
}

export function getNextElapsed(elapsedSec: number): number {
    const loopLength = HERO_DEMO.totalSec + DEMO_COMPLETE_HOLD_SEC;
    return elapsedSec + 1 >= loopLength ? 0 : elapsedSec + 1;
}
