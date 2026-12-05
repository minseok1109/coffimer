import Image from 'next/image';
import { LANDING_PHOTOS } from './assets';
import { HERO_CTA_ID, RECIPE_SOURCES, SECTION_IDS } from './constants';
import { HeroTimer } from './HeroTimer';
import { DownloadQr, StoreBadges } from './StoreBadges';

const DESKTOP_MEDIA_QUERY = '(min-width: 1024px)';

export function Hero() {
    return (
        <section aria-labelledby="hero-title" className="relative overflow-hidden">
            <link rel="preload" as="image" href={LANDING_PHOTOS.pour.src} media={DESKTOP_MEDIA_QUERY} fetchPriority="high" />
            <div className="mx-auto grid max-w-[1200px] gap-10 px-5 pb-12 pt-8 md:px-10 md:pt-16 lg:grid-cols-12 lg:gap-6 lg:pb-24 lg:pt-20">
                <div className="lg:col-span-6 lg:pt-10">
                    <p className="text-[13px] font-semibold tracking-[0.04em] text-espresso">
                        핸드드립 레시피 · 커피 타이머 앱
                    </p>
                    <h1
                        id="hero-title"
                        className="mt-4 font-editorial text-[40px] font-bold leading-[1.18] tracking-[-0.03em] text-roast md:text-[64px] lg:text-[72px] lg:leading-[1.12]"
                    >
                        감 말고,
                        <br />
                        레시피로 내리는 핸드드립
                    </h1>
                    <p className="mt-5 max-w-[30em] text-[16px] leading-[1.7] text-bean-muted [text-wrap:pretty] md:mt-7 md:text-[19px]">
                        테츠 카츠야 4:6부터 오늘의 로스터리 레시피까지.{' '}
                        <span className="block md:inline">물 붓는 타이밍과 양은 Coffimer가 <span className="whitespace-nowrap">초 단위로</span> 알려드려요.</span>
                    </p>
                    <div id={HERO_CTA_ID} className="mt-6 md:mt-9">
                        <StoreBadges />
                    </div>
                    <div className="mt-5 flex flex-wrap items-center gap-x-8 gap-y-5 md:mt-8">
                        <DownloadQr />
                        <a
                            href={`#${SECTION_IDS.recipes}`}
                            className="text-[15px] font-semibold text-espresso underline decoration-espresso/30 underline-offset-[6px] transition-colors hover:decoration-espresso"
                        >
                            인기 레시피 둘러보기
                        </a>
                    </div>
                </div>

                <div className="relative flex justify-center lg:col-span-6 lg:justify-start">
                    <div className="absolute inset-x-[-20px] bottom-[-48px] top-[42%] overflow-hidden rounded-[28px] md:inset-x-0 md:top-[22%] lg:bottom-0 lg:left-[34%] lg:right-[-40px] lg:top-[6%]">
                        <Image
                            src={LANDING_PHOTOS.pour.src}
                            width={LANDING_PHOTOS.pour.width}
                            height={LANDING_PHOTOS.pour.height}
                            alt={LANDING_PHOTOS.pour.alt}
                            unoptimized
                            loading="lazy"
                            className="h-full w-full object-cover object-[62%_center]"
                        />
                        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-roast/55 via-roast/10 to-transparent" />
                        <p className="absolute bottom-4 right-5 font-numeric text-[11px] tracking-[0.12em] text-crema/85 lg:bottom-6 lg:right-7">
                            FIG. 01 — 2차 푸어, 92°C
                        </p>
                    </div>
                    <div className="relative lg:ml-[4%]">
                        <HeroTimer />
                    </div>
                </div>
            </div>

            <div className="border-y border-roast/10">
                <div className="mx-auto flex max-w-[1200px] flex-col gap-3 px-5 py-6 md:flex-row md:items-center md:gap-8 md:px-10">
                    <p className="shrink-0 font-numeric text-[12px] tracking-[0.14em] text-bean-muted">레시피 출처</p>
                    <ul className="flex flex-wrap items-center gap-x-4 gap-y-1 font-editorial md:gap-x-3 text-[17px] font-bold text-roast md:text-[19px]">
                        {RECIPE_SOURCES.map((source, index) => (
                            <li key={source} className="flex items-center md:gap-3">
                                {index > 0 ? (
                                    <span aria-hidden="true" className="hidden text-bean-soft md:inline">
                                        ·
                                    </span>
                                ) : null}
                                {source}
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </section>
    );
}
