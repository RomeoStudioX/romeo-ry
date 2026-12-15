export const SITE = {
  name: 'Romeo',
  nameAr: 'روميو',
  brand: 'ROMEO FAMILY',
  tagline: 'أدواتك في مكان واحد — مجانًا.',
  url: 'https://romeostudiox.github.io/romeo-ry/',
  year: 2026,
  logo: `${import.meta.env.BASE_URL}brand/romeo-logo.jpg`,
  banner: `${import.meta.env.BASE_URL}brand/romeo-banner.jpg`,
  socials: {
    discord: 'https://discord.gg/ry1',
    discordServer: 'https://discord.gg/ry1',
    youtube: 'https://youtube.com/@romeory7',
    tiktok: 'https://www.tiktok.com/@romeo_ry1',
  },
};

export type Platform = 'ios' | 'android' | 'pc';
export type InstallKind = 'itms' | 'direct' | 'external';

export interface AppItem {
  slug: string;
  name: string;
  nameEn: string;
  tagline: string;
  description: string;
  features: string[];
  platform: Platform;
  version: string;
  size?: string;
  image: string;
  icon: string;
  status: 'live' | 'soon';
  installUrl?: string;
  installKind?: InstallKind;
  installLabel?: string;
  mirrorUrl?: string;
  mirrorLabel?: string;
  guaranteedUrl?: string;
  guaranteedLabel?: string;
  guaranteedNote?: string;
  directUrl?: string;
  directLabel?: string;
  working?: boolean;
  statusLabel?: string;
  source: string;
  requirements: string;
  updated: string;
  badge?: string;
}

export const APPS: AppItem[] = [
  {
    slug: 'delta-ios',
    name: 'دلتا — آيفون',
    nameEn: 'Delta Executor · iOS',
    tagline: 'النسخة الأقوى على الآيفون — تثبيت مباشر من سفاري بدون كمبيوتر.',
    description:
      'دلتا للآيفون هي أشهر أداة تشغيل سكربتات على iOS، وتشتغل على أحدث إصدارات النظام. فيها مكتبة سكربتات كاملة مع بحث داخلي سريع، وتثبيت من المتصفح مباشرة عبر شهادة المطوّر — بدون كمبيوتر وبدون أدوات إضافية.',
    features: [
      'تثبيت من سفاري مباشرة — بدون كمبيوتر',
      'مكتبة سكربتات كاملة مع بحث فوري',
      'ثبات عالي أثناء اللعب الطويل',
      'متوافق مع أحدث إصدارات iOS',
    ],
    platform: 'ios',
    version: '2.7488',
    image: `${import.meta.env.BASE_URL}generated/ios-card.jpg`,
    icon: `${import.meta.env.BASE_URL}icon-192.png`,
    status: 'live',
    working: true,
    statusLabel: 'يعمل الآن',
    installUrl:
      'itms-services://?action=download-manifest&url=https://deltaexecutor.filesadda.com/manifest%28Delta-v7488%29.plist',
    installKind: 'itms',
    installLabel: 'تثبيت على الآيفون',
    directUrl: 'https://deltaexecutor.filesadda.com/Delta-v2.7488.ipa',
    directLabel: 'تحميل ملف IPA مباشر',
    guaranteedUrl: 'https://delta.bz/',
    guaranteedLabel: 'تثبيت بضمانه',
    guaranteedNote: 'من الموقع الرسمي — نفس المصدر المعتمد',
    source: 'deltaexecutor.filesadda.com',
    requirements: 'iOS 15 أو أحدث · سفاري',
    updated: 'تحديث مستمر',
    badge: 'الأكثر طلبًا',
  },
  {
    slug: 'delta-android',
    name: 'دلتا — أندرويد',
    nameEn: 'Delta Executor · Android',
    tagline: 'ملف APK واحد، تثبيت فوري، وكل المميزات.',
    description:
      'نسخة أندرويد من دلتا: تنزّل ملف APK واحد وتثبّته مباشرة، وتشتغل على معظم الأجهزة. فيها كل مميزات النسخة الأصلية — مكتبة سكربتات كاملة، بحث سريع، وحماية قوية. تأكد إنك تسمح بالتثبيت من مصادر خارجية قبل التثبيت.',
    features: [
      'ملف APK واحد — تثبيت فوري',
      'مكتبة سكربتات كاملة وبحث سريع',
      'أداء ثابت على الأجهزة المتوسطة',
      'متوافق مع أندرويد 8 وأحدث',
    ],
    platform: 'android',
    version: '2.748.1526',
    size: 'APK',
    image: `${import.meta.env.BASE_URL}generated/android-card.jpg`,
    icon: `${import.meta.env.BASE_URL}icon-192.png`,
    status: 'live',
    working: true,
    statusLabel: 'يعمل الآن',
    installUrl: 'https://www.mediafire.com/file/wnpaefog3r9qevh/Delta-2.748.1526-02.apk/file',
    installKind: 'direct',
    installLabel: 'تحميل ملف APK',
    mirrorUrl: 'https://delta.filenetwork.vip/file/Delta-2.748.1526-02.apk',
    mirrorLabel: 'رابط احتياطي (المصدر الأصلي)',
    guaranteedUrl: 'https://delta.bz/',
    guaranteedLabel: 'تثبيت بضمانه',
    guaranteedNote: 'من الموقع الرسمي — نفس المصدر المعتمد',
    source: 'filenetwork',
    requirements: 'أندرويد 8 أو أحدث',
    updated: 'تحديث مستمر',
    badge: 'نسخة أصلية',
  },
];

