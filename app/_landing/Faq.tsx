import { Plus } from 'lucide-react';
import { FAQ_ITEMS, SECTION_IDS } from './constants';
import { SectionHeading } from './SectionHeading';

export function Faq() {
    return (
        <section id={SECTION_IDS.faq} aria-labelledby="faq-title" className="scroll-mt-16">
            <div className="mx-auto grid max-w-[1200px] gap-12 px-5 py-24 md:px-10 md:py-32 lg:grid-cols-12">
                <div className="lg:col-span-4">
                    <SectionHeading id="faq-title" index="10" eyebrow="FAQ" title="자주 묻는 질문" />
                </div>
                <div className="border-t border-roast/15 lg:col-span-8">
                    {FAQ_ITEMS.map((item) => (
                        <details key={item.question} className="faq-item group border-b border-roast/15">
                            <summary className="flex min-h-[64px] cursor-pointer list-none items-center justify-between gap-6 py-5 text-[17px] font-semibold text-roast focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-roast md:text-[19px]">
                                <h3>{item.question}</h3>
                                <Plus aria-hidden="true" className="faq-icon h-5 w-5 shrink-0 text-espresso transition-transform duration-200" />
                            </summary>
                            <p className="max-w-[38em] pb-6 text-[16px] leading-[1.8] text-bean-muted">{item.answer}</p>
                        </details>
                    ))}
                </div>
            </div>
        </section>
    );
}
