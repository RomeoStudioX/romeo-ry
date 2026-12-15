import { APPS, SITE, PC_APPS, PC_SECTION, PC_STEPS } from '../data/apps';
import type { AppItem } from '../data/apps';

/**
 * إعدادات قابلة للتعديل من غير كود:
 * ملف public/site-config.json — تعدّله على الاستضافة وتحدّث الصفحة، خلاص.
 *
 * كل الحقول اختيارية: أي حقل ما تكتبه يبقى على القيمة الأصلية.
 */
type AppOverride = {
  name?: string;
  version?: string;
  installUrl?: string;
  installLabel?: string;
  directUrl?: string;
  directLabel?: string;
  mirrorUrl?: string;
  mirrorLabel?: string;
  guaranteedUrl?: string;
  guaranteedLabel?: string;
  working?: boolean;
  statusLabel?: string;
  tagline?: string;
};

type PcItemInput = Partial<AppItem> & { name?: string };

type PcConfig = {
  enabled?: boolean;
  title?: string;
  subtitle?: string;
  note?: string;
  steps?: { title?: string; body?: string }[];
  items?: PcItemInput[];
};

type SiteConfig = {
  socials?: Partial<typeof SITE.socials>;
  apps?: Record<string, AppOverride>;
  pc?: PcConfig;
};

function setIf(obj: Record<string, unknown>, key: string, value: unknown) {
  if (value === undefined || value === null || value === '') return;
  obj[key] = value;
}

/** يحوّل عنصر PC مكتوب في ملف الإعدادات إلى بطاقة كاملة */
function normalizePcItem(input: PcItemInput, index: number): AppItem {
  const name = input.name ?? `هاك الكمبيوتر ${index + 1}`;
  const base: AppItem = {
    slug: input.slug || `pc-${index + 1}`,
    name,
    nameEn: input.nameEn || 'PC Edition',
    tagline: input.tagline || 'نسخة الكمبيوتر — رابط مباشر وشرح تشغيل.',
    description: input.description || input.tagline || 'نسخة الكمبيوتر — رابط مباشر وشرح تشغيل بخطوات واضحة.',
    features: Array.isArray(input.features) ? input.features.filter(Boolean) : [],
    platform: 'pc',
    version: input.version || '',
    image: input.image || `${import.meta.env.BASE_URL}generated/pc-card.jpg`,
    icon: input.icon || `${import.meta.env.BASE_URL}icon-192.png`,
    status: input.status === 'soon' ? 'soon' : 'live',
    working: input.working !== false,
    statusLabel: input.statusLabel || 'يعمل الآن',
    source: input.source || 'المصدر الرسمي',
    requirements: input.requirements || 'ويندوز 10/11 · 64-bit',
    updated: input.updated || 'تحديث مستمر',
  };

  const merged = { ...base, ...input } as unknown as Record<string, unknown>;
  // لا نسمح لعنصر PC يغيّر منصّته — يبقى دائمًا كمبيوتر
  merged.platform = 'pc';
  return merged as unknown as AppItem;
}

export function applyConfig(cfg: SiteConfig) {
  if (cfg?.socials) {
    for (const k of Object.keys(cfg.socials) as (keyof typeof SITE.socials)[]) {
      setIf(SITE.socials as unknown as Record<string, unknown>, k as string, cfg.socials[k]);
    }
  }

  if (cfg?.apps) {
    for (const [slug, patch] of Object.entries(cfg.apps)) {
      const app = [...APPS, ...PC_APPS].find((a) => a.slug === slug);
      if (!app || !patch) continue;
      const target = app as unknown as Record<string, unknown>;
      for (const [k, v] of Object.entries(patch)) setIf(target, k, v);
    }
  }

  const pc = cfg?.pc;
  if (pc) {
    if (typeof pc.enabled === 'boolean') PC_SECTION.enabled = pc.enabled;
    setIf(PC_SECTION as unknown as Record<string, unknown>, 'title', pc.title);
    setIf(PC_SECTION as unknown as Record<string, unknown>, 'subtitle', pc.subtitle);
    setIf(PC_SECTION as unknown as Record<string, unknown>, 'note', pc.note);

    if (Array.isArray(pc.steps) && pc.steps.length) {
      PC_STEPS.length = 0;
      pc.steps.forEach((s, i) => {
        PC_STEPS.push({
          title: s?.title || `خطوة ${i + 1}`,
          body: s?.body || '',
        });
      });
    }

    if (Array.isArray(pc.items)) {
      PC_APPS.length = 0;
      pc.items.forEach((item, i) => {
        if (item && typeof item === 'object') PC_APPS.push(normalizePcItem(item, i));
      });
    }
  }
}

export async function loadConfig() {
  try {
    const controller = new AbortController();
    const timer = window.setTimeout(() => controller.abort(), 2500);
    const res = await fetch(`${import.meta.env.BASE_URL}site-config.json?t=${Date.now()}`, {
      cache: 'no-store',
      signal: controller.signal,
    });
    window.clearTimeout(timer);
    if (!res.ok) return;
    const cfg = (await res.json()) as SiteConfig;
    applyConfig(cfg);
  } catch {
    /* إذا الملف ما موجود أو الشبكة بطيئة — نكمّل بالإعدادات الافتراضية */
  }
}
