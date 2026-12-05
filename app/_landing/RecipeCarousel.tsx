'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Heart, Play } from 'lucide-react';
import { cn } from '@/lib/utils';
import {
    DRIPPER_FILTERS,
    SHOWCASE_RECIPES,
    type BrewType,
    type DripperFilter,
    type ShowcaseRecipe,
} from './constants';
import { formatShortClock } from './RollingDigits';

type DripperChoice = DripperFilter | '전체';
type BrewChoice = BrewType | '전체';

const BREW_CHOICES: BrewChoice[] = ['전체', 'HOT', 'ICE'];

function FilterChip({
    isActive,
    onClick,
    children,
}: {
    isActive: boolean;
    onClick: () => void;
    children: React.ReactNode;
}) {
    return (
        <button
            type="button"
            aria-pressed={isActive}
            onClick={onClick}
            className={cn(
                'h-10 shrink-0 rounded-full px-4 text-[14px] font-medium transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-roast',
                isActive ? 'bg-roast text-paper' : 'bg-white text-bean-muted ring-1 ring-bean-line hover:text-roast',
            )}
        >
            {children}
        </button>
    );
}

function RecipeCard({
    recipe,
    isFavorite,
    onToggleFavorite,
}: {
    recipe: ShowcaseRecipe;
    isFavorite: boolean;
    onToggleFavorite: () => void;
}) {
    const metaItems = [
        { label: '원두', value: `${recipe.coffeeGrams}g` },
        { label: '물', value: `${recipe.waterGrams}g` },
        { label: '비율', value: recipe.ratioLabel },
        { label: '온도', value: `${recipe.temperatureC}°C` },
        { label: '시간', value: formatShortClock(recipe.totalSec) },
    ];
    return (
        <li className="relative flex w-[284px] shrink-0 snap-start flex-col rounded-[24px] bg-white p-6 ring-1 ring-bean-line transition-shadow hover:shadow-[0_18px_40px_-24px_rgba(28,19,16,0.35)] md:w-[300px]">
            <div className="flex items-center justify-between">
                <span className="font-numeric text-[12px] tracking-[0.08em] text-bean-muted">{recipe.dripperLabel}</span>
                <span
                    className={cn(
                        'rounded-full px-2.5 py-1 font-numeric text-[11px] font-medium tracking-[0.08em]',
                        recipe.brewType === 'HOT' ? 'bg-crema text-espresso' : 'bg-roast text-crema',
                    )}
                >
                    {recipe.brewType}
                </span>
            </div>
            <h3 className="mt-4 font-editorial text-[22px] font-bold leading-[1.3] text-roast">
                <Link
                    href={`/recipe/${recipe.id}`}
                    className="after:absolute after:inset-0 after:rounded-[24px] focus-visible:outline-none focus-visible:after:outline focus-visible:after:outline-2 focus-visible:after:outline-roast"
                >
                    {recipe.name}
                </Link>
            </h3>
            <dl className="mt-5 grid grid-cols-3 gap-x-3 gap-y-3 border-t border-bean-line pt-4">
                {metaItems.map((item) => (
                    <div key={item.label}>
                        <dt className="text-[12px] text-bean-muted">{item.label}</dt>
                        <dd className="mt-0.5 font-numeric text-[15px] font-medium text-roast">{item.value}</dd>
                    </div>
                ))}
            </dl>
            <div className="mt-6 flex items-center justify-between">
                {recipe.hasYoutubeSource ? (
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-crema px-2.5 py-1 text-[12px] font-medium text-roast">
                        <Play aria-hidden="true" className="h-3 w-3 fill-current" />
                        YouTube 출처
                    </span>
                ) : (
                    <span className="text-[12px] text-bean-muted">로스터리 공개 레시피</span>
                )}
                <button
                    type="button"
                    onClick={onToggleFavorite}
                    aria-pressed={isFavorite}
                    aria-label={`${recipe.name} 즐겨찾기`}
                    className="relative z-10 flex h-11 w-11 items-center justify-center rounded-full text-espresso transition-colors hover:bg-crema focus-visible:outline focus-visible:outline-2 focus-visible:outline-roast"
                >
                    <Heart aria-hidden="true" className={cn('h-5 w-5', isFavorite && 'fill-current')} />
                </button>
            </div>
        </li>
    );
}

export function RecipeCarousel() {
    const [dripper, setDripper] = useState<DripperChoice>('전체');
    const [brew, setBrew] = useState<BrewChoice>('전체');
    const [favoriteIds, setFavoriteIds] = useState<Set<string>>(() => new Set([SHOWCASE_RECIPES[0].id]));

    const visibleRecipes = SHOWCASE_RECIPES.filter((recipe) => {
        const matchesDripper = dripper === '전체' || recipe.dripper === dripper;
        const matchesBrew = brew === '전체' || recipe.brewType === brew;
        return matchesDripper && matchesBrew;
    });

    const toggleFavorite = (id: string) => {
        setFavoriteIds((previous) => {
            const next = new Set(previous);
            if (next.has(id)) next.delete(id);
            else next.add(id);
            return next;
        });
    };

    return (
        <div className="pb-24 md:pb-32">
            <div className="mx-auto mt-10 max-w-[1200px] px-5 md:px-10">
                <div className="scroll-row -mx-5 flex gap-2 overflow-x-auto px-5 md:mx-0 md:flex-wrap md:px-0" role="group" aria-label="드리퍼와 HOT/ICE로 레시피 거르기">
                    {(['전체', ...DRIPPER_FILTERS] as DripperChoice[]).map((choice) => (
                        <FilterChip key={choice} isActive={dripper === choice} onClick={() => setDripper(choice)}>
                            {choice}
                        </FilterChip>
                    ))}
                    <span aria-hidden="true" className="mx-2 w-px shrink-0 self-stretch bg-bean-line" />
                    {BREW_CHOICES.filter((choice) => choice !== '전체').map((choice) => (
                        <FilterChip
                            key={choice}
                            isActive={brew === choice}
                            onClick={() => setBrew((current) => (current === choice ? '전체' : choice))}
                        >
                            {choice}
                        </FilterChip>
                    ))}
                </div>
            </div>
            <div className="mx-auto max-w-[1200px]">
                {visibleRecipes.length > 0 ? (
                    <ul
                        aria-label="레시피 목록"
                        className="scroll-row mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-px-5 px-5 pb-4 md:scroll-px-10 md:px-10"
                    >
                        {visibleRecipes.map((recipe) => (
                            <RecipeCard
                                key={recipe.id}
                                recipe={recipe}
                                isFavorite={favoriteIds.has(recipe.id)}
                                onToggleFavorite={() => toggleFavorite(recipe.id)}
                            />
                        ))}
                    </ul>
                ) : (
                    <div className="mx-5 mt-8 rounded-[24px] border border-dashed border-roast/20 px-6 py-10 md:mx-10">
                        <p className="text-[19px] font-bold text-roast">{dripper} 레시피는 앱에서 더 많이 만나요</p>
                        <p className="mt-2 text-[15px] leading-[1.7] text-bean-muted">
                            웹에는 대표 레시피만 담았어요. 앱에서 드리퍼를 고르거나 나만의 레시피로 직접 만들어 보세요.
                        </p>
                    </div>
                )}
            </div>
        </div>
    );
}
