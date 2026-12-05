import localFont from 'next/font/local';
import { IBM_Plex_Mono } from 'next/font/google';

export const uiFont = localFont({
    src: './fonts/pretendard-landing.woff2',
    weight: '400 700',
    display: 'swap',
    variable: '--font-ui',
    fallback: ['-apple-system', 'BlinkMacSystemFont', 'Apple SD Gothic Neo', 'Noto Sans KR', 'sans-serif'],
});

export const editorialFont = localFont({
    src: './fonts/noto-serif-kr-landing.woff2',
    weight: '700',
    display: 'swap',
    variable: '--font-editorial',
    fallback: ['AppleMyungjo', 'Nanum Myeongjo', 'serif'],
});

export const numericFont = IBM_Plex_Mono({
    weight: '500',
    subsets: ['latin'],
    display: 'swap',
    variable: '--font-numeric',
});
