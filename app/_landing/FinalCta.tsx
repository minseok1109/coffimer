import { SECTION_IDS } from './constants';
import { DownloadQr, StoreBadges } from './StoreBadges';

export function FinalCta() {
    return (
        <section id={SECTION_IDS.download} aria-labelledby="final-cta-title" className="grain-dark scroll-mt-16 bg-roast text-crema">
            <div className="mx-auto flex max-w-[1200px] flex-col items-start px-5 py-24 md:px-10 md:py-32 lg:flex-row lg:items-end lg:justify-between lg:gap-10">
                <div>
                    <p aria-hidden="true" className="font-numeric text-[clamp(88px,22vw,224px)] font-medium leading-[0.9] tracking-[-0.06em] text-crema">
                        00<span className="text-copper">:</span>00
                    </p>
                    <h2 id="final-cta-title" className="mt-6 font-editorial text-[32px] font-bold leading-[1.25] md:text-[48px]">
                        첫 잔은 지금 시작하세요
                    </h2>
                    <p className="mt-4 text-[17px] leading-[1.7] text-bean-soft">설치는 무료, 첫 레시피는 3분 30초면 충분해요.</p>
                </div>
                <div className="mt-10 flex flex-col gap-6 lg:mt-0 lg:items-end">
                    <StoreBadges tone="light" />
                    <DownloadQr tone="light" />
                </div>
            </div>
        </section>
    );
}
