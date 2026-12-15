import { useState } from 'react';
import { Apple, Smartphone, Copy, Check, AlertCircle, FileDown } from 'lucide-react';
import { SITE } from '../data/apps';

export default function InstallPage() {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(SITE.url);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <>
      <section className="relative overflow-hidden" style={{ background: 'var(--gradient-hero)', paddingInline: 'var(--section-px)' }}>
        <div
          className="pointer-events-none absolute inset-0"
          style={{ background: 'radial-gradient(34% 34% at 92% 8%, rgba(47,123,255,0.26) 0%, rgba(4,6,13,0) 70%)' }}
        />
        <div className="container-fluid relative z-10 py-[clamp(2.25rem,6vw,4rem)] text-center">
          <img
            src={`${import.meta.env.BASE_URL}icon-192.png`}
            alt="روميو"
            className="mx-auto h-20 w-20 rounded-3xl shadow-2xl"
            width={80}
            height={80}
          />
          <h1 className="fs-display mt-5 font-title font-semibold text-ice-strong">
            خلّي روميو <span className="accent-text">على شاشتك</span>
          </h1>
          <p className="mx-auto mt-3 max-w-xl text-[0.98rem] leading-relaxed text-ice-dim">
            أيقونة على الشاشة الرئيسية تفتح ملء الشاشة بدون شريط المتصفح — كأنه تطبيق مثبّت على جهازك.
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <a href={SITE.url} className="btn btn-accent">
              <Apple size={17} />
              افتح الموقع الآن
            </a>
            <button onClick={copy} className="btn btn-outline">
              {copied ? <Check size={16} /> : <Copy size={16} />}
              {copied ? 'تم نسخ الرابط' : 'انسخ الرابط'}
            </button>
          </div>
        </div>
      </section>

      <section className="section-wrap" style={{ paddingTop: 'clamp(1rem,2.4vw,1.75rem)' }}>
        <div className="container-fluid grid gap-6 lg:grid-cols-2">
          <article className="panel flex flex-col p-6">
            <div className="flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-2xl border border-neon-main/25 bg-neon-main/10 text-neon-main">
                <Apple size={20} />
              </span>
              <div className="min-w-0">
                <h2 className="font-title text-[1.08rem] font-semibold text-ice-strong">آيفون / آيباد</h2>
                <p className="text-[0.78rem] text-neon-main">الأسهل — بدون ملفات</p>
              </div>
            </div>
            <ol className="mt-5 flex flex-1 flex-col gap-3">
              {[
                'افتح الموقع في متصفح سفاري (مهم).',
                'اضغط زر المشاركة — المربع مع السهم للأعلى.',
                'اختر «إضافة إلى الشاشة الرئيسية».',
                'اضغط «إضافة» — تطلع الأيقونة وتفتح ملء الشاشة.',
              ].map((t, i) => (
                <li key={t} className="flex gap-3">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-white/12 bg-white/5 text-[0.74rem] font-semibold text-neon-soft">
                    {i + 1}
                  </span>
                  <span className="text-[0.88rem] leading-relaxed text-ice-main">{t}</span>
                </li>
              ))}
            </ol>
          </article>

          <article className="panel flex flex-col p-6">
            <div className="flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-2xl border border-azure-main/25 bg-azure-main/10 text-azure-soft">
                <Smartphone size={20} />
              </span>
              <div className="min-w-0">
                <h2 className="font-title text-[1.08rem] font-semibold text-ice-strong">أندرويد</h2>
                <p className="text-[0.78rem] text-azure-soft">كروم أو أي متصفح</p>
              </div>
            </div>
            <ol className="mt-5 flex flex-1 flex-col gap-3">
              {[
                'افتح الموقع في كروم.',
                'اضغط قائمة النقاط الثلاث فوق يمين.',
                'اختر «إضافة إلى الشاشة الرئيسية» أو «تثبيت التطبيق».',
                'أكّد — تطلع الأيقونة على الشاشة.',
              ].map((t, i) => (
                <li key={t} className="flex gap-3">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-white/12 bg-white/5 text-[0.74rem] font-semibold text-azure-soft">
                    {i + 1}
                  </span>
                  <span className="text-[0.88rem] leading-relaxed text-ice-main">{t}</span>
                </li>
              ))}
            </ol>
          </article>

        </div>

        <div className="container-fluid mt-6">
          <div className="panel flex flex-col gap-4 p-6 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex min-w-0 items-start gap-3">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-neon-main/25 bg-neon-main/10 text-neon-main">
                <FileDown size={20} />
              </span>
              <div className="min-w-0">
                <h3 className="font-title text-[1rem] font-semibold text-ice-strong">ملف تثبيت جاهز (آيفون)</h3>
                <p className="mt-1 text-[0.85rem] leading-relaxed text-ice-dim">
                  تبي أيقونة رسمية باسم روميو بدون ما تفتح سفاري؟ نزّل الملف وثبّته من الإعدادات.
                </p>
              </div>
            </div>
            <a href={`${import.meta.env.BASE_URL}romeo.mobileconfig`} download className="btn btn-outline shrink-0">
              <FileDown size={16} />
              تحميل الملف
            </a>
          </div>

          <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-amber-400/15 bg-amber-400/[0.06] px-4 py-3">
            <AlertCircle size={16} className="mt-0.5 shrink-0 text-amber-300/90" />
            <p className="text-[0.83rem] leading-relaxed text-ice-dim">
              إذا نزل الملف بدل ما يتثبّت: افتح تطبيق «الملفات» ← Downloads ← اضغط الملف ← روح للإعدادات ← عام ←
              VPN وإدارة الجهاز ← ثبّت الملف. الملف ما يسوي أي شي غير إضافة أيقونة الموقع، وتقدر تحذفه بأي وقت.
            </p>
          </div>
        </div>

        <div className="container-fluid mt-6">
          <div className="panel flex flex-col items-center justify-between gap-4 p-6 text-center sm:flex-row sm:text-right">
            <div className="min-w-0">
              <h3 className="font-title text-[1rem] font-semibold text-ice-strong">رابط الموقع</h3>
              <p className="mt-1 break-all text-[0.88rem] text-ice-dim">{SITE.url}</p>
            </div>
            <button onClick={copy} className="btn btn-accent shrink-0">
              {copied ? <Check size={16} /> : <Copy size={16} />}
              {copied ? 'تم النسخ' : 'نسخ الرابط'}
            </button>
          </div>
        </div>
      </section>
    </>
  );
}
