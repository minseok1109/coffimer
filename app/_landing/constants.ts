export const SITE_URL = 'https://www.coffimer.com';

export const APP_STORE_ID = '6747644924';
export const APP_STORE_URL = 'https://apps.apple.com/kr/app/coffimer/id6747644924';
export const PLAY_STORE_URL =
    'https://play.google.com/store/apps/details?id=com.bangbangminseok.coffimerapp';

export const CONTACT_EMAIL = 'minseok32@gmail.com';

export const PAGE_TITLE = 'Coffimer · 핸드드립 레시피와 커피 타이머 앱';
export const PAGE_DESCRIPTION =
    '테츠 카츠야 4:6 등 유명 바리스타의 핸드드립 레시피를 단계별 타이머로 따라 하세요. 원두 봉투 사진 한 장으로 원두 관리까지, 무료 커피 앱 Coffimer.';

export const SECTION_IDS = {
    features: 'features',
    recipes: 'recipes',
    beans: 'beans',
    roasteries: 'roasteries',
    faq: 'faq',
    download: 'download',
} as const;

export const HERO_CTA_ID = 'hero-cta';

export const NAV_ITEMS = [
    { label: '기능', href: `#${SECTION_IDS.features}` },
    { label: '레시피', href: `#${SECTION_IDS.recipes}` },
    { label: '원두 관리', href: `#${SECTION_IDS.beans}` },
    { label: '로스터리', href: `#${SECTION_IDS.roasteries}` },
    { label: 'FAQ', href: `#${SECTION_IDS.faq}` },
] as const;

export const RECIPE_SOURCES = [
    '테츠 카츠야',
    '안스타',
    '정인성',
    'Lance Hedrick',
    '용챔',
    '클라리멘토',
    '오리가미',
] as const;

export interface DemoStep {
    title: string;
    startSec: number;
    waterGrams: number;
    cumulativeGrams: number;
}

export const HERO_DEMO = {
    recipeName: '테츠 카츠야 4:6',
    coffeeGrams: 20,
    waterGrams: 300,
    ratioLabel: '1:15',
    temperatureC: 92,
    totalSec: 210,
    initialSec: 75,
    steps: [
        { title: '1차 푸어', startSec: 0, waterGrams: 60, cumulativeGrams: 60 },
        { title: '2차 푸어', startSec: 45, waterGrams: 60, cumulativeGrams: 120 },
        { title: '3차 푸어', startSec: 90, waterGrams: 60, cumulativeGrams: 180 },
        { title: '4차 푸어', startSec: 135, waterGrams: 60, cumulativeGrams: 240 },
        { title: '5차 푸어', startSec: 180, waterGrams: 60, cumulativeGrams: 300 },
    ] satisfies DemoStep[],
} as const;

export type BrewType = 'HOT' | 'ICE';
export type DripperFilter = 'V60' | '칼리타' | '클레버' | '오리가미';

export interface ShowcaseRecipe {
    id: string;
    name: string;
    dripperLabel: string;
    dripper: DripperFilter;
    brewType: BrewType;
    coffeeGrams: number;
    waterGrams: number;
    ratioLabel: string;
    temperatureC: number;
    totalSec: number;
    hasYoutubeSource: boolean;
}

/** Supabase의 공개 레시피 데이터(2026-12 기준)를 그대로 옮긴 값 */
export const SHOWCASE_RECIPES: ShowcaseRecipe[] = [
    {
        id: '6f610dde-4ca2-4438-b693-3e39b3b96f9f',
        name: '테츠 카츠야 4:6',
        dripperLabel: 'V60',
        dripper: 'V60',
        brewType: 'HOT',
        coffeeGrams: 20,
        waterGrams: 300,
        ratioLabel: '1:15',
        temperatureC: 92,
        totalSec: 210,
        hasYoutubeSource: true,
    },
    {
        id: '0a31a5dc-c476-45c4-8e04-a0aae5373e1c',
        name: '안스타 6888',
        dripperLabel: 'V60',
        dripper: 'V60',
        brewType: 'HOT',
        coffeeGrams: 20,
        waterGrams: 300,
        ratioLabel: '1:15',
        temperatureC: 94,
        totalSec: 150,
        hasYoutubeSource: true,
    },
    {
        id: '53cddeca-ad11-4bb8-a7ce-8345ed64a67e',
        name: '정인성 4666',
        dripperLabel: 'V60',
        dripper: 'V60',
        brewType: 'HOT',
        coffeeGrams: 20,
        waterGrams: 320,
        ratioLabel: '1:16',
        temperatureC: 92,
        totalSec: 160,
        hasYoutubeSource: true,
    },
    {
        id: '60634800-0ebd-43d5-8601-817dba18647e',
        name: '정인성 아이스 드립',
        dripperLabel: 'V60',
        dripper: 'V60',
        brewType: 'ICE',
        coffeeGrams: 15,
        waterGrams: 150,
        ratioLabel: '1:10',
        temperatureC: 95,
        totalSec: 140,
        hasYoutubeSource: true,
    },
    {
        id: 'f1099fee-256f-46b7-b706-093c085a327b',
        name: '오리가미 핫 레시피',
        dripperLabel: '오리가미 에어 S',
        dripper: '오리가미',
        brewType: 'HOT',
        coffeeGrams: 18,
        waterGrams: 270,
        ratioLabel: '1:15',
        temperatureC: 93,
        totalSec: 140,
        hasYoutubeSource: true,
    },
    {
        id: '586d111a-9c2f-4a92-a996-513fe5fbf972',
        name: '오리가미 아이스 브루잉',
        dripperLabel: '오리가미 에어 S',
        dripper: '오리가미',
        brewType: 'ICE',
        coffeeGrams: 20,
        waterGrams: 200,
        ratioLabel: '1:10',
        temperatureC: 92,
        totalSec: 125,
        hasYoutubeSource: true,
    },
    {
        id: 'a296eece-4f9e-4077-914b-273005160be0',
        name: '용챔 약배전',
        dripperLabel: 'V60',
        dripper: 'V60',
        brewType: 'HOT',
        coffeeGrams: 15,
        waterGrams: 240,
        ratioLabel: '1:16',
        temperatureC: 95,
        totalSec: 140,
        hasYoutubeSource: true,
    },
    {
        id: 'c15075d6-c7f5-4858-b7f6-97064923cd4d',
        name: '클라리멘토 핫 브루잉 가이드',
        dripperLabel: 'V60',
        dripper: 'V60',
        brewType: 'HOT',
        coffeeGrams: 16,
        waterGrams: 260,
        ratioLabel: '1:16.3',
        temperatureC: 93,
        totalSec: 180,
        hasYoutubeSource: false,
    },
];

