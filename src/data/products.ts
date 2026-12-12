import type { CategoryId } from './categories';

import heroEditorialImg from '../assets/images/hero_simera_editorial_1797064651580.jpg';
import trenchImg from '../assets/images/product_simera_trench_1797064651311.jpg';
import blazerImg from '../assets/images/product_simera_blazer_1797064651316.jpg';
import dressImg from '../assets/images/product_simera_dress_1797064653716.jpg';
import toteImg from '../assets/images/product_simera_tote_1797064651148.jpg';
import knitImg from '../assets/images/product_simera_knit_1797064651563.jpg';
import trousersSvg from '../assets/images/product_simera_trousers.svg';
import shirtSvg from '../assets/images/product_simera_shirt.svg';
import scarfSvg from '../assets/images/product_simera_scarf.svg';
import skirtSvg from '../assets/images/product_simera_skirt.svg';
import loaferSvg from '../assets/images/product_simera_loafer.svg';

export interface ProductVariant {
  id: string;
  label: string;
  colorName: string;
  colorHex: string;
  optionGroupLabel: string;
  optionValue: string;
  price: number;
  originalPrice?: number;
  stock: number;
  image: string;
}

export interface ProductSpec {
  label: string;
  value: string;
}

export interface ProductFaq {
  question: string;
  answer: string;
}

export interface Product {
  id: string;
  title: string;
  englishModel: string;
  brandName: string;
  categoryId: Exclude<CategoryId, 'all'>;
  categoryLabel: string;
  image: string;
  gallery: string[];
  hasVariants: boolean;
  variants: ProductVariant[];
  shortDescription: string;
  fullDescription: string;
  specs: ProductSpec[];
  faqs: ProductFaq[];
  isSpecialOffer?: boolean;
  specialBadge?: string;
  bestSellerRank?: number;
}

