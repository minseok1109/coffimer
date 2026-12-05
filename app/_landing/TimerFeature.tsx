import Image from 'next/image';
import { Bell, ChevronLeft, ChevronRight, Pause, Vibrate } from 'lucide-react';
import { LANDING_PHOTOS } from './assets';
import { HERO_DEMO, SECTION_IDS } from './constants';
import { formatShortClock } from './RollingDigits';
import { SectionHeading } from './SectionHeading';

const ACTIVE_STEP_INDEX = 1;
const ACTIVE_STEP_PROGRESS = 0.67;

function BentoCell({ className, children }: { className?: string; children: React.ReactNode }) {
    return (
        <div className={`rounded-[28px] bg-white/[0.04] p-6 ring-1 ring-white/[0.08] md:p-8 ${className ?? ''}`}>
            {children}
        </div>
    );
}

function CellTitle({ children }: { children: React.ReactNode }) {
    return <h3 className="text-[18px] font-semibold text-crema md:text-[20px]">{children}</h3>;
}

function CellText({ children }: { children: React.ReactNode }) {
    return <p className="mt-2 text-[15px] leading-[1.7] text-bean-soft">{children}</p>;
}

export function TimerFeature() {
    const activeStep = HERO_DEMO.steps[ACTIVE_STEP_INDEX];
    const nextStep = HERO_DEMO.steps[ACTIVE_STEP_INDEX + 1];
    const overallProgress = (activeStep.cumulativeGrams - activeStep.waterGrams * (1 - ACTIVE_STEP_PROGRESS)) / HERO_DEMO.waterGrams;

    return (
        <section id={SECTION_IDS.features} aria-labelledby="timer-title" className="grain-dark scroll-mt-16 bg-roast text-crema">
            <div className="mx-auto max-w-[1200px] px-5 py-24 md:px-10 md:py-32">
                <SectionHeading
                    id="timer-title"
                    tone="dark"
                    index="03"
                    eyebrow="단계별 브루잉 타이머"
                    title="초 단위로 알려주는 커피 타이머 앱"
                    description="지금 몇 그램을 부어야 하는지, 다음 푸어까지 몇 초 남았는지. 저울과 타이머를 번갈아 보던 시선을 한 화면으로 모았어요."
                />

                <div className="mt-14 grid gap-4 md:grid-cols-6 md:gap-5">
                    <BentoCell className="md:col-span-4">
                        <CellTitle>현재 단계와 다음 단계를 한눈에</CellTitle>
                        <CellText>지금 할 일과 곧 할 일을 함께 보여줘서 손이 먼저 준비돼요.</CellText>
                        <div className="mt-8 grid gap-3 sm:grid-cols-[1.4fr_1fr]">
                            <div className="rounded-[22px] bg-crema p-5 text-roast">
                                <p className="text-[12px] font-semibold text-espresso">현재 단계</p>
                                <p className="mt-2 font-editorial text-[26px] font-bold">{activeStep.title}</p>
                                <p className="mt-1 font-numeric text-[14px] text-bean-muted">
                                    {formatShortClock(activeStep.startSec)} – {formatShortClock(nextStep.startSec)}
                                </p>
                                <div className="mt-5 h-2 overflow-hidden rounded-full bg-roast/10">
                                    <div className="h-full origin-left rounded-full bg-copper" style={{ transform: `scaleX(${ACTIVE_STEP_PROGRESS})` }} />
                                </div>
                                <div className="mt-4 flex items-end justify-between font-numeric">
                                    <span className="text-[34px] font-medium leading-none tracking-[-0.03em]">{activeStep.waterGrams}g</span>
                                    <span className="text-[14px] text-bean-muted">누적 {activeStep.cumulativeGrams}g</span>
                                </div>
                            </div>
                            <div className="flex flex-col justify-between rounded-[22px] p-5 ring-1 ring-white/15">
                                <div>
                                    <p className="text-[12px] font-semibold text-bean-soft">다음 단계</p>
                                    <p className="mt-2 font-editorial text-[22px] font-bold text-crema">{nextStep.title}</p>
                                </div>
                                <div className="mt-6 flex items-end justify-between font-numeric text-crema">
                                    <span className="text-[26px] font-medium leading-none">{formatShortClock(nextStep.startSec)}</span>
                                    <span className="text-[14px] text-bean-soft">+{nextStep.waterGrams}g</span>
                                </div>
                            </div>
                        </div>
                    </BentoCell>

                    <BentoCell className="md:col-span-2">
                        <CellTitle>푸어별 물량과 누적량</CellTitle>
                        <CellText>그램 단위로 보여줘서 저울과 바로 맞춰볼 수 있어요.</CellText>
                        <table className="mt-6 w-full font-numeric text-[14px]">
                            <caption className="sr-only">테츠 카츠야 4:6 푸어별 물량</caption>
                            <thead>
                                <tr className="text-left text-[11px] tracking-[0.08em] text-bean-soft">
                                    <th scope="col" className="pb-2 font-normal">단계</th>
                                    <th scope="col" className="pb-2 text-right font-normal">이번</th>
                                    <th scope="col" className="pb-2 text-right font-normal">누적</th>
                                </tr>
                            </thead>
                            <tbody>
                                {HERO_DEMO.steps.map((step, index) => {
                                    const isActive = index === ACTIVE_STEP_INDEX;
                                    return (
                                        <tr key={step.title} className={isActive ? 'bg-copper/15 text-crema' : 'text-bean-soft'}>
                                            <th scope="row" className="rounded-l-lg py-2 pl-2 text-left font-pretendard font-medium">
                                                {step.title}
                                            </th>
                                            <td className="py-2 text-right">{step.waterGrams}g</td>
                                            <td className="rounded-r-lg py-2 pr-2 text-right">{step.cumulativeGrams}g</td>
                                        </tr>
                                    );
                                })}
                            </tbody>
                        </table>
                    </BentoCell>

                    <BentoCell className="md:col-span-3">
                        <CellTitle>전체 진행률</CellTitle>
                        <CellText>지금 전체 추출의 어디쯤인지, 남은 물은 얼마인지 알려줘요.</CellText>
                        <div className="mt-8 flex gap-1.5" aria-hidden="true">
                            {HERO_DEMO.steps.map((step, index) => {
                                const fill = (() => {
                                    if (index < ACTIVE_STEP_INDEX) return 1;
                                    if (index === ACTIVE_STEP_INDEX) return ACTIVE_STEP_PROGRESS;
                                    return 0;
                                })();
                                return (
                                    <span key={step.title} className="relative h-3 flex-1 overflow-hidden rounded-[3px] bg-white/10">
                                        <span className="absolute inset-0 origin-left bg-copper" style={{ transform: `scaleX(${fill})` }} />
                                    </span>
                                );
                            })}
                        </div>
                        <div className="mt-3 flex justify-between font-numeric text-[13px] text-bean-soft">
                            <span>0g</span>
                            <span className="text-crema">{Math.round(overallProgress * HERO_DEMO.waterGrams)}g</span>
                            <span>{HERO_DEMO.waterGrams}g</span>
                        </div>
                    </BentoCell>

                    <BentoCell className="md:col-span-3">
                        <CellTitle>단계마다 소리와 진동 알림</CellTitle>
                        <CellText>화면을 보지 않아도 돼요. 다음 푸어 시간이 되면 알림음과 진동으로 알려드려요.</CellText>
                        <div className="mt-7 flex items-center gap-3 rounded-[18px] bg-white/[0.06] px-4 py-3.5">
                            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-crema text-roast">
                                <Bell aria-hidden="true" className="h-5 w-5" />
                            </span>
                            <div className="flex-1">
                                <p className="text-[14px] font-semibold text-crema">{nextStep.title} 시간이에요</p>
                                <p className="font-numeric text-[13px] text-bean-soft">
                                    {formatShortClock(nextStep.startSec)} · {nextStep.waterGrams}g 붓기
                                </p>
                            </div>
                            <Vibrate aria-hidden="true" className="h-5 w-5 text-bean-soft" />
                        </div>
                    </BentoCell>

                    <BentoCell className="flex flex-col md:col-span-2">
                        <CellTitle>일시정지, 이전, 다음</CellTitle>
                        <CellText>물이 늦게 빠지면 멈추고, 단계를 앞뒤로 옮겨 다시 맞춰요.</CellText>
                        <div className="mt-7 flex flex-1 items-center justify-center gap-4" aria-hidden="true">
                            <span className="flex h-12 w-12 items-center justify-center rounded-full ring-1 ring-white/20">
                                <ChevronLeft className="h-5 w-5 text-crema" />
                            </span>
                            <span className="flex h-16 w-16 items-center justify-center rounded-full bg-crema text-roast">
                                <Pause className="h-6 w-6" />
                            </span>
                            <span className="flex h-12 w-12 items-center justify-center rounded-full ring-1 ring-white/20">
                                <ChevronRight className="h-5 w-5 text-crema" />
                            </span>
                        </div>
                    </BentoCell>

                    <figure className="relative overflow-hidden rounded-[28px] md:col-span-4">
                        <Image
                            src={LANDING_PHOTOS.bloom.src}
                            width={LANDING_PHOTOS.bloom.width}
                            height={LANDING_PHOTOS.bloom.height}
                            alt={LANDING_PHOTOS.bloom.alt}
                            unoptimized
                            sizes="(min-width: 768px) 760px, 100vw"
                            className="h-full max-h-[420px] w-full object-cover"
                        />
                        <figcaption className="absolute bottom-4 left-5 font-numeric text-[11px] tracking-[0.12em] text-crema/90">
                            FIG. 02 — 블루밍 0:00 – 0:45
                        </figcaption>
                    </figure>
                </div>
            </div>
        </section>
    );
}
