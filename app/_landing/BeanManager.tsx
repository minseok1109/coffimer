import Image from 'next/image';
import { AlertCircle, Camera, Check } from 'lucide-react';
import { cn } from '@/lib/utils';
import { SECTION_IDS } from './constants';
import { PhoneFrame } from './PhoneFrame';
import { SectionHeading } from './SectionHeading';

const ROAST_LEVELS = [
    { label: '라이트', color: '#CD853F' },
    { label: '미디엄 라이트', color: '#A0522D' },
    { label: '미디엄', color: '#8B7355' },
    { label: '미디엄 다크', color: '#8B4513' },
    { label: '다크', color: '#6B4423' },
] as const;
const ACTIVE_ROAST_INDEX = 1;

const BAGS = [
    { name: '에티오피아 예가체프 코체레', remaining: 142, total: 200 },
    { name: '콜롬비아 엘 파라이소 게이샤', remaining: 48, total: 200 },
    { name: '케냐 키암부 AA', remaining: 230, total: 250 },
] as const;
const LOW_REMAINING_RATIO = 0.3;

type Confidence = 'ai' | 'check';

function ConfidenceBadge({ level }: { level: Confidence }) {
    const isAi = level === 'ai';
    return (
        <span
            className={cn(
                'inline-flex items-center gap-0.5 rounded-full px-1.5 py-0.5 text-[10px] font-semibold',
                isAi ? 'bg-espresso/10 text-espresso' : 'bg-roast/10 text-roast',
            )}
        >
            {isAi ? <Check className="h-2.5 w-2.5" strokeWidth={3} /> : <AlertCircle className="h-2.5 w-2.5" strokeWidth={2.5} />}
            {isAi ? 'AI 추출' : '확인필요'}
        </span>
    );
}

function FormRow({ label, level, children }: { label: string; level: Confidence; children: React.ReactNode }) {
    return (
        <div className="border-b border-bean-line/80 py-2">
            <div className="flex items-center justify-between">
                <span className="text-[10px] font-medium text-bean-muted">{label}</span>
                <ConfidenceBadge level={level} />
            </div>
            <div className="mt-0.5 text-[12px] font-semibold text-roast">{children}</div>
        </div>
    );
}

function BeanBagArt({ className }: { className?: string }) {
    return (
        <div className={cn('relative rounded-[10px] bg-[#C9A57B] shadow-[inset_0_-12px_24px_rgba(28,19,16,0.25)]', className)}>
            <div className="absolute inset-x-0 top-0 h-[14%] rounded-t-[10px] bg-[#B38E64]" />
            <div className="absolute inset-x-[14%] top-[28%] rounded-[4px] bg-paper px-2 py-2 text-center">
                <p className="font-numeric text-[7px] tracking-[0.18em] text-roast">MONO COFFEE</p>
                <p className="mt-1 font-editorial text-[10px] font-bold leading-tight text-roast">Ethiopia Yirgacheffe</p>
                <p className="mt-1 font-numeric text-[6.5px] tracking-[0.08em] text-bean-muted">WASHED · 200G</p>
                <p className="font-numeric text-[6.5px] tracking-[0.08em] text-bean-muted">ROASTED 2026.11.28</p>
            </div>
        </div>
    );
}

function CaptureScreen() {
    return (
        <div className="relative flex flex-1 flex-col bg-[#120c0a] px-5 pb-6">
            <p className="text-center text-[12px] font-semibold text-crema">원두 봉투 촬영</p>
            <div className="relative mx-auto mt-6 flex aspect-[3/4] w-full items-center justify-center">
                {['left-0 top-0 border-l-2 border-t-2', 'right-0 top-0 border-r-2 border-t-2', 'bottom-0 left-0 border-b-2 border-l-2', 'bottom-0 right-0 border-b-2 border-r-2'].map((corner) => (
                    <span key={corner} className={cn('absolute h-6 w-6 rounded-[4px] border-crema/80', corner)} />
                ))}
                <BeanBagArt className="h-[78%] w-[62%] rotate-[-3deg]" />
            </div>
            <p className="mt-4 text-center text-[11px] text-bean-soft">봉투 앞면이 잘 보이게 찍어주세요</p>
            <span className="mx-auto mt-auto flex h-14 w-14 items-center justify-center rounded-full ring-2 ring-crema/80">
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-crema text-roast">
                    <Camera className="h-5 w-5" />
                </span>
            </span>
        </div>
    );
}

