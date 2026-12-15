import { ArrowLeft, ShieldCheck, Zap, Gift } from 'lucide-react';
import { DiscordIcon } from './BrandIcons';
import { SITE } from '../data/apps';

function scrollTo(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

export default function Hero() {
  return (
    <section
      className="relative overflow-hidden"
      style={{ paddingInline: 'var(--section-px)', background: 'var(--gradient-hero)' }}
    >
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(38% 42% at 88% 12%, rgba(47,123,255,0.30) 0%, rgba(4,6,13,0) 70%), radial-gradient(30% 34% at 6% 96%, rgba(76,217,255,0.18) 0%, rgba(4,6,13,0) 70%)',
        }}
      />

      <div className="container-fluid relative z-10 grid items-center gap-10 py-[clamp(2.25rem,6vw,4.5rem)] lg:grid-cols-[1.02fr_0.98fr] lg:gap-14">
        <div className="min-w-0">
          <span className="chip chip-gold !py-1.5">
            <span className="h-2 w-2 rounded-full bg-neon-main shadow-[0_0_0_3px_rgba(76,217,255,0.22)]" />
            {SITE.brand} · تحميل مجاني
          </span>

          <h1 className="fs-hero mt-5 font-title font-semibold text-ice-strong">
            كل أدواتك،
            <br />
            <span className="accent-text">في مكان واحد.</span>
          </h1>

          <p className="mt-5 max-w-xl text-[1.02rem] leading-relaxed text-ice-main">
            تطبيقات الآيفون والأندرويد اللي تحتاجها — روابط مباشرة، شرح تثبيت واضح بخطوات، وبدون أي مدفوعات.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <button onClick={() => scrollTo('apps')} className="btn btn-accent">
              تحميل دلتا الآن
              <ArrowLeft size={17} />
            </button>
            <a href={SITE.socials.discord} target="_blank" rel="noreferrer noopener" className="btn btn-outline">
              <DiscordIcon size={17} />
              انضم للديسكورد
            </a>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 text-[0.88rem] text-ice-dim">
            <span className="inline-flex items-center gap-2">
              <ShieldCheck size={16} className="text-neon-main" /> روابط محدّثة
            </span>
            <span className="inline-flex items-center gap-2">
              <Zap size={16} className="text-azure-soft" /> تثبيت بخطوتين
            </span>
            <span className="inline-flex items-center gap-2">
              <Gift size={16} className="text-neon-soft" /> مجاني 100%
            </span>
          </div>
        </div>

        <div className="relative min-w-0">
          <div className="relative animate-float-slow">
            <div className="relative overflow-hidden rounded-[1.8rem] border border-white/12 shadow-[0_40px_100px_-40px_rgba(0,0,0,0.95)]">
              <img
                src={SITE.banner}
                alt="ROMEO FAMILY"
                className="hero-banner w-full object-cover"
                loading="eager"
              />
              <div className="shine" />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-night-950/70 via-transparent to-transparent" />
            </div>

            <a
              href={SITE.socials.discordServer}
              target="_blank"
              rel="noreferrer noopener"
              aria-label="ادخل سيرفر روميو في ديسكورد"
              className="group absolute bottom-3 right-3 flex items-center gap-3 rounded-2xl border border-white/12 bg-night-900/90 px-3 py-2.5 shadow-2xl backdrop-blur-md transition-colors hover:border-neon-main/50 sm:-bottom-6 sm:-right-3"
            >
              <img
                src={SITE.logo}
                alt=""
                className="hidden h-11 w-11 rounded-xl border border-white/15 object-cover sm:block"
                width={44}
                height={44}
              />
              <div className="leading-tight">
                <div className="text-[0.72rem] tracking-[0.16em] text-neon-main">ROMEO FAMILY</div>
                <div className="text-[0.9rem] font-medium text-ice-strong transition-colors group-hover:text-neon-main">
                  متجمع روميو
                </div>
              </div>
              <ArrowLeft size={15} className="text-neon-main" />
            </a>
          </div>

          <div className="pointer-events-none absolute -top-4 -left-3 hidden rounded-2xl border border-white/12 bg-night-900/90 px-4 py-2.5 shadow-xl backdrop-blur-md sm:block">
            <div className="flex items-center gap-2 text-[0.82rem] text-ice-main">
              <span className="h-2 w-2 rounded-full bg-neon-main shadow-[0_0_0_3px_rgba(76,217,255,0.22)]" />
              الروابط تعمل الآن
            </div>
          </div>
        </div>
      </div>

      <div className="relative z-10">
        <div className="hairline" />
      </div>
    </section>
  );
}
