import { SectionHeading } from './SectionHeading';

const PAIRS = [
    {
        pain: '레시피 메모가 메모장, 캡처, 유튜브 댓글에 흩어져 있어요.',
        answer: '레시피 라이브러리',
        detail: '바리스타 레시피와 내 레시피를 드리퍼, HOT/ICE로 한곳에서 찾아요.',
    },
    {
        pain: '두 번째 푸어가 몇 초였는지, 몇 그램이었는지 자꾸 놓쳐요.',
        answer: '단계별 타이머',
        detail: '지금 부을 물과 누적량, 다음 단계까지 초 단위로 알려드려요.',
    },
    {
        pain: '원두 로스팅일과 남은 양을 기억하지 못해요.',
        answer: 'AI 원두 관리',
        detail: '봉투 사진 한 장으로 기록하고, 디게싱과 잔여량을 챙겨드려요.',
    },
] as const;

export function ProblemAnswer() {
    return (
        <section aria-labelledby="problem-title" className="bg-crema">
            <div className="mx-auto grid max-w-[1200px] gap-12 px-5 py-24 md:px-10 md:py-32 lg:grid-cols-12">
                <div className="lg:col-span-5">
                    <SectionHeading
                        id="problem-title"
                        index="02"
                        eyebrow="문제와 답"
                        title="어제는 맛있었는데, 오늘은 왜?"
                        description="같은 원두, 같은 드리퍼인데 맛이 다르다면 대개 기억이 문제예요. Coffimer는 기억해야 할 것을 대신 기억해요."
                    />
                </div>
                <ol className="lg:col-span-7">
                    {PAIRS.map((pair, index) => (
                        <li
                            key={pair.answer}
                            className="grid grid-cols-[auto_1fr] gap-x-5 border-t border-roast/15 py-8 last:border-b md:grid-cols-[auto_1fr_1fr] md:gap-x-10"
                        >
                            <span className="font-numeric text-[13px] tracking-[0.1em] text-bean-muted">
                                {String(index + 1).padStart(2, '0')}
                            </span>
                            <p className="text-[16px] leading-[1.7] text-bean-muted">{pair.pain}</p>
                            <div className="col-start-2 mt-4 md:col-start-3 md:mt-0">
                                <p className="font-editorial text-[22px] font-bold text-roast">{pair.answer}</p>
                                <p className="mt-2 text-[16px] leading-[1.7] text-roast/80">{pair.detail}</p>
                            </div>
                        </li>
                    ))}
                </ol>
            </div>
        </section>
    );
}
