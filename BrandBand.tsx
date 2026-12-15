import { DiscordIcon } from './BrandIcons';
import { SITE } from '../data/apps';
import Reveal from './Reveal';

export default function BrandBand() {
  return (
    <section className="relative overflow-hidden" style={{ paddingInline: 'var(--section-px)' }}>
      <div className="container-fluid py-[clamp(1.5rem,4vw,2.5rem)]">
        <Reveal>
          <div className="relative overflow-hidden rounded-[1.6rem] border border-neon-main/20 bg-night-950 shadow-[0_30px_80px_-45px_rgba(47,123,255,0.75)]">
            <div
              className="absolute inset-0"
              style={{
                background:
                  'radial-gradient(80% 140% at 92% 10%, rgba(47,123,255,0.28) 0%, rgba(4,6,13,0) 60%), radial-gradient(60% 120% at 5% 90%, rgba(47,123,255,0.16) 0%, rgba(4,6,13,0) 65%)',
              }}
            />
            <img
              src={SITE.logo}
              alt=""
              aria-hidden="true"
              className="animate-float-slow pointer-events-none absolute top-1/2 left-6 hidden h-[180px] w-[180px] -translate-y-1/2 rounded-[2rem] border border-white/10 object-cover opacity-[0.2] blur-[1px] sm:block"
            />
            <div className="relative z-10 flex flex-col items-start gap-4 p-[clamp(1.25rem,4vw,2.5rem)] sm:flex-row sm:items-center sm:justify-between">
              <div className="min-w-0">
                <div className="text-[0.7rem] tracking-[0.3em] text-neon-main">ROMEO FAMILY</div>
                <h2 className="fs-heading mt-2 font-title text-ice-strong">
                  مجتمع واحد. <span className="text-gradient">أدوات كثيرة.</span>
                </h2>
                <p className="mt-2 max-w-md text-[0.9rem] text-ice-main/80">
                  كل تحديث وكل تطبيق جديد ينزل أول بأول — خلّك أول من يعرف.
                </p>
              </div>
              <a
                href={SITE.socials.discord}
                target="_blank"
                rel="noreferrer noopener"
                className="btn btn-accent shrink-0"
              >
                <DiscordIcon size={17} />
                دخول الديسكورد
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
