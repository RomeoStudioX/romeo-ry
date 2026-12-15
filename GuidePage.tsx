import { Apple, Smartphone, AlertCircle, HelpCircle, ArrowRight } from 'lucide-react';
import { ANDROID_STEPS, IOS_STEPS, FAQ, SITE } from '../data/apps';
import { go } from '../lib/router';

export default function GuidePage() {
  return (
    <>
      <section className="relative overflow-hidden" style={{ background: 'var(--gradient-hero)', paddingInline: 'var(--section-px)' }}>
        <div
          className="pointer-events-none absolute inset-0"
          style={{ background: 'radial-gradient(34% 40% at 6% 4%, rgba(47,123,255,0.26) 0%, rgba(4,6,13,0) 70%)' }}
        />
        <div className="container-fluid relative z-10 py-[clamp(2.25rem,6vw,4rem)]">
          <button
            onClick={() => go('/')}
            className="mb-5 inline-flex items-center gap-2 text-[0.88rem] text-ice-dim transition-colors hover:text-neon-soft"
          >
            <ArrowRight size={16} /> رجع للرئيسية
          </button>
          <h1 className="fs-display font-title font-semibold text-ice-strong">طريقة التثبيت الكاملة</h1>
          <p className="mt-3 max-w-2xl text-[0.98rem] leading-relaxed text-ice-dim">
            شرح مفصّل لكل منصة، مع حل أشهر المشاكل. اقرأ القسم الخاص بجهازك فقط.
          </p>
        </div>
      </section>

      <section className="section-wrap">
        <div className="container-fluid grid gap-8 lg:grid-cols-2 lg:gap-12">
          <div className="min-w-0">
            <div className="mb-5 flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-2xl border border-neon-main/25 bg-neon-main/10 text-neon-main">
                <Apple size={20} />
              </span>
              <h2 className="fs-heading font-title font-semibold text-ice-strong">الآيفون</h2>
            </div>
            <ol className="flex flex-col gap-3">
              {IOS_STEPS.map((s, i) => (
                <li key={s.title} className="panel flex gap-3 p-4">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-neon-main/30 bg-night-900 text-[0.82rem] font-semibold text-neon-soft">
                    {i + 1}
                  </span>
                  <div className="min-w-0">
                    <h3 className="text-[0.95rem] font-medium text-ice-strong">{s.title}</h3>
                    <p className="mt-1 text-[0.88rem] leading-relaxed text-ice-dim">{s.body}</p>
                  </div>
                </li>
              ))}
            </ol>

            <div className="mt-5 flex items-start gap-2.5 rounded-xl border border-amber-400/15 bg-amber-400/[0.06] px-4 py-3">
              <AlertCircle size={16} className="mt-0.5 shrink-0 text-amber-300/90" />
              <p className="text-[0.83rem] leading-relaxed text-ice-dim">
                لازم تفتح الرابط من <strong className="text-ice-main">سفاري</strong> — المتصفحات الثانية ما تدعم
                تثبيت الشهادات على الآيفون.
              </p>
            </div>
          </div>

          <div className="min-w-0">
            <div className="mb-5 flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-2xl border border-azure-main/25 bg-azure-main/10 text-azure-soft">
                <Smartphone size={20} />
              </span>
              <h2 className="fs-heading font-title font-semibold text-ice-strong">أندرويد</h2>
            </div>
            <ol className="flex flex-col gap-3">
              {ANDROID_STEPS.map((s, i) => (
                <li key={s.title} className="panel flex gap-3 p-4">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-azure-main/30 bg-night-900 text-[0.82rem] font-semibold text-azure-soft">
                    {i + 1}
                  </span>
                  <div className="min-w-0">
                    <h3 className="text-[0.95rem] font-medium text-ice-strong">{s.title}</h3>
                    <p className="mt-1 text-[0.88rem] leading-relaxed text-ice-dim">{s.body}</p>
                  </div>
                </li>
              ))}
            </ol>

            <div className="mt-5 flex items-start gap-2.5 rounded-xl border border-white/8 bg-white/[0.03] px-4 py-3">
              <HelpCircle size={16} className="mt-0.5 shrink-0 text-neon-main" />
              <p className="text-[0.83rem] leading-relaxed text-ice-dim">
                إذا رفض الجهاز التثبيت، تأكد إن مساحة التخزين كافية وإن الملف نزل كامل (مو ناقص).
              </p>
            </div>
          </div>
        </div>

        <div className="container-fluid mt-12">
          <h2 className="fs-heading font-title font-semibold text-ice-strong">حل المشاكل</h2>
          <div className="mt-5 grid gap-3 md:grid-cols-2">
            {FAQ.map((f) => (
              <div key={f.q} className="panel p-5">
                <h3 className="text-[0.96rem] font-medium text-ice-strong">{f.q}</h3>
                <p className="mt-2 text-[0.89rem] leading-relaxed text-ice-dim">{f.a}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="container-fluid mt-10">
          <div className="panel flex flex-col items-center justify-between gap-4 p-6 text-center sm:flex-row sm:text-right">
            <p className="text-[0.93rem] text-ice-main">ما زال عندك مشكلة؟ فريق الدعم في الديسكورد يرد عليك.</p>
            <a
              href={SITE.socials.discord}
              target="_blank"
              rel="noreferrer noopener"
              className="btn btn-accent shrink-0"
            >
              اطلب مساعدة
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
