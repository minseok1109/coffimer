import { describe, expect, it } from 'vitest';
import { DEMO_COMPLETE_HOLD_SEC, getDemoSnapshot, getNextElapsed } from '@/app/_landing/brew-demo';
import { GRINDERS, HERO_DEMO } from '@/app/_landing/constants';
import { clicksToMicrons, micronsToClicks } from '@/app/_landing/grind';

describe('hero brew demo', () => {
    it('shows the second pour with its cumulative water at 1:15', () => {
        const snapshot = getDemoSnapshot(75);
        expect(snapshot.step.title).toBe('2차 푸어');
        expect(snapshot.step.waterGrams).toBe(60);
        expect(snapshot.step.cumulativeGrams).toBe(120);
        expect(snapshot.nextStep?.title).toBe('3차 푸어');
        expect(snapshot.nextStep?.startSec).toBe(90);
        expect(snapshot.remainingGrams).toBe(180);
    });

    it('switches step exactly at the next pour time', () => {
        expect(getDemoSnapshot(89).step.title).toBe('2차 푸어');
        expect(getDemoSnapshot(90).step.title).toBe('3차 푸어');
    });

    it('completes at the total time and loops back after the hold', () => {
        expect(getDemoSnapshot(HERO_DEMO.totalSec).isComplete).toBe(true);
        expect(getDemoSnapshot(HERO_DEMO.totalSec).pouredGrams).toBe(HERO_DEMO.waterGrams);
        const lastTick = HERO_DEMO.totalSec + DEMO_COMPLETE_HOLD_SEC - 1;
        expect(getNextElapsed(lastTick)).toBe(0);
        expect(getNextElapsed(75)).toBe(76);
    });
});

describe('grind size conversion', () => {
    const comandante = GRINDERS.find((grinder) => grinder.id === 'comandante_c40')!;

    it('returns the app reference points exactly', () => {
        expect(clicksToMicrons(comandante, 25)).toBe(600);
        expect(clicksToMicrons(comandante, 8)).toBe(250);
    });

    it('interpolates between reference points and clamps to the range', () => {
        expect(clicksToMicrons(comandante, 30)).toBe(750);
        expect(clicksToMicrons(comandante, 99)).toBe(comandante.micronRange.max);
    });

    it('converts microns back to clicks', () => {
        expect(micronsToClicks(comandante, 600)).toBe(25);
        expect(micronsToClicks(comandante, 750)).toBe(30);
    });
});
