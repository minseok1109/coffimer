import { SectionHeading } from './SectionHeading';

const STAT_PLACEHOLDERS = [
    { value: '{{레시피 수}}', label: '앱에 담긴 핸드드립 레시피' },
    { value: '{{사용자 수}}', label: 'Coffimer로 커피를 내린 사람' },
] as const;
const TESTIMONIAL_SLOTS = 3;

export function SocialProof() {
    return (
        <section aria-labelledby="proof-title">
            <div className="mx-auto max-w-[1200px] px-5 py-24 md:px-10 md:py-32">
                <SectionHeading id="proof-title" index="08" eyebrow="사용자 이야기" title="숫자와 후기로 보는 Coffimer" />
                <dl className="mt-12 grid gap-px overflow-hidden rounded-[28px] bg-bean-line ring-1 ring-bean-line md:grid-cols-2">
                    {STAT_PLACEHOLDERS.map((stat) => (
                        <div key={stat.label} className="bg-paper px-6 py-10 md:px-10">
                            <dt className="text-[15px] text-bean-muted">{stat.label}</dt>
                            <dd className="mt-3 font-numeric text-[36px] font-medium tracking-[-0.03em] text-roast md:text-[52px]">{stat.value}</dd>
                        </div>
                    ))}
                </dl>
                <ul className="mt-5 grid gap-5 md:grid-cols-3">
                    {Array.from({ length: TESTIMONIAL_SLOTS }, (_, index) => (
                        <li key={index} className="rounded-[24px] border border-dashed border-roast/25 p-6 md:p-8">
                            <blockquote className="font-editorial text-[19px] font-bold leading-[1.6] text-roast">[후기 placeholder]</blockquote>
                            <p className="mt-6 text-[14px] text-bean-muted">[이름 · 사용 드리퍼 placeholder]</p>
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    );
}
