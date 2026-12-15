import { ShieldCheck, Zap, RefreshCw, Headphones, Apple, Smartphone } from 'lucide-react';
import { APPS, SITE } from '../data/apps';
import Reveal from './Reveal';
import { DiscordIcon } from './BrandIcons';

const TILES = [
  { Icon: ShieldCheck, title: 'روابط من المصدر', body: 'كل رابط من مصدره الرسمي، وبدون أي تعديل على الملفات.' },
  { Icon: Zap, title: 'تثبيت بخطوتين', body: 'تضغط تثبيت، توثّق الشهادة، وتفتح الهاك — بدون كمبيوتر.' },
  { Icon: RefreshCw, title: 'تحديث مستمر', body: 'نجدّد الروابط أول ما تتوقف، ونسجّل الحالة على كل هاك.' },
  { Icon: Headphones, title: 'دعم ديسكورد', body: 'أي مشكلة في التثبيت — فريقنا موجود في السيرفر 24/7.' },
];

export default function TrustSection() {
  return (
    <section className="section-wrap">
      <div
        className="pointer-events-none absolute inset-0"
        style={{ background: 'radial-gradient(30% 45% at 96% 20%, rgba(76,217,255,0.14) 0%, rgba(4,6,13,0) 70%)' }}
      />
      <div className="container-fluid relative z-10">
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="min-w-0">
              <span className="eyebrow">
                <ShieldCheck size={14} />
                ليش روميو
              </span>
              <h2 className="fs-display mt-3 font-title text-ice-strong">مو مجرد روابط — نظام كامل</h2>
              <p className="mt-3 max-w-xl text-ice-dim">
                نختبر الروابط، نحدّد الحالة، ونتابع معك لين يشتغل الهاك على جهازك.
              </p>
            </div>
            <a
              href={SITE.socials.discordServer}
              target="_blank"
              rel="noreferrer noopener"
              className="btn btn-outline"
            >
              <DiscordIcon size={17} />
              سيرفر الدعم
            </a>
          </div>
        </Reveal>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {TILES.map(({ Icon, title, body }, i) => (
            <Reveal key={title} delay={i * 0.06}>
              <div className="glass-card h-full p-5">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-neon-main/25 bg-neon-main/10 text-neon-main">
                  <Icon size={20} />
                </span>
                <h3 className="mt-4 text-[1rem] font-title font-semibold text-ice-strong">{title}</h3>
                <p className="mt-1.5 text-[0.86rem] leading-relaxed text-ice-dim">{body}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.15}>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {APPS.map((app) => (
              <div
                key={app.slug}
                className="flex items-center justify-between gap-3 rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3"
              >
                <span className="flex min-w-0 items-center gap-2.5 text-[0.9rem] text-ice-main">
                  {app.platform === 'ios' ? (
                    <Apple size={16} className="shrink-0 text-ice-dim" />
                  ) : (
                    <Smartphone size={16} className="shrink-0 text-ice-dim" />
                  )}
                  <span className="truncate">{app.name}</span>
                </span>
                <span className="status-live">{app.statusLabel ?? 'يعمل'}</span>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
