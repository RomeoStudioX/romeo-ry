import { LayoutGrid, Download, MessageCircle, Clock, Monitor, Smartphone, Apple } from 'lucide-react';
import { APPS, PC_APPS, PC_SECTION, PC_STEPS, SITE, SOON_APPS } from '../data/apps';
import AppCard from './AppCard';
import Reveal from './Reveal';

function SoonCard({ item, index }: { item: (typeof SOON_APPS)[number]; index: number }) {
  const Icon = index % 3 === 0 ? Apple : index % 3 === 1 ? Smartphone : Monitor;

  return (
    <div className="flex h-full flex-col items-center justify-center gap-2.5 rounded-2xl border border-dashed border-white/12 bg-white/[0.015] p-[clamp(1.1rem,2.5vw,1.6rem)] text-center">
      <span className="flex h-11 w-11 items-center justify-center rounded-2xl border border-white/10 bg-white/5 text-ice-dim">
        <Icon size={19} />
      </span>
      <h3 className="text-[0.98rem] font-title font-semibold text-ice-strong">{item.name}</h3>
      <p className="text-[0.72rem] tracking-[0.14em] text-ice-dim/70">{item.nameEn}</p>
      <span className="chip chip-muted mt-1">
        <Clock size={11} />
        قريبًا
      </span>
      <p className="max-w-[16rem] text-[0.8rem] leading-relaxed text-ice-dim/85">{item.note}</p>
    </div>
  );
}

export default function AppsSection() {
  const allApps = [...APPS, ...PC_APPS];
  const showPc = PC_SECTION.enabled && PC_APPS.length > 0;

  return (
    <section id="apps" className="section-wrap">
      <div
        className="pointer-events-none absolute inset-0"
        style={{ background: 'radial-gradient(32% 40% at 2% 30%, rgba(47,123,255,0.20) 0%, rgba(4,6,13,0) 70%)' }}
      />
      <div className="container-fluid relative z-10">
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="min-w-0">
              <span className="eyebrow">
                <LayoutGrid size={14} />
                التطبيقات
              </span>
              <h2 className="fs-display mt-3 font-title text-ice-strong">اختر جهازك وحمّل</h2>
              <p className="mt-3 max-w-xl text-ice-dim">
                دلتا متوفرة للآيفون وللأندرويد وللكمبيوتر. اضغط زر التحميل مباشرة — بدون تسجيل وبدون أي رسوم.
              </p>
              <div className="mt-4 flex flex-wrap items-center gap-2 text-[0.8rem]">
                <span className="chip chip-muted">{allApps.length} تطبيق متاح</span>
                <span className="chip chip-gold">روابط مباشرة من المصدر</span>
              </div>
            </div>
          </div>
        </Reveal>

        <div className="mt-8 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {allApps.map((app, i) => (
            <Reveal key={app.slug} delay={i * 0.08}>
              <AppCard app={app} />
            </Reveal>
          ))}
        </div>

        {showPc && (
          <Reveal delay={0.12}>
            <div id="pc" className="panel mt-7 scroll-mt-24 p-[clamp(1rem,2vw,1.5rem)]">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2 text-[0.9rem] font-medium text-ice-strong">
                  <Download size={16} className="text-neon-main" />
                  خطوات التشغيل على الكمبيوتر
                </div>
                <a
                  href={SITE.socials.discord}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="btn btn-outline !px-3.5 !py-2 !text-[0.82rem]"
                >
                  <MessageCircle size={14} />
                  تبي هاك معيّن للكمبيوتر؟ اطلبه
                </a>
              </div>
              <div className="mt-4 grid gap-4 md:grid-cols-3">
                {PC_STEPS.map((s, i) => (
                  <div key={`${s.title}-${i}`} className="rounded-xl border border-white/8 bg-white/[0.03] p-3.5">
                    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-neon-main/15 text-[0.72rem] font-semibold text-neon-soft">
                      {i + 1}
                    </span>
                    <div className="mt-2 text-[0.9rem] font-medium text-ice-strong">{s.title}</div>
                    <p className="mt-1 text-[0.85rem] leading-relaxed text-ice-dim">{s.body}</p>
                  </div>
                ))}
              </div>
              <p className="mt-4 text-[0.8rem] leading-relaxed text-ice-dim/90">{PC_SECTION.note}</p>
            </div>
          </Reveal>
        )}

        {SOON_APPS.length > 0 && (
          <Reveal delay={0.16}>
            <div className="mt-8">
              <div className="flex items-center justify-center gap-2 text-[0.86rem] text-ice-dim">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-neon-main" />
                المزيد من الأدوات قريبًا
              </div>
              <div className="mt-5 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                {SOON_APPS.map((item, i) => (
                  <SoonCard key={item.slug} item={item} index={i} />
                ))}
              </div>
            </div>
          </Reveal>
        )}
      </div>
    </section>
  );
}
