import { Eye, Link2, Lock } from 'lucide-react';
import { GrindConverter } from './GrindConverter';
import { SectionHeading } from './SectionHeading';

const WIZARD_STEPS = ['기본 정보', '커피 정보', '추출 가이드', '검토'] as const;
const EQUIPMENT = [
    { label: '드리퍼', value: 'V60 · 칼리타 · 오리가미 · 솔로 드리퍼' },
    { label: '필터', value: 'V60 종이 필터 · 카펙 아바카 · 오리가미 콘 필터' },
    { label: '그라인더', value: '코만단테 C40 · 말코닉 EK43S · 펠로우 오드 2세대' },
] as const;

export function CreateRecipe() {
    return (
        <section aria-labelledby="create-title" className="bg-crema">
            <div className="mx-auto grid max-w-[1200px] gap-14 px-5 py-24 md:px-10 md:py-32 lg:grid-cols-12">
                <div className="lg:col-span-6">
                    <SectionHeading
                        id="create-title"
                        index="05"
                        eyebrow="나만의 레시피 만들기"
                        title="그라인더 분쇄도까지 담아 두는 나만의 레시피"
                        description="네 단계면 충분해요. 장비를 고르고, 분쇄도와 푸어를 적고, 참고한 영상을 붙이면 끝. 나만 볼지, 모두에게 공개할지도 고를 수 있어요."
                    />
                    <ol className="mt-10 grid grid-cols-4 gap-2" aria-label="레시피 만들기 4단계">
                        {WIZARD_STEPS.map((step, index) => {
                            const isCurrent = index === 1;
                            return (
                                <li key={step} aria-current={isCurrent ? 'step' : undefined}>
                                    <span
                                        className={`block h-1 rounded-full ${index <= 1 ? 'bg-roast' : 'bg-roast/15'}`}
                                    />
                                    <span className="mt-3 block font-numeric text-[12px] text-bean-muted">0{index + 1}</span>
                                    <span className={`mt-0.5 block text-[14px] font-semibold ${isCurrent ? 'text-roast' : 'text-bean-muted'}`}>
                                        {step}
                                    </span>
                                </li>
                            );
                        })}
                    </ol>
                    <dl className="mt-10 divide-y divide-roast/10 border-y border-roast/10">
                        {EQUIPMENT.map((item) => (
                            <div key={item.label} className="grid grid-cols-[5.5rem_1fr] gap-4 py-4">
                                <dt className="text-[15px] font-semibold text-roast">{item.label}</dt>
                                <dd className="text-[15px] leading-[1.6] text-bean-muted">{item.value}</dd>
                            </div>
                        ))}
                    </dl>
                </div>

                <div className="flex flex-col gap-4 lg:col-span-6">
                    <GrindConverter />
                    <div className="grid gap-4 sm:grid-cols-2">
                        <div className="rounded-[24px] bg-white p-5 ring-1 ring-bean-line">
                            <p className="flex items-center gap-2 text-[14px] font-semibold text-roast">
                                <Link2 aria-hidden="true" className="h-4 w-4 text-espresso" />
                                참고 영상 첨부
                            </p>
                            <p className="mt-3 truncate rounded-xl bg-crema/70 px-3 py-2.5 font-numeric text-[13px] text-bean-muted">
                                youtube.com/watch?v=…
                            </p>
                            <p className="mt-2 text-[13px] leading-[1.6] text-bean-muted">레시피 화면에서 바로 재생돼요.</p>
                        </div>
                        <div className="rounded-[24px] bg-white p-5 ring-1 ring-bean-line">
                            <p className="text-[14px] font-semibold text-roast">공개 범위</p>
                            <div className="mt-3 grid grid-cols-2 gap-2 text-[13px] font-semibold">
                                <span className="flex items-center justify-center gap-1.5 rounded-xl bg-roast py-2.5 text-paper">
                                    <Lock aria-hidden="true" className="h-3.5 w-3.5" />
                                    나만 보기
                                </span>
                                <span className="flex items-center justify-center gap-1.5 rounded-xl py-2.5 text-bean-muted ring-1 ring-bean-line">
                                    <Eye aria-hidden="true" className="h-3.5 w-3.5" />
                                    공개
                                </span>
                            </div>
                            <p className="mt-2 text-[13px] leading-[1.6] text-bean-muted">언제든 바꿀 수 있어요.</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
