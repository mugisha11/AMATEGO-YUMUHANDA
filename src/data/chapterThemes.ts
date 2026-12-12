export interface ChapterTheme {
  image: string;
  cardBg: string;
  cardBorder: string;
  barFill: string;
  barTrack: string;
  buttonBg: string;
  buttonBorder: string;
  buttonText: string;
  accentText: string;
  softBadgeBg: string;
  softBadgeText: string;
}

export const DAILY_TROPHY_IMAGE = '/src/assets/images/daily_streak_trophy_1797111082264.jpg';

export const CHAPTER_THEMES: Record<number, ChapterTheme> = {
  1: {
    // Google Blue
    image: '/src/assets/images/chapter_rules_car_1797111080095.jpg',
    cardBg: 'bg-white',
    cardBorder: 'border-[#4285F4]/35 border-b-[#1967D2]',
    barFill: 'bg-[#4285F4]',
    barTrack: 'bg-[#E8F0FE]',
    buttonBg: 'bg-[#4285F4] hover:bg-[#3367D6]',
    buttonBorder: 'border-b-4 border-[#1967D2]',
    buttonText: 'text-white',
    accentText: 'text-[#1967D2]',
    softBadgeBg: 'bg-[#E8F0FE]',
    softBadgeText: 'text-[#1967D2]',
  },
  2: {
    // Google Yellow / Amber (high contrast dark ink for WCAG AA)
    image: '/src/assets/images/chapter_signs_world_1797111080319.jpg',
    cardBg: 'bg-white',
    cardBorder: 'border-[#FBBC04]/60 border-b-[#E37400]',
    barFill: 'bg-[#F9AB00]',
    barTrack: 'bg-[#FEF7E0]',
    buttonBg: 'bg-[#FBBC04] hover:bg-[#F9AB00]',
    buttonBorder: 'border-b-4 border-[#E37400]',
    buttonText: 'text-slate-950',
    accentText: 'text-[#B06000]',
    softBadgeBg: 'bg-[#FEF7E0]',
    softBadgeText: 'text-[#B06000]',
  },
  3: {
    // Google Red
    image: '/src/assets/images/chapter_visual_signs_1797111080873.jpg',
    cardBg: 'bg-white',
    cardBorder: 'border-[#EA4335]/35 border-b-[#B31412]',
    barFill: 'bg-[#EA4335]',
    barTrack: 'bg-[#FCE8E6]',
    buttonBg: 'bg-[#EA4335] hover:bg-[#D93025]',
    buttonBorder: 'border-b-4 border-[#B31412]',
    buttonText: 'text-white',
    accentText: 'text-[#C5221F]',
    softBadgeBg: 'bg-[#FCE8E6]',
    softBadgeText: 'text-[#C5221F]',
  },
  4: {
    // Google Green
    image: '/src/assets/images/chapter_real_scenarios_1797111081743.jpg',
    cardBg: 'bg-white',
    cardBorder: 'border-[#34A853]/35 border-b-[#137333]',
    barFill: 'bg-[#34A853]',
    barTrack: 'bg-[#E6F4EA]',
    buttonBg: 'bg-[#34A853] hover:bg-[#1E8E3E]',
    buttonBorder: 'border-b-4 border-[#137333]',
    buttonText: 'text-white',
    accentText: 'text-[#137333]',
    softBadgeBg: 'bg-[#E6F4EA]',
    softBadgeText: 'text-[#137333]',
  },
};
