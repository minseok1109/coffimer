import Link from 'next/link';
import { NAV_ITEMS } from './constants';
import { SmartStoreLink } from './SmartStoreLink';

export function SiteHeader() {
    return (
        <header className="sticky top-0 z-40 border-b border-roast/[0.07] bg-paper/85 backdrop-blur-md supports-[backdrop-filter]:bg-paper/75">
            <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between gap-6 px-5 md:px-10">
                <Link href="/" className="font-editorial text-[22px] font-bold tracking-[-0.02em] text-roast" aria-label="Coffimer 홈">
                    Coffimer
                </Link>
                <nav aria-label="주요 메뉴" className="hidden md:block">
                    <ul className="flex items-center gap-8 text-[15px] font-medium text-bean-muted">
                        {NAV_ITEMS.map((item) => (
                            <li key={item.href}>
                                <a href={item.href} className="transition-colors hover:text-roast">
                                    {item.label}
                                </a>
                            </li>
                        ))}
                    </ul>
                </nav>
                <SmartStoreLink className="inline-flex h-10 items-center rounded-full bg-roast px-5 text-[14px] font-semibold text-paper transition-colors hover:bg-[#2b1e18] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-roast">
                    앱 무료로 받기
                </SmartStoreLink>
            </div>
        </header>
    );
}