export const IOS_STEPS = [
  { title: 'افتح الموقع من سفاري', body: 'لازم تفتح الرابط من متصفح سفاري على الآيفون أو الآيباد — المتصفحات الثانية ما تدعم تثبيت الشهادات.' },
  { title: 'اضغط زر «تثبيت على الآيفون»', body: 'يطلع لك تنبيه من النظام يطلب تثبيت التطبيق — اضغط «تثبيت» وانتظر لين يخلص.' },
  { title: 'وثّق الشهادة', body: 'روح للإعدادات ← عام ← VPN وإدارة الجهاز ← اختر ملف المطوّر ← اضغط «الثقة» (Trust).' },
  { title: 'افتح وابدأ', body: 'ارجع للشاشة الرئيسية، افتح دلتا، وسوّي خطوات المفتاح داخل التطبيق وابدأ.' },
];

export const ANDROID_STEPS = [
  { title: 'نزّل ملف APK', body: 'اضغط زر «تحميل ملف APK» وانتظر ينتهي التنزيل على جهازك.' },
  { title: 'اسمح بالمصادر الخارجية', body: 'إذا ظهر تحذير «تطبيق من مصدر غير معروف» — روح للإعدادات وفعّل «التثبيت من مصادر غير معروفة» للمتصفح.' },
  { title: 'ثبّت وافتح', body: 'اضغط الملف ← تثبيت ← افتح دلتا وابدأ.' },
];

export const FAQ = [
  {
    q: 'ليش يطلع لي «تطبيق غير موثوق» على الآيفون؟',
    a: 'كل التطبيقات المثبّتة خارج App Store تحتاج توثيق من الإعدادات. روح لـ الإعدادات ← عام ← VPN وإدارة الجهاز ← اختر ملف المطوّر ← «الثقة». بعدها يفتح التطبيق عادي.',
  },
  {
    q: 'التطبيق توقف أو انحذف بعد فترة؟',
    a: 'هذا يصير لما تنتهي شهادة التوقيع. حدّث الشهادة أو أعد التثبيت من نفس الصفحة، وإذا استمرت المشكلة اسأل في الديسكورد.',
  },
  {
    q: 'يشتغل على أي إصدار iOS؟',
    a: 'من iOS 15 وأحدث. شرط كل نسخة مكتوب في صفحتها داخل الموقع.',
  },
  {
    q: 'هل التحميل مجاني؟',
    a: 'أيوه، كل التطبيقات في الموقع مجانية وما فيه أي مدفوعات. الروابط مباشرة من المصدر.',
  },
  {
    q: 'هل الملفات آمنة؟',
    a: 'نستخدم روابط المصادر الرسمية فقط، وما نعدّل على الملفات. مع ذلك ننصح دائمًا بفحص أي ملف تنزّله واستخدام حساب ثانوي.',
  },
];

/* ───────────── قسم الكمبيوتر (PC) ─────────────
   كل شي هنا قابل للتعديل من ملف site-config.json بدون كود:
   تقدر تغيّر العنوان والوصف، وتضيف/تحذف بطاقات كاملة.
*/
export interface PcSectionMeta {
  enabled: boolean;
  title: string;
  subtitle: string;
  note: string;
}

