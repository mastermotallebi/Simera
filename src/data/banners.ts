import type { CategoryId } from './categories';

import heroEditorialImg from '../assets/images/hero_simera_editorial_1797064651580.jpg';
import trenchImg from '../assets/images/product_simera_trench_1797064651311.jpg';
import blazerImg from '../assets/images/product_simera_blazer_1797064651316.jpg';
import dressImg from '../assets/images/product_simera_dress_1797064653716.jpg';
import toteImg from '../assets/images/product_simera_tote_1797064651148.jpg';
import knitImg from '../assets/images/product_simera_knit_1797064651563.jpg';
import trousersSvg from '../assets/images/product_simera_trousers.svg';

export interface HeroSlide {
  id: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  ctaLabel: string;
  targetProductId?: string;
  targetCategory?: CategoryId;
  image: string;
  gradientBg: string;
}

export interface PromoQuadCard {
  id: string;
  tag: string;
  title: string;
  subtitle: string;
  categoryId: CategoryId;
  image: string;
  surfaceGradient: string;
}

export interface PartnerBrand {
  id: string;
  name: string;
  subtitle: string;
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'slide-capsule',
    eyebrow: 'کالکشن منتخب فصل سیمرا',
    title: 'ظرافت مدرن در پالت خنثی',
    subtitle: 'ترنچ‌کت‌های کلاسیک، پارچه‌های طبیعی و برش‌های مینیمال — ظرافت در سادگی، استایل به سبک تو',
    ctaLabel: 'مشاهده ترنچ‌کت اتلیه',
    targetProductId: 'simera-trench-sand',
    image: heroEditorialImg,
    gradientBg: 'from-[#1F1B18] via-[#2C2520] to-[#4A3B31]',
  },
  {
    id: 'slide-tailored',
    eyebrow: 'استایل رسمی و روزمره',
    title: 'بلیزرهای ساختارمند اسپرسو',
    subtitle: 'دوخت دقیق با شانه‌های فرم‌دار و پارچه لطیف برای ست‌شدن با شلوارهای واید و شومیز',
    ctaLabel: 'بررسی کت بلیزر',
    targetProductId: 'simera-blazer-espresso',
    image: blazerImg,
    gradientBg: 'from-[#1B1715] via-[#2D231E] to-[#3E2F26]',
  },
  {
    id: 'slide-linen',
    eyebrow: 'ریزش نرم و الیاف طبیعی',
    title: 'پیراهن‌های میدی لینن',
    subtitle: 'طراحی راحت و آزاد با جزئیات چین ظریف در کمر برای استایلی متفاوت و به‌روز',
    ctaLabel: 'مشاهده پیراهن و شومیز',
    targetCategory: 'dresses',
    image: dressImg,
    gradientBg: 'from-[#231E1A] via-[#3A3028] to-[#594739]',
  },
];

export const QUAD_BANNERS: PromoQuadCard[] = [
  {
    id: 'quad-outerwear',
    tag: 'مانتو و کت',
    title: 'ترنچ‌کت و بلیزر',
    subtitle: 'برش‌های دقیق و کلاسیک',
    categoryId: 'outerwear',
    image: trenchImg,
    surfaceGradient: 'from-[#1F1B18] via-[#332A23] to-[#5E4735]',
  },
  {
    id: 'quad-dresses',
    tag: 'استایل لطیف',
    title: 'پیراهن و شومیز',
    subtitle: 'لینن و پاپلین تنفس‌پذیر',
    categoryId: 'dresses',
    image: dressImg,
    surfaceGradient: 'from-[#2A231E] via-[#41352C] to-[#6D5440]',
  },
  {
    id: 'quad-knit',
    tag: 'بافت ظریف',
    title: 'بافت و کشمیر',
    subtitle: 'لایه‌سازی گرم و سبک',
    categoryId: 'knitwear',
    image: knitImg,
    surfaceGradient: 'from-[#221E1B] via-[#383029] to-[#54463A]',
  },
  {
    id: 'quad-accessories',
    tag: 'تکمیل استایل',
    title: 'کیف و اکسسوری',
    subtitle: 'چرمی و ابریشم مینیمال',
    categoryId: 'accessories',
    image: toteImg,
    surfaceGradient: 'from-[#1C1917] via-[#2F2722] to-[#7C5D43]',
  },
];

export const PARTNER_BRANDS_ROW_1: PartnerBrand[] = [
  { id: 'c-atelier', name: 'SIMERA Atelier', subtitle: 'دوخت و برش ساختارمند' },
  { id: 'c-capsule', name: 'Minimal Capsule', subtitle: 'کمد کپسولی روزمره' },
  { id: 'c-linen', name: 'Natural Linen', subtitle: 'پارچه‌های الیاف طبیعی' },
  { id: 'c-trench', name: 'Urban Trench', subtitle: 'بارانی و مانتوهای کلاسیک' },
  { id: 'c-cashmere', name: 'Soft Cashmere', subtitle: 'بافت‌های ظریف فصلی' },
  { id: 'c-silk', name: 'Pure Silk Edit', subtitle: 'اسکارف و لطافت ابریشم' },
];

export const PARTNER_BRANDS_ROW_2: PartnerBrand[] = [
  { id: 'c-monochrome', name: 'Neutral Palette', subtitle: 'هارمونی رنگ‌های شنی و اسپرسو' },
  { id: 'c-tailored', name: 'Tailored Form', subtitle: 'بلیزرهای رسمی و اداری' },
  { id: 'c-leather', name: 'Sculpted Leather', subtitle: 'کیف‌های چرمی مینیمال' },
  { id: 'c-poplin', name: 'Crisp Poplin', subtitle: 'شومیزهای پنبه‌ای آهاردار' },
  { id: 'c-pleats', name: 'Soft Pleats', subtitle: 'شلوار و دامن‌های ریزش‌دار' },
  { id: 'c-loafers', name: 'Classic Loafers', subtitle: 'کفش‌های راحت روزمره' },
];

export const CATEGORY_SPOTLIGHT_BANNERS: {
  id: string;
  title: string;
  subtitle: string;
  categoryId: CategoryId;
  image: string;
}[] = [
  {
    id: 'spot-outerwear',
    title: 'مانتو، کت و ترنچ‌کت‌های اتلیه',
    subtitle: 'طراحی ماندگار در رنگ‌های شنی، موکا و اسپرسو',
    categoryId: 'outerwear',
    image: blazerImg,
  },
  {
    id: 'spot-bottoms',
    title: 'شلوارهای واید و دامن‌های میدی',
    subtitle: 'برش‌های کمر بلند با حرکت راحت در طول روز',
    categoryId: 'bottoms',
    image: trousersSvg,
  },
];
