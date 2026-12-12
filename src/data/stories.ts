import type { CategoryId } from './categories';

export type StoryIconKey =
  | 'shirt'
  | 'sparkles'
  | 'scissors'
  | 'bag'
  | 'sun'
  | 'feather'
  | 'gem'
  | 'layers';

export interface StorySlide {
  id: string;
  headline: string;
  caption: string;
  accentLabel: string;
  targetProductId: string;
  targetCategory?: CategoryId;
  gradientClass: string;
}

export interface StoryItem {
  id: string;
  title: string;
  icon: StoryIconKey;
  badge?: string;
  slides: StorySlide[];
}

export const STORIES: StoryItem[] = [
  {
    id: 'story-trench',
    title: 'ترنچ‌کت اتلیه',
    icon: 'sparkles',
    badge: 'جدید',
    slides: [
      {
        id: 'st-1-1',
        headline: 'ترنچ‌کت کلاسیک Sand Atelier',
        caption: 'برش دو ردیفه با کمربند قابل تنظیم و پارچه گاباردین لطیف در کالکشن جدید سیمرا.',
        accentLabel: 'کالکشن ویژه',
        targetProductId: 'simera-trench-sand',
        gradientClass: 'from-[#1F1B18] via-[#3A2E25] to-[#5E4735]',
      },
      {
        id: 'st-1-2',
        headline: 'انتخاب رنگ و سایز متناسب با استایل شما',
        caption: 'در صفحه محصول می‌توانید موجودی سایزهای S، M و L و رنگ‌های شنی و اسپرسو را بررسی کنید.',
        accentLabel: 'انتخاب تنوع',
        targetProductId: 'simera-trench-sand',
        gradientClass: 'from-[#2A231E] via-[#46372C] to-[#1F1B18]',
      },
    ],
  },
  {
    id: 'story-blazer',
    title: 'بلیزر اسپرسو',
    icon: 'scissors',
    badge: 'ویژه',
    slides: [
      {
        id: 'st-2-1',
        headline: 'دوخت ساختارمند با فرم مدرن',
        caption: 'بلیزر Espresso Tailored برای ست‌شدن با شلوارهای واید و شومیز سفید روزمره.',
        accentLabel: 'استایل رسمی',
        targetProductId: 'simera-blazer-espresso',
        gradientClass: 'from-[#1B1715] via-[#332622] to-[#1F1B18]',
      },
    ],
  },
  {
    id: 'story-linen',
    title: 'پیراهن لینن',
    icon: 'sun',
    slides: [
      {
        id: 'st-3-1',
        headline: 'پیراهن میدی Ivory Drape',
        caption: 'پارچه لینن خنک با چین‌خوردگی ظریف در ناحیه کمر و برش آزاد و راحت.',
        accentLabel: 'الیاف طبیعی',
        targetProductId: 'simera-dress-ivory',
        gradientClass: 'from-[#2E2720] via-[#4A3D31] to-[#1F1B18]',
      },
    ],
  },
  {
    id: 'story-tote',
    title: 'کیف چرمی',
    icon: 'bag',
    badge: 'جدید',
    slides: [
      {
        id: 'st-4-1',
        headline: 'کیف روزمره Sculpted Tote',
        caption: 'فرم ایستاده و جادار در رنگ طوسی-بژ همراه با قفل برس‌خورده برنجی.',
        accentLabel: 'اکسسوری منتخب',
        targetProductId: 'simera-tote-taupe',
        gradientClass: 'from-[#1F1B18] via-[#45372C] to-[#7C5D43]',
      },
    ],
  },
  {
    id: 'story-knit',
    title: 'بافت کشمیر',
    icon: 'feather',
    slides: [
      {
        id: 'st-5-1',
        headline: 'لطافت پاییزی با بافت Oat Knit',
        caption: 'یقه اسکی سبک و گرم برای لایه‌سازی تمیز زیر کت و بارانی.',
        accentLabel: 'بافت فصلی',
        targetProductId: 'simera-knit-oat',
        gradientClass: 'from-[#29231E] via-[#473B30] to-[#1F1B18]',
      },
    ],
  },
  {
    id: 'story-trousers',
    title: 'شلوار واید',
    icon: 'layers',
    slides: [
      {
        id: 'st-6-1',
        headline: 'شلوار پیلی‌دار کمر بلند',
        caption: 'ریزش خطی و فرم راحت با پارچه لینن-تنسل در رنگ سنگی گرم.',
        accentLabel: 'کمد کپسولی',
        targetProductId: 'simera-trousers-stone',
        gradientClass: 'from-[#1F1B18] via-[#3A322B] to-[#594B3E]',
      },
    ],
  },
  {
    id: 'story-poplin',
    title: 'شومیز پاپلین',
    icon: 'shirt',
    slides: [
      {
        id: 'st-7-1',
        headline: 'شومیز کلاسیک سفید عاجی',
        caption: 'دوخته شده از پاپلین ۱۰۰٪ پنبه برای استایل‌های مینیمال چهارفصل.',
        accentLabel: 'پایه استایل',
        targetProductId: 'simera-shirt-poplin',
        gradientClass: 'from-[#26211D] via-[#3E352D] to-[#1F1B18]',
      },
    ],
  },
  {
    id: 'story-scarf',
    title: 'اسکارف ابریشم',
    icon: 'gem',
    slides: [
      {
        id: 'st-8-1',
        headline: 'طرح هندسی در طیف شنی و برنز',
        caption: 'اسکارف ۹۰×۹۰ سانتی‌متری مناسب گره‌زدن روی گردن یا دسته کیف.',
        accentLabel: 'جزئیات ظریف',
        targetProductId: 'simera-scarf-silk',
        gradientClass: 'from-[#1F1B18] via-[#4D3B2C] to-[#2B221B]',
      },
    ],
  },
];
