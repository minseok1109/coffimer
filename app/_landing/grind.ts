import type { GrinderProfile } from './constants';

type Point = { x: number; y: number };

function interpolate(points: Point[], x: number): number {
    const sorted = [...points].sort((a, b) => a.x - b.x);
    const first = sorted[0];
    const last = sorted[sorted.length - 1];
    if (x <= first.x) return first.y;
    if (x >= last.x) return last.y;
    const upperIndex = sorted.findIndex((point) => point.x >= x);
    const lower = sorted[upperIndex - 1];
    const upper = sorted[upperIndex];
    const ratio = (x - lower.x) / (upper.x - lower.x);
    return lower.y + (upper.y - lower.y) * ratio;
}

function getCalibrationPoints(grinder: GrinderProfile): Point[] {
    return [
        { x: grinder.clickRange.min, y: grinder.micronRange.min },
        ...grinder.referencePoints.map(({ clicks, microns }) => ({ x: clicks, y: microns })),
        { x: grinder.clickRange.max, y: grinder.micronRange.max },
    ];
}

export function clicksToMicrons(grinder: GrinderProfile, clicks: number): number {
    return Math.round(interpolate(getCalibrationPoints(grinder), clicks));
}

export function micronsToClicks(grinder: GrinderProfile, microns: number): number {
    const inverted = getCalibrationPoints(grinder).map(({ x, y }) => ({ x: y, y: x }));
    return Math.round(interpolate(inverted, microns));
}
