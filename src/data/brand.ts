export interface BrandPalette {
  primary: string;
  primaryHover: string;
  primarySoft: string;
  secondary: string;
  background: string;
  surface: string;
  surfaceAlt: string;
  text: string;
  muted: string;
  border: string;
  dark: string;
  darkElevated: string;
}

export interface BrandConfig {
  id: string;
  persianName: string;
  latinName: string;
  domainTitle: string;
  slogan: string;
  description: string;
  previewNotice: string;
  logoUrl?: string;
  palette: BrandPalette;
  searchKeywords: string[];
}

export const BRAND: BrandConfig = {
  id: 'simera',
  persianName: 'سیمرا',
  latinName: 'SIMERA SHOP',
  domainTitle: 'پوشاک زنانه و استایل مینیمال',
  slogan: 'ظرافت در سادگی، استایل به سبک تو',
  description:
    'پیش‌نمایش فروشگاه اینترنتی سیمرا — مجموعه منتخب پوشاک زنانه، کالکشن‌های خاص و استایل‌های مدرن و مینیمال برای بانوان خوش‌سلیقه و علاقه‌مند به ترندهای روز.',
  previewNotice: 'پیش‌نمایش طراحی؛ محصولات، قیمت‌ها و موجودی‌ها نمونه هستند.',
  logoUrl: `${import.meta.env.BASE_URL}assets/aistudio/851459127_18149893300497851_4835265351153613920_n_8532f8f0.jpg`,
  palette: {
    primary: '#7c5d43',
    primaryHover: '#634934',
    primarySoft: 'rgba(124, 93, 67, 0.11)',
    secondary: '#4f5d4e',
    background: '#faf8f5',
    surface: '#ffffff',
    surfaceAlt: '#f2ede6',
    text: '#1c1917',
    muted: '#6b655e',
    border: '#e6e0d8',
    dark: '#1f1b18',
    darkElevated: '#2b2623',
  },
  searchKeywords: [
    'ترنچ‌کت',
    'بلیزر',
    'پیراهن لینن',
    'شلوار واید',
    'کیف چرمی',
    'بافت کشمیر',
  ],
};

export function getBrandStorageKey(key: string): string {
  return `${BRAND.id}_${key}`;
}

export function applyBrandCssVariables(palette: BrandPalette = BRAND.palette): void {
  if (typeof document === 'undefined') return;
  const root = document.documentElement;
  root.style.setProperty('--brand-primary', palette.primary);
  root.style.setProperty('--brand-primary-hover', palette.primaryHover);
  root.style.setProperty('--brand-primary-soft', palette.primarySoft);
  root.style.setProperty('--brand-secondary', palette.secondary);
  root.style.setProperty('--brand-background', palette.background);
  root.style.setProperty('--brand-surface', palette.surface);
  root.style.setProperty('--brand-surface-alt', palette.surfaceAlt);
  root.style.setProperty('--brand-text', palette.text);
  root.style.setProperty('--brand-muted', palette.muted);
  root.style.setProperty('--brand-border', palette.border);
  root.style.setProperty('--brand-dark', palette.dark);
  root.style.setProperty('--brand-dark-elevated', palette.darkElevated);
}