function AnalyzingScreen() {
    const ANALYZING_PROGRESS = 0.62;
    return (
        <div className="flex flex-1 flex-col px-4 pb-6">
            <p className="text-center text-[12px] font-semibold text-roast">원두 추가</p>
            <div className="mt-4 flex gap-2" aria-hidden="true">
                {['bg-[#C9A57B]', 'bg-[#B38E64]'].map((tone) => (
                    <span key={tone} className={cn('relative h-[110px] flex-1 rounded-[10px] shadow-[inset_0_-10px_20px_rgba(28,19,16,0.2)]', tone)}>
                        <span className="absolute inset-x-[18%] top-[32%] h-[38%] rounded-[3px] bg-paper/90" />
                    </span>
                ))}
            </div>
            <div className="mt-5 flex flex-col items-center rounded-[20px] bg-white px-4 py-7 text-center ring-1 ring-bean-line">
                <svg width="52" height="52" viewBox="0 0 52 52" className="-rotate-90">
                    <circle cx="26" cy="26" r="22" fill="none" stroke="currentColor" strokeWidth="4" className="text-roast/10" />
                    <circle
                        cx="26"
                        cy="26"
                        r="22"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="4"
                        strokeLinecap="round"
                        className="text-copper"
                        strokeDasharray={`${2 * Math.PI * 22 * ANALYZING_PROGRESS} ${2 * Math.PI * 22}`}
                    />
                </svg>
                <p className="mt-4 text-[13px] font-semibold text-roast">AI가 원두 정보를 분석 중입니다...</p>
                <p className="mt-1.5 text-[11px] text-bean-muted">총 2장의 사진을 종합 분석합니다.</p>
            </div>
        </div>
    );
}

function FormScreen() {
    return (
        <div className="flex flex-1 flex-col px-4 pb-4">
            <p className="text-center text-[12px] font-semibold text-roast">원두 정보 확인</p>
            <div className="mt-2">
                <FormRow label="로스터리" level="ai">모노 커피 로스터스</FormRow>
                <FormRow label="원산지" level="ai">에티오피아 · 예가체프</FormRow>
                <FormRow label="가공 방식" level="ai">워시드</FormRow>
                <div className="border-b border-bean-line/80 py-2">
                    <div className="flex items-center justify-between">
                        <span className="text-[10px] font-medium text-bean-muted">로스팅 정도</span>
                        <ConfidenceBadge level="ai" />
                    </div>
                    <div className="mt-1.5 flex items-center justify-between px-1">
                        {ROAST_LEVELS.map((level, index) => (
                            <span
                                key={level.label}
                                className={cn('rounded-full', index === ACTIVE_ROAST_INDEX ? 'h-4 w-4 ring-2 ring-white shadow' : 'h-3 w-3 opacity-25')}
                                style={{ backgroundColor: level.color }}
                            />
                        ))}
                    </div>
                    <p className="mt-1 text-[11px] font-semibold text-roast">{ROAST_LEVELS[ACTIVE_ROAST_INDEX].label}</p>
                </div>
                <FormRow label="컵노트" level="check">
                    <span className="flex flex-wrap gap-1">
                        {['자스민', '베르가못', '복숭아'].map((note) => (
                            <span key={note} className="rounded-full bg-crema px-2 py-0.5 text-[10px] font-medium">
                                {note}
                            </span>
                        ))}
                    </span>
                </FormRow>
                <FormRow label="로스팅 날짜" level="ai">
                    <span className="font-numeric font-medium">2026.11.28</span>
                </FormRow>
                <FormRow label="무게 · 가격" level="check">
                    <span className="font-numeric font-medium">200g · 18,000원</span>
                </FormRow>
            </div>
        </div>
    );
}

const FRAMES = [
    { step: '01', title: '봉투를 찍어요', description: '여러 장을 찍으면 한 번에 모아서 분석해요.', screen: <CaptureScreen />, tone: 'light' as const },
    { step: '02', title: 'AI가 읽어요', description: '봉투 속 글자와 라벨을 모아 원두 정보를 찾아요.', screen: <AnalyzingScreen />, tone: 'dark' as const },
    { step: '03', title: '기록이 채워져요', description: '확신이 낮은 항목은 확인필요로 표시해 직접 고칠 수 있어요.', screen: <FormScreen />, tone: 'dark' as const },
];

