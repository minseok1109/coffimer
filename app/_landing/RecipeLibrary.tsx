import { SECTION_IDS } from './constants';
import { RecipeCarousel } from './RecipeCarousel';
import { SectionHeading } from './SectionHeading';

export function RecipeLibrary() {
    return (
        <section id={SECTION_IDS.recipes} aria-labelledby="recipes-title" className="scroll-mt-16">
            <div className="mx-auto max-w-[1200px] px-5 pt-24 md:px-10 md:pt-32">
                <SectionHeading
                    id="recipes-title"
                    index="04"
                    eyebrow="레시피 라이브러리"
                    title="검증된 핸드드립 레시피"
                    description="유명 바리스타와 로스터리가 공개한 레시피를 원두량, 물량, 비율, 온도, 시간까지 그대로 옮겼어요. 출처 영상도 함께 확인할 수 있어요."
                />
            </div>
            <RecipeCarousel />
        </section>
    );
}
