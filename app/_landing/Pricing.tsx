import { Check } from 'lucide-react';
import { ProWaitlistForm } from './ProWaitlistForm';
import { SectionHeading } from './SectionHeading';
import { SmartStoreLink } from './SmartStoreLink';

const FREE_FEATURES = ['레시피 라이브러리', '단계별 타이머', '나만의 레시피', '원두 기록'] as const;
const PRO_FEATURES = ['AI 원두 인식 무제한', '추출 기록 분석', '클라우드 백업'] as const;

export function Pricing() {
    return (
        <section aria-labelledby="pricing-title" className="bg-crema">
            <div className="mx-auto max-w-[1200px] px-5 py-24 md:px-10 md:py-32">
                <SectionHeading
                    id="pricing-title"
                    index="09"
                    eyebrow="요금제"
                    title="무료로 시작하고, 더 깊어지면 Pro로"
                    description="매일 내리는 데 필요한 기능은 모두 무료예요. 기록을 더 깊게 쓰고 싶은 분을 위해 Pro를 준비하고 있어요."
                />
                <div className="mt-12 grid gap-5 lg:grid-cols-2">
                    <article className="flex flex-col rounded-[28px] bg-paper p-7 ring-1 ring-bean-line md:p-10">
                        <h3 className="font-editorial text-[26px] font-bold text-roast">Free</h3>
                        <p className="mt-4 font-numeric text-[44px] font-medium tracking-[-0.03em] text-roast">
                            0원
                        </p>
                        <p className="text-[15px] text-bean-muted">지금 바로, 계속 무료</p>
                        <ul className="mt-8 space-y-3.5">
                            {FREE_FEATURES.map((feature) => (
                                <li key={feature} className="flex items-center gap-3 text-[16px] text-roast">
                                    <Check aria-hidden="true" className="h-4 w-4 text-espresso" strokeWidth={2.5} />
                                    {feature}
                                </li>
                            ))}
                        </ul>
                        <SmartStoreLink className="mt-10 inline-flex h-12 items-center justify-center rounded-2xl bg-roast text-[15px] font-semibold text-paper transition-colors hover:bg-[#2b1e18] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-roast lg:mt-auto">
                            앱 무료로 받기
                        </SmartStoreLink>
                    </article>

                    <article className="grain-dark flex flex-col rounded-[28px] bg-roast p-7 text-crema md:p-10">
                        <div className="flex items-center gap-3">
                            <h3 className="font-editorial text-[26px] font-bold">Pro</h3>
                            <span className="rounded-full px-3 py-1 text-[12px] font-semibold text-crema ring-1 ring-crema/40">출시 예정</span>
                        </div>
                        <p className="mt-4 font-numeric text-[44px] font-medium tracking-[-0.03em]">
                            {'{{가격}}'}
                            <span className="ml-1 text-[18px] text-bean-soft">/월</span>
                        </p>
                        <p className="text-[15px] text-bean-soft">Free의 모든 기능, 그리고</p>
                        <ul className="mt-8 space-y-3.5">
                            {PRO_FEATURES.map((feature) => (
                                <li key={feature} className="flex items-center gap-3 text-[16px]">
                                    <Check aria-hidden="true" className="h-4 w-4 text-crema" strokeWidth={2.5} />
                                    {feature}
                                </li>
                            ))}
                        </ul>
                        <ProWaitlistForm />
                    </article>
                </div>
            </div>
        </section>
    );
}
