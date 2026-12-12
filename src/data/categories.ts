export type CategoryId =
  | 'all'
  | 'outerwear'
  | 'dresses'
  | 'bottoms'
  | 'knitwear'
  | 'accessories';

export interface CategoryItem {
  id: CategoryId;
  title: string;
  shortTitle: string;
  description: string;
}

export const CATEGORIES: CategoryItem[] = [
  {
    id: 'all',
    title: 'همه محصولات',
    shortTitle: 'همه',
    description: 'نمایش تمام آیتم‌های کالکشن نمونه سیمرا',
  },
  {
    id: 'outerwear',
    title: 'مانتو، کت و بارانی',
    shortTitle: 'کت و بارانی',
    description: 'ترنچ‌کت‌های کلاسیک، بلیزرهای ساختارمند و کت‌های مینیمال زنانه',
  },
  {
    id: 'dresses',
    title: 'پیراهن و شومیز',
    shortTitle: 'پیراهن و شومیز',
    description: 'پیراهن‌های میدی لینن و شومیزهای کتان پاپلین با برش آزاد',
  },
  {
    id: 'bottoms',
    title: 'شلوار و دامن',
    shortTitle: 'شلوار و دامن',
    description: 'شلوارهای واید پیلی‌دار و دامن‌های میدی کمر بلند',
  },
  {
    id: 'knitwear',
    title: 'بافت و کشمیر',
    shortTitle: 'بافت',
    description: 'بافت‌های یقه اسکی لطیف و پلیورهای ظریف روزمره',
  },
  {
    id: 'accessories',
    title: 'کیف، کفش و اکسسوری',
    shortTitle: 'اکسسوری',
    description: 'کیف‌های چرمی مینیمال، شال ابریشم و کفش‌های لوفر کلاسیک',
  },
];