export const PC_SECTION: PcSectionMeta = {
  enabled: true,
  title: 'هاكات الكمبيوتر',
  subtitle: 'نسخ الكمبيوتر والبرامج المساعدة — روابط مباشرة، وشرح تشغيل على ويندوز بخطوات واضحة.',
  note: 'كل ما في هذا القسم تقدر تعدّله من ملف site-config.json — بدون كود وبدون إعادة بناء.',
};

export const PC_APPS: AppItem[] = [
  {
    slug: 'pc-delta',
    name: 'دلتا — ويندوز',
    nameEn: 'Delta Executor · Windows',
    tagline: 'تشغيل دلتا على الكمبيوتر عبر محاكي أندرويد — نفس الملف ونفس المكتبة.',
    description:
      'نسخة الكمبيوتر من دلتا: تنزّل ملف التطبيق وتشغّله داخل محاكي أندرويد على ويندوز، وتحصل على نفس المكتبة ونفس السكربتات اللي في نسخة الجوال. الخطوات: نزّل المحاكي ← ثبّت الملف ← افتح دلتا. تأكد إن جهازك 64-bit ومفعّل فيه Virtualization من إعدادات النظام للحصول على أفضل أداء.',
    features: [
      'نفس مكتبة السكربتات — على شاشة الكمبيوتر',
      'تشتغل عبر محاكي أندرويد (خطوات موضّحة تحت)',
      'ملف واحد — بدون تعقيد وبدون كمبيوتر ثاني',
    ],
    platform: 'pc',
    version: '2.748.1526',
    size: 'APK · للمحاكي',
    image: `${import.meta.env.BASE_URL}generated/pc-card.jpg`,
    icon: `${import.meta.env.BASE_URL}icon-192.png`,
    status: 'live',
    working: true,
    statusLabel: 'يعمل الآن',
    installUrl: 'https://www.mediafire.com/file/wnpaefog3r9qevh/Delta-2.748.1526-02.apk/file',
    installKind: 'direct',
    installLabel: 'تحميل ملف الكمبيوتر',
    mirrorUrl: 'https://delta.filenetwork.vip/file/Delta-2.748.1526-02.apk',
    mirrorLabel: 'رابط احتياطي',
    guaranteedUrl: 'https://delta.bz/',
    guaranteedLabel: 'المصدر الرسمي',
    guaranteedNote: 'نفس المصدر المعتمد لنسخة الجوال',
    source: 'delta.bz',
    requirements: 'ويندوز 10/11 · 64-bit',
    updated: 'تحديث مستمر',
    badge: 'جديد',
  },
];

export const PC_STEPS = [
  { title: 'نزّل محاكي أندرويد', body: 'ثبّت أي محاكي أندرويد على ويندوز (مثل LDPlayer أو BlueStacks)، وفعّل Virtualization من إعدادات النظام للأداء الأفضل.' },
  { title: 'حمّل ملف دلتا من الزر فوق', body: 'اضغط «تحميل ملف الكمبيوتر» وانتظر ينتهي التنزيل، بعدها اسحب الملف داخل نافذة المحاكي.' },
  { title: 'ثبّت وافتح', body: 'داخل المحاكي اضغط الملف ← تثبيت ← افتح دلتا، وسجّل الدخول وابدأ استخدام المكتبة.' },
];

/* ───────────── أدوات قادمة (قريبًا) ─────────────
   تظهر كبطاقات باهتة تحت الأدوات المتاحة — تقدر تحذف أي واحدة
   أو تنقلها لقائمة APPS أول ما يصير لها رابط جاهز.
*/
export interface SoonItem {
  slug: string;
  name: string;
  nameEn: string;
  note: string;
}

export const SOON_APPS: SoonItem[] = [
  {
    slug: 'ronex',
    name: 'رونيكس',
    nameEn: 'Ronex',
    note: 'قيد التجهيز — الرابط بينضاف هنا أول ما يجهز.',
  },
  {
    slug: 'skipx',
    name: 'سكيبكس',
    nameEn: 'Skipx',
    note: 'قيد التجهيز — الرابط بينضاف هنا أول ما يجهز.',
  },
  {
    slug: 'arsios',
    name: 'أرسيوس',
    nameEn: 'Arsios',
    note: 'قيد التجهيز — الرابط بينضاف هنا أول ما يجهز.',
  },
  {
    slug: 'vega',
    name: 'فيجا',
    nameEn: 'Vega',
    note: 'قيد التجهيز — الرابط بينضاف هنا أول ما يجهز.',
  },
];
