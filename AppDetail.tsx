import { ArrowRight, Download, ShieldCheck, Layers, ExternalLink, Apple, Smartphone, Monitor } from 'lucide-react';
import { APPS, ANDROID_STEPS, IOS_STEPS, PC_APPS, PC_STEPS } from '../data/apps';
import { go } from '../lib/router';
import AppCard from '../components/AppCard';
import AppVisual from '../components/AppVisual';
import Reveal from '../components/Reveal';

export default function AppDetail({ slug }: { slug: string }) {
  const ALL_APPS = [...APPS, ...PC_APPS];
  const app = ALL_APPS.find((a) => a.slug === slug);

  if (!app) {
    return (
      <section className="section-wrap">
        <div className="container-fluid text-center">
          <h1 className="fs-heading font-title text-ice-strong">ما لقينا هالتطبيق</h1>
          <p className="mt-3 text-ice-dim">يمكن الرابط قديم أو التطبيق انشال.</p>
          <button onClick={() => go('/')} className="btn btn-accent mt-6">
            رجع للرئيسية
          </button>
        </div>
      </section>
    );
  }

  const isIos = app.platform === 'ios';
  const isPc = app.platform === 'pc';
  const steps = isPc ? PC_STEPS : isIos ? IOS_STEPS : ANDROID_STEPS;
  const related = ALL_APPS.filter((a) => a.slug !== app.slug);

  return (
    <>
      <section
        className="relative overflow-hidden"
        style={{ background: 'var(--gradient-hero)', paddingInline: 'var(--section-px)' }}
      >
        <div
          className="pointer-events-none absolute inset-0"
          style={{ background: 'radial-gradient(36% 40% at 6% 6%, rgba(47,123,255,0.26) 0%, rgba(4,6,13,0) 70%)' }}
        />
        <div className="container-fluid relative z-10 py-[clamp(1.75rem,4vw,3rem)]">
          <button
            onClick={() => go('/')}
            className="inline-flex items-center gap-1.5 text-[0.86rem] text-ice-dim transition-colors hover:text-neon-main"
          >
            <ArrowRight size={15} />
            رجع لكل التطبيقات
          </button>

          <div className="mt-6 grid gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <span className="chip chip-violet">
                  {isPc ? <Monitor size={13} /> : isIos ? <Apple size={13} /> : <Smartphone size={13} />}
                  {isPc ? 'Windows' : isIos ? 'iOS' : 'Android'}
                </span>
                {app.status === 'live' && <span className="chip chip-gold">متاح الآن</span>}
                {app.working && <span className="status-live">{app.statusLabel ?? 'يعمل'}</span>}
              </div>

              <h1 className="fs-display mt-4 font-title font-semibold text-ice-strong">{app.name}</h1>
              <p className="mt-1 text-[0.9rem] tracking-wide text-neon-main/90">{app.nameEn}</p>
              <p className="mt-4 max-w-xl text-[1rem] leading-relaxed text-ice-main">{app.description}</p>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <a
                  href={app.installUrl}
                  target={app.installKind === 'itms' ? undefined : '_blank'}
                  rel="noreferrer noopener"
                  className={`btn ${isIos ? 'btn-accent' : 'btn-primary'}`}
                >
                  <Download size={17} />
                  {app.installLabel ?? 'تحميل'}
                </a>
                {app.mirrorUrl && (
                  <a href={app.mirrorUrl} target="_blank" rel="noreferrer noopener" className="btn btn-outline">
                    <ExternalLink size={16} />
                    {app.mirrorLabel ?? 'رابط احتياطي'}
                  </a>
                )}
                {app.directUrl && (
                  <a href={app.directUrl} target="_blank" rel="noreferrer noopener" className="btn btn-outline">
                    <Download size={16} />
                    {app.directLabel ?? 'رابط مباشر'}
                  </a>
                )}
                {app.guaranteedUrl && (
                  <a
                    href={app.guaranteedUrl}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="btn btn-guarantee"
                  >
                    <ShieldCheck size={16} />
                    {app.guaranteedLabel ?? 'تثبيت بضمانه'}
                  </a>
                )}
              </div>

              {app.guaranteedUrl && app.guaranteedNote && (
                <p className="mt-3 flex items-center gap-1.5 text-[0.8rem] text-ice-dim">
                  <ShieldCheck size={13} className="text-neon-main" />
                  {app.guaranteedNote}
                </p>
              )}

              <div className="mt-6 flex flex-wrap gap-2 text-[0.8rem]">
                <span className="chip chip-muted">الإصدار: {app.version}</span>
                <span className="chip chip-muted">{app.requirements}</span>
                <span className="chip chip-muted">{app.updated}</span>
              </div>
            </div>

            <div className="relative min-w-0">
              <div className="relative overflow-hidden rounded-[1.6rem] border border-white/12 shadow-[0_36px_90px_-40px_rgba(0,0,0,0.95)]">
                <AppVisual app={app} aspect="16 / 10" />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-wrap">
        <div className="container-fluid grid gap-10 lg:grid-cols-2 lg:gap-14">
          <Reveal>
            <div>
              <span className="eyebrow">
                <Layers size={14} />
                المميزات
              </span>
              <h2 className="fs-heading mt-3 font-title text-ice-strong">وش يقدم لك</h2>
              <ul className="mt-5 space-y-3">
                {app.features.map((f) => (
                  <li key={f} className="flex items-start gap-3 text-[0.95rem] text-ice-main">
                    <ShieldCheck size={17} className="mt-0.5 shrink-0 text-neon-main" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="panel p-[clamp(1.1rem,2.4vw,1.6rem)]">
              <h2 className="fs-subheading font-title text-ice-strong">خطوات التثبيت</h2>
              <ol className="mt-4 space-y-4">
                {steps.map((s, i) => (
                  <li key={s.title} className="flex gap-3">
                    <span
                      className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-[0.85rem] font-semibold text-night-950"
                      style={{ background: 'var(--gradient-accent)' }}
                    >
                      {i + 1}
                    </span>
                    <div className="min-w-0">
                      <h3 className="text-[0.95rem] font-medium text-ice-strong">{s.title}</h3>
                      <p className="mt-1 text-[0.88rem] leading-relaxed text-ice-dim">{s.body}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </Reveal>
        </div>
      </section>

      {related.length > 0 && (
        <section className="section-wrap pt-0">
          <div className="container-fluid">
            <h2 className="fs-heading font-title text-ice-strong">النسخة الثانية</h2>
            <div className={`mt-6 grid gap-5 ${related.length === 1 ? 'md:max-w-[620px]' : 'md:grid-cols-2'}`}>
              {related.map((a) => (
                <AppCard key={a.slug} app={a} />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
