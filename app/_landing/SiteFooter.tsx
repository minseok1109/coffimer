import Link from 'next/link';
import { ContactLink } from './ContactLink';
import { NAV_ITEMS, POPULAR_RECIPE_LINKS } from './constants';

const LINK_CLASS = 'text-[15px] text-bean-muted transition-colors hover:text-roast';

export function SiteFooter() {
    return (
        <footer className="border-t border-roast/10 pb-28 md:pb-0">
            <div className="mx-auto grid max-w-[1200px] gap-12 px-5 py-16 md:grid-cols-12 md:px-10">
                <div className="md:col-span-4">
                    <p className="font-editorial text-[24px] font-bold text-roast">Coffimer</p>
                    <p className="mt-3 max-w-[20em] text-[15px] leading-[1.7] text-bean-muted">
                        핸드드립 레시피와 커피 타이머, 원두 관리까지. 감 말고 레시피로 내리는 커피 앱.
                    </p>
                </div>
                <nav aria-label="인기 레시피" className="md:col-span-3">
                    <h2 className="text-[13px] font-semibold text-roast">인기 레시피</h2>
                    <ul className="mt-4 space-y-3">
                        {POPULAR_RECIPE_LINKS.map((link) => (
                            <li key={link.href}>
                                <Link href={link.href} className={LINK_CLASS}>
                                    {link.label}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </nav>
                <nav aria-label="Coffimer 기능" className="md:col-span-2">
                    <h2 className="text-[13px] font-semibold text-roast">둘러보기</h2>
                    <ul className="mt-4 space-y-3">
                        {NAV_ITEMS.map((item) => (
                            <li key={item.href}>
                                <a href={item.href} className={LINK_CLASS}>
                                    {item.label}
                                </a>
                            </li>
                        ))}
                    </ul>
                </nav>
                <nav aria-label="정책과 문의" className="md:col-span-3">
                    <h2 className="text-[13px] font-semibold text-roast">정보</h2>
                    <ul className="mt-4 space-y-3">
                        <li>
                            <Link href="/privacy" className={LINK_CLASS}>
                                개인정보처리방침
                            </Link>
                        </li>
                        <li>
                            <Link href="/terms" className={LINK_CLASS}>
                                이용약관
                            </Link>
                        </li>
                        <li>
                            <ContactLink className={LINK_CLASS} />
                        </li>
                    </ul>
                </nav>
            </div>
            <div className="mx-auto max-w-[1200px] px-5 pb-10 md:px-10">
                <p className="border-t border-roast/10 pt-6 font-numeric text-[12px] text-bean-muted">© 2026 Coffimer</p>
            </div>
        </footer>
    );
}