export const PRODUCTS: Product[] = [
  {
    id: 'simera-trench-sand',
    title: 'ترنچ‌کت کلاسیک زنانه سیمرا مدل Sand Atelier کمربنددار',
    englishModel: 'SIMERA Sand Atelier Trench',
    brandName: 'SIMERA',
    categoryId: 'outerwear',
    categoryLabel: 'مانتو، کت و بارانی',
    image: trenchImg,
    gallery: [trenchImg, heroEditorialImg],
    hasVariants: true,
    isSpecialOffer: true,
    specialBadge: 'کالکشن ویژه',
    bestSellerRank: 1,
    shortDescription:
      'ترنچ‌کت دو ردیفه با پارچه گاباردین پنبه‌ای، برش ساختارمند و کمربند قابل تنظیم برای استایل مینیمال روزمره.',
    fullDescription:
      'این مدل نمونه از کالکشن سیمرا با الهام از خطوط معماری و سیلوئت کلاسیک طراحی شده است. یقه پهن، آستین‌های دارای بند تنظیم سرآستین و جیب‌های اریب کاربردی، این ترنچ‌کت را به گزینه‌ای ماندگار برای استایل‌های کپسولی پاییز و بهار تبدیل می‌کند. مشخصات و موجودی درج‌شده برای نمایش تجربه انتخاب سایز و رنگ طراحی شده‌اند.',
    variants: [
      {
        id: 'trench-sand-s',
        label: 'شنی روشن · سایز S (۳۶-۳۸)',
        colorName: 'شنی روشن',
        colorHex: '#CBB89D',
        optionGroupLabel: 'سایز',
        optionValue: 'S (۳۶-۳۸)',
        price: 5450000,
        originalPrice: 6200000,
        stock: 7,
        image: trenchImg,
      },
      {
        id: 'trench-sand-m',
        label: 'شنی روشن · سایز M (۳۸-۴۰)',
        colorName: 'شنی روشن',
        colorHex: '#CBB89D',
        optionGroupLabel: 'سایز',
        optionValue: 'M (۳۸-۴۰)',
        price: 5450000,
        originalPrice: 6200000,
        stock: 5,
        image: trenchImg,
      },
      {
        id: 'trench-espresso-l',
        label: 'قهوه‌ای اسپرسو · سایز L (۴۰-۴۲)',
        colorName: 'قهوه‌ای اسپرسو',
        colorHex: '#4A372B',
        optionGroupLabel: 'سایز',
        optionValue: 'L (۴۰-۴۲)',
        price: 5650000,
        stock: 0,
        image: trenchImg,
      },
    ],
    specs: [
      { label: 'جنس پارچه', value: 'گاباردین پنبه‌ای متراکم با آستر ساتن لطیف (اطلاعات نمونه)' },
      { label: 'فرم و تن‌خور', value: 'راسته و ساختارمند با قد میدی' },
      { label: 'نوع بسته شدن', value: 'دکمه‌های دو ردیفه و کمربند پارچه‌ای هم‌رنگ' },
      { label: 'نگهداری و شست‌وشو', value: 'خشکشویی ملایم و اتوکشی با بخار ملایم' },
    ],
    faqs: [
      {
        question: 'تن‌خور این ترنچ‌کت چگونه است؟',
        answer: 'در طراحی نمونه، این مدل دارای برش استاندارد تا کمی آزاد است تا به‌راحتی روی شومیز یا بافت نازک قرار گیرد.',
      },
      {
        question: 'آیا کمربند کمر و مچ‌ها قابل جدا شدن هستند؟',
        answer: 'بله، کمربند کمر از پل‌های کناری عبور می‌کند و امکان بستن در جلو یا پشت را دارد.',
      },
    ],
  },
  {
    id: 'simera-blazer-espresso',
    title: 'کت بلیزر زنانه سیمرا مدل Espresso Tailored دو ردیفه',
    englishModel: 'SIMERA Espresso Blazer',
    brandName: 'SIMERA',
    categoryId: 'outerwear',
    categoryLabel: 'مانتو، کت و بارانی',
    image: blazerImg,
    gallery: [blazerImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 2,
    shortDescription:
      'بلیزر کمر‌دار با شانه‌های فرم‌دار، یقه بلیزری کلاسیک و دکمه‌های مات هم‌رنگ.',
    fullDescription:
      'کت بلیزر Espresso Tailored برای ترکیب شدن با شلوارهای واید پارچه‌ای یا دامن‌های میدی در موقعیت‌های رسمی و نیمه‌رسمی طراحی شده است. دوخت دقیق درزهای کمر، تناسب ظریف اندام و آزادی حرکت را هم‌زمان حفظ می‌کند.',
    variants: [
      {
        id: 'blazer-espresso-s',
        label: 'اسپرسو تیره · سایز S (۳۶-۳۸)',
        colorName: 'اسپرسو تیره',
        colorHex: '#332622',
        optionGroupLabel: 'سایز',
        optionValue: 'S (۳۶-۳۸)',
        price: 4680000,
        originalPrice: 5300000,
        stock: 9,
        image: blazerImg,
      },
      {
        id: 'blazer-taupe-m',
        label: 'موکا خاکستری · سایز M (۳۸-۴۰)',
        colorName: 'موکا خاکستری',
        colorHex: '#7A685B',
        optionGroupLabel: 'سایز',
        optionValue: 'M (۳۸-۴۰)',
        price: 4780000,
        stock: 4,
        image: blazerImg,
      },
    ],
    specs: [
      { label: 'جنس پارچه', value: 'ترکیب پشم ظریف و ویسکوز تنفس‌پذیر (اطلاعات نمونه)' },
      { label: 'آستر داخلی', value: 'آستر تمام ویسکوز ضدالکتریسیته' },
      { label: 'فرم و برش', value: 'کمر‌دار مدرن با یقه بلیزری پهن' },
      { label: 'جزئیات سرآستین', value: 'چهار دکمه ظریف مات روی هر آستین' },
    ],
    faqs: [
      {
        question: 'آیا این کت برای استایل روزمره و اداری مناسب است؟',
        answer: 'بله، طراحی مینیمال و بدون زرق‌وبرق آن به‌سادگی با شومیز، تی‌شرت ساده یا یقه اسکی ست می‌شود.',
      },
    ],
  },
  {
    id: 'simera-dress-ivory',
    title: 'پیراهن میدی لینن زنانه سیمرا مدل Ivory Drape چین‌دار',
    englishModel: 'SIMERA Ivory Linen Dress',
    brandName: 'SIMERA',
    categoryId: 'dresses',
    categoryLabel: 'پیراهن و شومیز',
    image: dressImg,
    gallery: [dressImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 3,
    shortDescription:
      'پیراهن میدی با پارچه لینن-ابریشم، کمر چین‌خورده نامتقارن و آستین کوتاه آزاد.',
    fullDescription:
      'مدل Ivory Drape با بافت طبیعی لینن و ریزش نرم دامن، استایلی لطیف و خنک برای روزهای گرم و مهمانی‌های عصرانه می‌سازد. چین‌های مورب ناحیه کمر، فرم بدن را بدون ایجاد حس تنگی به‌خوبی متعادل می‌کنند.',
    variants: [
      {
        id: 'dress-ivory-s',
        label: 'شیری عاجی · سایز S (۳۶-۳۸)',
        colorName: 'شیری عاجی',
        colorHex: '#F3EDE2',
        optionGroupLabel: 'سایز',
        optionValue: 'S (۳۶-۳۸)',
        price: 3890000,
        originalPrice: 4400000,
        stock: 8,
        image: dressImg,
      },
      {
        id: 'dress-sand-m',
        label: 'بژ شنی · سایز M (۳۸-۴۰)',
        colorName: 'بژ شنی',
        colorHex: '#D8C7B2',
        optionGroupLabel: 'سایز',
        optionValue: 'M (۳۸-۴۰)',
        price: 3890000,
        stock: 6,
        image: dressImg,
      },
    ],
    specs: [
      { label: 'جنس پارچه', value: 'لینن شسته‌شده لطیف با الیاف طبیعی (اطلاعات نمونه)' },
      { label: 'قد لباس', value: 'میدی (پایین‌تر از زانو)' },
      { label: 'نحوه بسته شدن', value: 'زیپ مخفی در پشت یقه گرد' },
      { label: 'نگهداری', value: 'شست‌وشو با آب سرد و خشک‌کردن روی چوب‌لباسی' },
    ],
    faqs: [
      {
        question: 'آیا پیراهن بدن‌نما است؟',
        answer: 'پارچه دارای بافت متراکم است و در بخش دامن ریزش ایستایی مناسبی دارد.',
      },
    ],
  },
  {
    id: 'simera-tote-taupe',
    title: 'کیف دستی و دوشی چرم زنانه سیمرا مدل Sculpted Tote',
    englishModel: 'SIMERA Sculpted Tote',
    brandName: 'SIMERA',
    categoryId: 'accessories',
    categoryLabel: 'کیف، کفش و اکسسوری',
    image: toteImg,
    gallery: [toteImg],
    hasVariants: true,
    isSpecialOffer: true,
    specialBadge: 'پرطرفدار',
    bestSellerRank: 4,
    shortDescription:
      'کیف روزمره جادار با قفل فلزی برس‌خورده برنجی، بند دوگانه دستی و دوشی.',
    fullDescription:
      'کیف Sculpted Tote برای همراهی از ساعات کاری تا قرارهای روزمره طراحی شده است. فرم ایستاده آن باعث می‌شود وسایل روزانه، دفترچه یادداشت و تبلت بدون تغییر شکل بدنه در جای خود قرار بگیرند.',
    variants: [
      {
        id: 'tote-taupe-std',
        label: 'طوسی-بژ (Taupe) · سایز روزمره',
        colorName: 'طوسی-بژ (Taupe)',
        colorHex: '#948373',
        optionGroupLabel: 'مدل و ابعاد',
        optionValue: 'استاندارد · ۳۴×۲۶ سانتی‌متر',
        price: 4250000,
        originalPrice: 4850000,
        stock: 11,
        image: toteImg,
      },
      {
        id: 'tote-espresso-mini',
        label: 'قهوه‌ای اسپرسو · سایز مینی',
        colorName: 'قهوه‌ای اسپرسو',
        colorHex: '#4A372B',
        optionGroupLabel: 'مدل و ابعاد',
        optionValue: 'مینی · ۲۶×۲۱ سانتی‌متر',
        price: 3650000,
        stock: 5,
        image: toteImg,
      },
    ],
    specs: [
      { label: 'جنس رویه', value: 'چرم بافت‌دار ریزدانه با آستر جیر مصنوعی (اطلاعات نمونه)' },
      { label: 'یراق‌آلات', value: 'قفل میله‌ای برس‌خورده با رنگ برنج مات' },
      { label: 'نحوه حمل', value: 'دو دسته کوتاه دستی و بند بلند دوشی' },
      { label: 'بخش‌بندی داخلی', value: 'جیب زیپ‌دار داخلی و فضای نگهداری گوشی' },
    ],
    faqs: [
      {
        question: 'آیا مدل استاندارد برای حمل تبلت یا لپ‌تاپ باریک مناسب است؟',
        answer: 'ابعاد نمونه ۳۴×۲۶ سانتی‌متر برای تبلت‌های ۱۱ تا ۱۲ اینچی و وسایل روزمره فضا دارد.',
      },
    ],
  },
  {
    id: 'simera-knit-oat',
    title: 'بافت یقه اسکی کشمیر زنانه سیمرا مدل Oat Knit',
    englishModel: 'SIMERA Oat Cashmere Knit',
    brandName: 'SIMERA',
    categoryId: 'knitwear',
    categoryLabel: 'بافت و کشمیر',
    image: knitImg,
    gallery: [knitImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 5,
    shortDescription:
      'بافت لطیف و سبک با سرآستین و یقه کشباف ظریف مناسب لایه‌سازی زیر کت و بارانی.',
    fullDescription:
      'بافت Oat Knit با تراکم متعادل نخ، گرمای مطبوع بدون ایجاد حجم اضافه زیر بلیزر یا ترنچ‌کت فراهم می‌کند. رنگ جو دوسر روشن آن به‌راحتی با طیف‌های قهوه‌ای، مشکی، کرم و خاکی هماهنگ می‌شود.',
    variants: [
      {
        id: 'knit-oat-sm',
        label: 'کرم جو دوسر · سایز S/M',
        colorName: 'کرم جو دوسر',
        colorHex: '#E8E0D2',
        optionGroupLabel: 'سایز',
        optionValue: 'S / M (۳۶ تا ۴۰)',
        price: 2890000,
        originalPrice: 3350000,
        stock: 14,
        image: knitImg,
      },
      {
        id: 'knit-charcoal-ml',
        label: 'ذغالی گرم · سایز M/L',
        colorName: 'ذغالی گرم',
        colorHex: '#3D3936',
        optionGroupLabel: 'سایز',
        optionValue: 'M / L (۳۸ تا ۴۲)',
        price: 2890000,
        stock: 9,
        image: knitImg,
      },
    ],
    specs: [
      { label: 'ترکیب الیاف', value: 'ترکیب کشمیر و پشم مرینوس لطیف (اطلاعات نمونه)' },
      { label: 'نوع یقه', value: 'اسکی تاشو با کشباف نرم' },
      { label: 'ضخامت بافت', value: 'متوسط-ظریف، مناسب لایه‌سازی' },
      { label: 'روش نگهداری', value: 'شست‌وشوی دستی با آب سرد و خشک‌کردن به‌صورت افقی' },
    ],
    faqs: [
      {
        question: 'برای جلوگیری از تغییر فرم بافت چه نکاتی توصیه می‌شود؟',
        answer: 'بهتر است بافت را به‌جای آویزان‌کردن روی چوب‌لباسی، به‌صورت تاشده در کمد نگهداری کنید.',
      },
    ],
  },
  {
    id: 'simera-trousers-stone',
    title: 'شلوار واید پیلی‌دار زنانه سیمرا مدل Stone Tailored',
    englishModel: 'SIMERA Wide-Leg Trousers',
    brandName: 'SIMERA',
    categoryId: 'bottoms',
    categoryLabel: 'شلوار و دامن',
    image: trousersSvg,
    gallery: [trousersSvg, heroEditorialImg],
    hasVariants: true,
    bestSellerRank: 6,
    shortDescription:
      'شلوار کمر بلند با پیلی‌های جلو، پاچه آزاد و ریزش خطی مناسب استایل کژوال شیک.',
    fullDescription:
      'شلوار Stone Tailored یکی از پایه‌های اصلی کمد کپسولی سیمرا است که با کمربند پهن، جیب‌های کناری مخفی و خط اتوی تمیز، قد را کشیده‌تر نشان می‌دهد.',
    variants: [
      {
        id: 'trousers-stone-36',
        label: 'سنگی گرم · سایز ۳۶',
        colorName: 'سنگی گرم',
        colorHex: '#CFC6B8',
        optionGroupLabel: 'سایز',
        optionValue: 'سایز ۳۶',
        price: 2450000,
        originalPrice: 2850000,
        stock: 10,
        image: trousersSvg,
      },
      {
        id: 'trousers-stone-38',
        label: 'سنگی گرم · سایز ۳۸',
        colorName: 'سنگی گرم',
        colorHex: '#CFC6B8',
        optionGroupLabel: 'سایز',
        optionValue: 'سایز ۳۸',
        price: 2450000,
        originalPrice: 2850000,
        stock: 8,
        image: trousersSvg,
      },
      {
        id: 'trousers-espresso-40',
        label: 'قهوه‌ای تیره · سایز ۴۰',
        colorName: 'قهوه‌ای تیره',
        colorHex: '#4A372B',
        optionGroupLabel: 'سایز',
        optionValue: 'سایز ۴۰',
        price: 2550000,
        stock: 5,
        image: trousersSvg,
      },
    ],
    specs: [
      { label: 'جنس پارچه', value: 'ترکیب لینن و تنسل با ریزش نرم (اطلاعات نمونه)' },
      { label: 'فاق شلوار', value: 'بلند (High-Waist)' },
      { label: 'فرم پاچه', value: 'واید (Wide-Leg) با دو پیلی ظریف در جلو' },
    ],
    faqs: [
      {
        question: 'آیا کمر شلوار پل کمربند دارد؟',
        answer: 'بله، پل‌های پهن برای ست‌کردن با کمربندهای باریک و متوسط روی کمر تعبیه شده است.',
      },
    ],
  },
  {
    id: 'simera-shirt-poplin',
    title: 'شومیز کتان پاپلین زنانه سیمرا مدل Classic Poplin سفید',
    englishModel: 'SIMERA Crisp Poplin Shirt',
    brandName: 'SIMERA',
    categoryId: 'dresses',
    categoryLabel: 'پیراهن و شومیز',
    image: shirtSvg,
    gallery: [shirtSvg],
    hasVariants: false,
    isSpecialOffer: true,
    bestSellerRank: 7,
    shortDescription:
      'شومیز دکمه‌دار با پارچه پنبه‌ای آهاردار، یقه کلاسیک و جیب سینه مینیمال.',
    fullDescription:
      'شومیز Classic Poplin با برش تمیز سرشانه و دکمه‌های صدفی مات، پایه ایده‌آلی برای پوشیدن زیر کت‌های بلیزر یا ست‌کردن همراه شلوارهای کمر بلند است.',
    variants: [
      {
        id: 'shirt-ivory-free',
        label: 'سفید عاجی · فری‌سایز استاندارد (۳۶ تا ۴۲)',
        colorName: 'سفید عاجی',
        colorHex: '#FAF8F5',
        optionGroupLabel: 'سایز',
        optionValue: 'فری‌سایز (۳۶-۴۲)',
        price: 1980000,
        originalPrice: 2290000,
        stock: 18,
        image: shirtSvg,
      },
    ],
    specs: [
      { label: 'جنس پارچه', value: 'پاپلین ۱۰۰٪ نخ پنبه شانه‌شده (اطلاعات نمونه)' },
      { label: 'تن‌خور', value: 'کمی آزاد (Relaxed Fit)' },
      { label: 'جزئیات', value: 'سرآستین دکمه‌دار و لبه هلالی پایین لباس' },
    ],
    faqs: [
      {
        question: 'آیا این شومیز پس از شست‌وشو آبرفت دارد؟',
        answer: 'در توضیحات نمونه، پارچه با شست‌وشوی آب سرد ثبات ابعاد مناسبی دارد.',
      },
    ],
  },
  {
    id: 'simera-skirt-pleated',
    title: 'دامن میدی پلیسه زنانه سیمرا مدل Espresso Pleats',
    englishModel: 'SIMERA Pleated Midi Skirt',
    brandName: 'SIMERA',
    categoryId: 'bottoms',
    categoryLabel: 'شلوار و دامن',
    image: skirtSvg,
    gallery: [skirtSvg],
    hasVariants: false,
    bestSellerRank: 8,
    shortDescription:
      'دامن میدی فون با پلیسه‌های منظم، کمر صاف و حرکت نرم هنگام قدم زدن.',
    fullDescription:
      'دامن Espresso Pleats با خطوط عمودی منظم، جلوه‌ای کشیده و مرتب ایجاد می‌کند و به‌راحتی با بافت یقه اسکی یا شومیز سفید ست می‌شود.',
    variants: [
      {
        id: 'skirt-espresso-std',
        label: 'قهوه‌ای برشته · سایز M (۳۸-۴۰)',
        colorName: 'قهوه‌ای برشته',
        colorHex: '#5A4636',
        optionGroupLabel: 'سایز',
        optionValue: 'M (۳۸-۴۰)',
        price: 2350000,
        stock: 9,
        image: skirtSvg,
      },
    ],
    specs: [
      { label: 'جنس پارچه', value: 'کرپ حریر مات با آستر سبک (اطلاعات نمونه)' },
      { label: 'قد دامن', value: 'حدود ۸۲ سانتی‌متر (میدی)' },
      { label: 'بسته شدن', value: 'زیپ مخفی جانبی با کمربند صاف' },
    ],
    faqs: [
      {
        question: 'پلیسه‌های دامن چطور حفظ می‌شوند؟',
        answer: 'شست‌وشوی ملایم بدون چلانده‌شدن و بخار سبک عمودی برای حفظ خط پلیسه توصیه می‌شود.',
      },
    ],
  },
  {
    id: 'simera-scarf-silk',
    title: 'روسری و شال ابریشم طرح هندسی سیمرا مدل Studio Print',
    englishModel: 'SIMERA Silk Twill Scarf',
    brandName: 'SIMERA',
    categoryId: 'accessories',
    categoryLabel: 'کیف، کفش و اکسسوری',
    image: scarfSvg,
    gallery: [scarfSvg],
    hasVariants: false,
    bestSellerRank: 9,
    shortDescription:
      'اسکارف ابریشمی با طرح خطی مینیمال در طیف کرم و برنز و لبه دست‌دوز ظریف.',
    fullDescription:
      'اسکارف Studio Print با چاپ هندسی ملایم، به‌عنوان شال سر، دستمال گردن یا اکسسوری دسته کیف به استایل‌های تک‌رنگ روح و ظرافت می‌بخشد.',
    variants: [
      {
        id: 'scarf-sand-90',
        label: 'کرم شنی و برنز · ۹۰×۹۰ سانتی‌متر',
        colorName: 'کرم شنی و برنز',
        colorHex: '#D8C7B2',
        optionGroupLabel: 'ابعاد',
        optionValue: '۹۰ × ۹۰ سانتی‌متر',
        price: 1650000,
        originalPrice: 1950000,
        stock: 15,
        image: scarfSvg,
      },
    ],
    specs: [
      { label: 'جنس', value: 'توییل ابریشم لطیف با درخشش مات (اطلاعات نمونه)' },
      { label: 'ابعاد', value: '۹۰ × ۹۰ سانتی‌متر' },
      { label: 'دوخت لبه', value: 'دور دوزی ظریف لوله‌ای' },
    ],
    faqs: [],
  },
  {
    id: 'simera-loafer-espresso',
    title: 'کفش لوفر چرمی زنانه سیمرا مدل Classic Penny',
    englishModel: 'SIMERA Classic Penny Loafer',
    brandName: 'SIMERA',
    categoryId: 'accessories',
    categoryLabel: 'کیف، کفش و اکسسوری',
    image: loaferSvg,
    gallery: [loaferSvg],
    hasVariants: true,
    shortDescription:
      'لوفر کلاسیک با پنجه بادامی ظریف، کفی نرم و رنگ قهوه‌ای اسپرسو.',
    fullDescription:
      'کفش Classic Penny Loafer تکمیل‌کننده استایل ترنچ‌کت و شلوارهای واید است؛ طراحی بدون پاشنه بلند و کفی راحت آن برای استفاده طولانی در طول روز مناسب است.',
    variants: [
      {
        id: 'loafer-espresso-38',
        label: 'اسپرسو · سایز ۳۸',
        colorName: 'اسپرسو',
        colorHex: '#463226',
        optionGroupLabel: 'سایز کفش',
        optionValue: 'سایز ۳۸',
        price: 3490000,
        originalPrice: 3950000,
        stock: 6,
        image: loaferSvg,
      },
      {
        id: 'loafer-espresso-39',
        label: 'اسپرسو · سایز ۳۹',
        colorName: 'اسپرسو',
        colorHex: '#463226',
        optionGroupLabel: 'سایز کفش',
        optionValue: 'سایز ۳۹',
        price: 3490000,
        stock: 4,
        image: loaferSvg,
      },
      {
        id: 'loafer-camel-37',
        label: 'شتری گرم · سایز ۳۷',
        colorName: 'شتری گرم',
        colorHex: '#9A7654',
        optionGroupLabel: 'سایز کفش',
        optionValue: 'سایز ۳۷',
        price: 3490000,
        stock: 3,
        image: loaferSvg,
      },
    ],
    specs: [
      { label: 'رویه و آستر', value: 'چرم نرم با آستر تنفس‌پذیر داخلی (اطلاعات نمونه)' },
      { label: 'ارتفاع پاشنه', value: '۲ سانتی‌متر تخت و استاندارد' },
      { label: 'فرم پنجه', value: 'بادامی ظریف (Almond Toe)' },
    ],
    faqs: [],
  },
];

export function getProductById(id: string | undefined): Product | undefined {
  if (!id) return undefined;
  return PRODUCTS.find((item) => item.id === id);
}
