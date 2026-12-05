import { NextResponse, type NextRequest } from 'next/server';
import { APP_STORE_URL, PLAY_STORE_URL, SECTION_IDS } from '../_landing/constants';

const ANDROID_PATTERN = /android/i;
const APPLE_PATTERN = /iphone|ipad|ipod|macintosh/i;

export function GET(request: NextRequest) {
    const userAgent = request.headers.get('user-agent') ?? '';
    if (ANDROID_PATTERN.test(userAgent)) return NextResponse.redirect(PLAY_STORE_URL);
    if (APPLE_PATTERN.test(userAgent)) return NextResponse.redirect(APP_STORE_URL);
    return NextResponse.redirect(new URL(`/#${SECTION_IDS.download}`, request.url));
}
