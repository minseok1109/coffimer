import type { Metadata } from 'next';
import './_landing/landing.css';
import { APP_STORE_ID, PAGE_DESCRIPTION, PAGE_TITLE } from './_landing/constants';
import { LandingPage } from './_landing/LandingPage';

const OG_IMAGE = {
    url: '/og.png',
    width: 1200,
    height: 630,
    alt: 'Coffimer 핸드드립 레시피와 커피 타이머 앱',
};

export const metadata: Metadata = {
    title: { absolute: PAGE_TITLE },
    description: PAGE_DESCRIPTION,
    alternates: { canonical: '/' },
    itunes: { appId: APP_STORE_ID },
    openGraph: {
        type: 'website',
        locale: 'ko_KR',
        url: '/',
        siteName: 'Coffimer',
        title: PAGE_TITLE,
        description: PAGE_DESCRIPTION,
        images: [OG_IMAGE],
    },
    twitter: {
        card: 'summary_large_image',
        title: PAGE_TITLE,
        description: PAGE_DESCRIPTION,
        images: [OG_IMAGE.url],
    },
};

export default function HomePage() {
    return <LandingPage />;
}