export const DRIPPER_FILTERS: DripperFilter[] = ['V60', '칼리타', '클레버', '오리가미'];

export const POPULAR_RECIPE_LINKS = [
    { label: '테츠 카츠야 4:6 레시피', href: '/recipe/6f610dde-4ca2-4438-b693-3e39b3b96f9f' },
    { label: '안스타 6888 레시피', href: '/recipe/0a31a5dc-c476-45c4-8e04-a0aae5373e1c' },
    { label: '정인성 4666 레시피', href: '/recipe/53cddeca-ad11-4bb8-a7ce-8345ed64a67e' },
    { label: '아이스 핸드드립 레시피', href: '/recipe/60634800-0ebd-43d5-8601-817dba18647e' },
] as const;

/** coffimer-app lib/grinders.ts 의 클릭-마이크론 기준점 */
export interface GrinderProfile {
    id: string;
    label: string;
    clickRange: { min: number; max: number };
    micronRange: { min: number; max: number };
    referencePoints: { clicks: number; microns: number }[];
    defaultClicks: number;
}

export const GRINDERS: GrinderProfile[] = [
    {
        id: 'comandante_c40',
        label: '코만단테 C40',
        clickRange: { min: 0, max: 40 },
        micronRange: { min: 200, max: 1000 },
        referencePoints: [
            { clicks: 8, microns: 250 },
            { clicks: 25, microns: 600 },
            { clicks: 35, microns: 900 },
        ],
        defaultClicks: 25,
    },
    {
        id: 'ek43s',
        label: '말코닉 EK43S',
        clickRange: { min: 1, max: 11 },
        micronRange: { min: 300, max: 1200 },
        referencePoints: [
            { clicks: 2, microns: 400 },
            { clicks: 7, microns: 750 },
            { clicks: 9, microns: 1000 },
        ],
        defaultClicks: 7,
    },
    {
        id: 'fellow_ode2',
        label: '펠로우 오드 2세대',
        clickRange: { min: 1, max: 11 },
        micronRange: { min: 250, max: 900 },
        referencePoints: [
            { clicks: 2, microns: 300 },
            { clicks: 6, microns: 550 },
            { clicks: 9, microns: 800 },
        ],
        defaultClicks: 6,
    },
];

export const FAQ_ITEMS = [
    {
        question: '무료인가요?',
        answer: '네. 레시피 라이브러리, 단계별 타이머, 나만의 레시피, 원두 기록은 모두 무료예요. AI 원두 인식 무제한, 추출 기록 분석, 클라우드 백업은 출시 예정인 Pro에서 제공할 예정이에요.',
    },
    {
        question: '어떤 드리퍼를 지원하나요?',
        answer: 'V60, 칼리타, 클레버, 오리가미처럼 많이 쓰는 드리퍼의 레시피를 드리퍼별로 골라 볼 수 있어요. 나만의 레시피를 만들 때는 드리퍼와 필터, 그라인더를 직접 선택할 수 있어요.',
    },
    {
        question: '테츠 카츠야 4:6 레시피도 있나요?',
        answer: '있어요. 원두 20g, 물 300g, 92°C로 3분 30초 동안 내리는 4:6 레시피를 단계별 타이머로 따라 할 수 있어요. 푸어마다 넣을 물의 양과 누적량을 함께 알려드려요.',
    },
    {
        question: '그라인더 클릭 수를 마이크론으로 바꿔주나요?',
        answer: '네. 코만단테 C40, 말코닉 EK43S, 펠로우 오드 2세대는 클릭 수를 입력하면 마이크론으로, 마이크론을 입력하면 클릭 수로 자동 변환돼요. 레시피를 공유할 때 그라인더가 달라도 분쇄도를 맞추기 쉬워요.',
    },
    {
        question: '원두 봉투 사진 인식은 어떻게 동작하나요?',
        answer: '원두 봉투를 찍으면 AI가 사진을 분석해 로스터리, 원산지, 가공 방식, 로스팅 정도, 컵노트, 로스팅 날짜, 무게와 가격을 채워요. 확신이 낮은 항목에는 확인필요 표시가 붙어서 저장 전에 직접 고칠 수 있어요.',
    },
    {
        question: '아이스 핸드드립 레시피도 있나요?',
        answer: '있어요. 레시피마다 HOT, ICE 태그가 붙어 있어서 아이스 레시피만 골라 볼 수 있어요. 정인성 아이스 드립처럼 얼음 양까지 고려한 레시피를 타이머로 그대로 따라 하면 돼요.',
    },
    {
        question: '안드로이드도 되나요?',
        answer: '네. iPhone은 App Store에서, 안드로이드는 Google Play에서 무료로 받을 수 있어요.',
    },
] as const;
