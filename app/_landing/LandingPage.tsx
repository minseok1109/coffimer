import { cn } from '@/lib/utils';
import { BeanManager } from './BeanManager';
import { CreateRecipe } from './CreateRecipe';
import { Faq } from './Faq';
import { FinalCta } from './FinalCta';
import { editorialFont, numericFont, uiFont } from './fonts';
import { Hero } from './Hero';
import { JsonLd } from './JsonLd';
import { MobileCtaBar } from './MobileCtaBar';
import { Pricing } from './Pricing';
import { ProblemAnswer } from './ProblemAnswer';
import { RecipeLibrary } from './RecipeLibrary';
import { RoasteryEvents } from './RoasteryEvents';
import { ScaleRule } from './ScaleRule';
import { SiteFooter } from './SiteFooter';
import { SiteHeader } from './SiteHeader';
import { SocialProof } from './SocialProof';
import { TimerFeature } from './TimerFeature';

const GRAM_LABELS = ['0g', '60g', '120g', '180g', '240g', '300g'];
const SECOND_LABELS = ['0:00', '0:45', '1:30', '2:15', '3:00', '3:30'];

export function LandingPage() {
    return (
        <div className={cn('landing-root min-h-screen font-pretendard', uiFont.variable, editorialFont.variable, numericFont.variable)}>
            <JsonLd />
            <SiteHeader />
            <main>
                <Hero />
                <ProblemAnswer />
                <TimerFeature />
                <RecipeLibrary />
                <ScaleRule labels={GRAM_LABELS} />
                <CreateRecipe />
                <BeanManager />
                <RoasteryEvents />
                <SocialProof />
                <Pricing />
                <Faq />
                <ScaleRule labels={SECOND_LABELS} className="pb-16" />
                <FinalCta />
            </main>
            <SiteFooter />
            <MobileCtaBar />
        </div>
    );
}
