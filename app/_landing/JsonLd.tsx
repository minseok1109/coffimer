import {
    APP_STORE_URL,
    FAQ_ITEMS,
    PAGE_DESCRIPTION,
    PLAY_STORE_URL,
    SITE_URL,
} from './constants';

const mobileApplication = {
    '@context': 'https://schema.org',
    '@type': 'MobileApplication',
    name: 'Coffimer',
    description: PAGE_DESCRIPTION,
    url: SITE_URL,
    operatingSystem: 'iOS, Android',
    applicationCategory: 'LifestyleApplication',
    inLanguage: 'ko',
    installUrl: [APP_STORE_URL, PLAY_STORE_URL],
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'KRW' },
};

const faqPage = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQ_ITEMS.map((item) => ({
        '@type': 'Question',
        name: item.question,
        acceptedAnswer: { '@type': 'Answer', text: item.answer },
    })),
};

const organization = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'Coffimer',
    url: SITE_URL,
    logo: `${SITE_URL}/images/logo.png`,
    sameAs: [APP_STORE_URL, PLAY_STORE_URL],
};

export function JsonLd() {
    return (
        <>
            {[mobileApplication, faqPage, organization].map((data) => (
                <script
                    key={data['@type']}
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
                />
            ))}
        </>
    );
}
