import { MapPin } from 'lucide-react';
import { cn } from '@/lib/utils';
import { SECTION_IDS } from './constants';
import { SectionHeading } from './SectionHeading';

const MAP_APPS = ['네이버지도', '카카오맵', '구글맵'] as const;
const ROASTERIES = [
    { name: '클라리멘토', area: '서울 마포구' },
    { name: '언더빈', area: '경기 부천시' },
] as const;

const CALENDAR_YEAR = 2026;
const CALENDAR_MONTH_INDEX = 11;
const EVENT_DAYS = [5, 12, 13, 19, 24];
const SELECTED_DAY = 12;
const WEEKDAYS = ['일', '월', '화', '수', '목', '금', '토'] as const;

function buildCalendarCells() {
    const firstWeekday = new Date(CALENDAR_YEAR, CALENDAR_MONTH_INDEX, 1).getDay();
    const daysInMonth = new Date(CALENDAR_YEAR, CALENDAR_MONTH_INDEX + 1, 0).getDate();
    const leading = Array.from({ length: firstWeekday }, () => null);
    const days = Array.from({ length: daysInMonth }, (_, index) => index + 1);
    return [...leading, ...days];
}

export function RoasteryEvents() {
    const cells = buildCalendarCells();
    return (
        <section id={SECTION_IDS.roasteries} aria-labelledby="roastery-title" className="scroll-mt-16 bg-crema">
            <div className="mx-auto max-w-[1200px] px-5 py-24 md:px-10 md:py-32">
                <SectionHeading
                    id="roastery-title"
                    index="07"
                    eyebrow="로스터리 & 커피 이벤트"
                    title="로스터리 추천부터 커피 이벤트까지, 한곳에서"
                    description="오늘 들러볼 로스터리를 고르고, 지도 앱으로 바로 길을 찾아요. 커핑과 클래스 일정은 달력에서 한눈에 봐요."
                />

                <div className="mt-14 grid gap-5 lg:grid-cols-2">
                    <div className="rounded-[28px] bg-white p-6 ring-1 ring-bean-line md:p-8">
                        <p className="text-[13px] font-semibold text-espresso">오늘의 추천 로스터리</p>
                        <h3 className="mt-3 font-editorial text-[30px] font-bold text-roast">클라리멘토</h3>
                        <p className="mt-2 text-[15px] leading-[1.7] text-bean-muted">밝고 선명한 스페셜티커피를 지향하는 브랜드입니다.</p>
                        <div className="mt-6 grid grid-cols-3 gap-2">
                            {MAP_APPS.map((app) => (
                                <span key={app} className="flex h-11 items-center justify-center gap-1.5 rounded-2xl bg-crema text-[13px] font-semibold text-roast">
                                    <MapPin aria-hidden="true" className="h-3.5 w-3.5 text-espresso" />
                                    {app}
                                </span>
                            ))}
                        </div>
                        <ul className="mt-8 divide-y divide-bean-line border-t border-bean-line">
                            {ROASTERIES.map((roastery) => (
                                <li key={roastery.name} className="flex items-center justify-between py-4">
                                    <span className="text-[16px] font-semibold text-roast">{roastery.name}</span>
                                    <span className="text-[14px] text-bean-muted">{roastery.area}</span>
                                </li>
                            ))}
                        </ul>
                        <p className="mt-2 text-[13px] text-bean-muted">지도 버튼 한 번이면 쓰던 지도 앱이 열려요.</p>
                    </div>

                    <div className="rounded-[28px] bg-white p-6 ring-1 ring-bean-line md:p-8">
                        <div className="flex items-baseline justify-between">
                            <h3 className="text-[20px] font-semibold text-roast">커피 이벤트 캘린더</h3>
                            <p className="font-numeric text-[14px] text-bean-muted">{CALENDAR_YEAR}.{CALENDAR_MONTH_INDEX + 1}</p>
                        </div>
                        <div role="img" aria-label="커피 이벤트가 있는 날에 점이 표시된 월간 달력">
                            <div className="mt-6 grid grid-cols-7 text-center text-[12px] text-bean-muted">
                                {WEEKDAYS.map((weekday) => (
                                    <span key={weekday} className="pb-2">{weekday}</span>
                                ))}
                            </div>
                            <div className="grid grid-cols-7 gap-y-1 text-center font-numeric text-[14px]">
                                {cells.map((day, index) => {
                                    if (day === null) return <span key={`blank-${index}`} />;
                                    const isSelected = day === SELECTED_DAY;
                                    const hasEvent = EVENT_DAYS.includes(day);
                                    return (
                                        <span key={day} className="flex flex-col items-center py-1">
                                            <span className={cn('flex h-8 w-8 items-center justify-center rounded-full', isSelected ? 'bg-roast text-paper' : 'text-roast')}>
                                                {day}
                                            </span>
                                            <span className={cn('mt-0.5 h-1 w-1 rounded-full', hasEvent ? 'bg-espresso' : 'bg-transparent')} />
                                        </span>
                                    );
                                })}
                            </div>
                        </div>
                        <div className="mt-5 rounded-[20px] bg-crema/70 p-4">
                            <p className="text-[12px] font-semibold text-espresso">커핑 · 12월 12일</p>
                            <p className="mt-1 text-[16px] font-semibold text-roast">스페셜티 입문 커핑 세션</p>
                            <p className="mt-1 font-numeric text-[13px] text-bean-muted">14:00 – 16:00</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