export function BeanManager() {
    return (
        <section id={SECTION_IDS.beans} aria-labelledby="beans-title" className="scroll-mt-16 overflow-hidden">
            <div className="mx-auto max-w-[1200px] px-5 py-24 md:px-10 md:py-32">
                <SectionHeading
                    id="beans-title"
                    index="06"
                    eyebrow="AI 원두 관리 앱"
                    title="원두 봉투를 찍으면, 기록은 AI가 채워요."
                    description="로스터리, 원산지, 가공 방식, 로스팅 정도, 컵노트, 로스팅 날짜, 무게와 가격까지. 받아 적던 일을 사진 한 장으로 끝내요."
                />

                <ol className="scroll-row -mx-5 mt-14 flex snap-x snap-mandatory scroll-px-5 gap-6 overflow-x-auto px-5 pb-2 md:mx-0 md:grid md:grid-cols-3 md:gap-8 md:overflow-visible md:px-0">
                    {FRAMES.map((frame) => (
                        <li key={frame.step} className="w-[250px] shrink-0 snap-start md:w-auto">
                            <div role="img" aria-label={`${frame.title}: ${frame.description}`}>
                                <PhoneFrame
                                    className="mx-auto w-[236px]"
                                    statusTone={frame.tone === 'light' ? 'light' : 'dark'}
                                    screenClassName={frame.tone === 'light' ? 'bg-[#120c0a]' : undefined}
                                >
                                    {frame.screen}
                                </PhoneFrame>
                            </div>
                            <div className="mt-6 flex gap-3 md:px-4">
                                <span className="font-numeric text-[13px] text-bean-muted">{frame.step}</span>
                                <div>
                                    <h3 className="text-[18px] font-semibold text-roast">{frame.title}</h3>
                                    <p className="mt-1 text-[15px] leading-[1.65] text-bean-muted">{frame.description}</p>
                                </div>
                            </div>
                        </li>
                    ))}
                </ol>

                <div className="mt-16 grid gap-5 lg:grid-cols-12">
                    <div className="rounded-[28px] bg-white p-6 ring-1 ring-bean-line md:p-8 lg:col-span-7">
                        <h3 className="text-[20px] font-semibold text-roast">봉투마다 남은 양</h3>
                        <p className="mt-2 text-[15px] leading-[1.7] text-bean-muted">레시피로 내릴 때마다 사용한 원두가 빠져서, 다음 주문 시점을 놓치지 않아요.</p>
                        <ul className="mt-7 space-y-5">
                            {BAGS.map((bag) => {
                                const ratio = bag.remaining / bag.total;
                                const isLow = ratio < LOW_REMAINING_RATIO;
                                return (
                                    <li key={bag.name}>
                                        <div className="flex items-baseline justify-between gap-4">
                                            <span className="text-[15px] font-medium text-roast">{bag.name}</span>
                                            <span className="shrink-0 font-numeric text-[14px] text-bean-muted">
                                                <b className="font-medium text-roast">{bag.remaining}g</b> / {bag.total}g
                                            </span>
                                        </div>
                                        <div className="mt-2 h-2 overflow-hidden rounded-full bg-roast/10">
                                            <div
                                                className={cn('h-full origin-left rounded-full', isLow ? 'bg-copper' : 'bg-espresso')}
                                                style={{ transform: `scaleX(${ratio})` }}
                                            />
                                        </div>
                                        {isLow ? <p className="mt-1.5 text-[13px] font-medium text-espresso">곧 떨어져요 · 남은 비율 {Math.round(ratio * 100)}%</p> : null}
                                    </li>
                                );
                            })}
                        </ul>
                    </div>

                    <div className="relative overflow-hidden rounded-[28px] bg-gradient-to-b from-[#2b1d17] to-roast px-6 pb-8 pt-10 text-crema lg:col-span-5">
                        <div role="img" aria-label="잠금 화면 알림: 디게싱 완료. 디게싱 기간이 끝났습니다. 맛있게 원두를 즐기세요!">
                            <p className="text-center text-[14px] font-medium text-crema/80">12월 5일 토요일</p>
                            <p className="mt-1 text-center font-pretendard text-[72px] font-semibold leading-none tracking-[-0.02em]">9:41</p>
                            <div className="mx-auto mt-10 max-w-[340px] rounded-[22px] bg-white/[0.14] p-4 backdrop-blur-md">
                                <div className="flex items-center gap-2.5">
                                    <Image src="/images/landing/logo-64.webp" width={28} height={28} alt="" unoptimized className="rounded-[7px] bg-paper p-0.5" />
                                    <span className="text-[13px] font-semibold">Coffimer</span>
                                    <span className="ml-auto text-[12px] text-crema/70">지금</span>
                                </div>
                                <p className="mt-2.5 text-[15px] font-semibold">디게싱 완료</p>
                                <p className="mt-0.5 text-[14px] leading-[1.55] text-crema/85">디게싱 기간이 끝났습니다. 맛있게 원두를 즐기세요!</p>
                            </div>
                        </div>
                        <p className="mt-8 text-center text-[14px] leading-[1.6] text-bean-soft">로스팅일에 맞춘 디게싱 알림으로 가장 맛있을 때 마셔요.</p>
                    </div>
                </div>
            </div>
        </section>
    );
}
