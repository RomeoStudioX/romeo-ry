import { DiscordIcon, YoutubeIcon, TiktokIcon } from './BrandIcons';
import { SITE, APPS } from '../data/apps';
import { go } from '../lib/router';
import { OPEN_WELCOME_EVENT } from './WelcomeModal';

export default function Footer() {
  return (
    <footer className="relative border-t border-white/8 bg-night-950/70" style={{ paddingInline: 'var(--section-px)' }}>
      <div className="container-fluid py-10">
        <div className="grid gap-8 md:grid-cols-[1.4fr_1fr_1fr]">
          <div className="min-w-0">
            <div className="flex items-center gap-2.5">
              <img
                src={SITE.logo}
                alt="ROMEO"
                className="h-10 w-10 rounded-xl border border-white/12 object-cover"
                width={40}
                height={40}
              />
              <div className="leading-tight">
                <div className="font-title text-[1.05rem] font-semibold text-ice-strong">ROMEO</div>
                <div className="text-[0.62rem] tracking-[0.22em] text-neon-main">FAMILY</div>
              </div>
            </div>
            <p className="mt-4 max-w-xs text-[0.88rem] leading-relaxed text-ice-dim">
              {SITE.tagline} روابط مباشرة من المصدر، وشرح تثبيت واضح لكل جهاز.
            </p>
          </div>

          <div className="min-w-0">
            <h3 className="text-[0.85rem] font-medium tracking-wide text-ice-strong">التطبيقات</h3>
            <ul className="mt-3 space-y-2 text-[0.88rem] text-ice-dim">
              {APPS.map((a) => (
                <li key={a.slug}>
                  <button onClick={() => go(`/app/${a.slug}`)} className="transition-colors hover:text-neon-main">
                    {a.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="min-w-0">
            <h3 className="text-[0.85rem] font-medium tracking-wide text-ice-strong">روابط</h3>
            <ul className="mt-3 space-y-2 text-[0.88rem] text-ice-dim">
              <li>
                <button onClick={() => go('/install')} className="transition-colors hover:text-neon-main">
                  ثبّت الموقع كتطبيق
                </button>
              </li>
              <li>
                <button onClick={() => go('/guide')} className="transition-colors hover:text-neon-main">
                  دليل التثبيت
                </button>
              </li>
              <li>
                <button
                  onClick={() => window.dispatchEvent(new Event(OPEN_WELCOME_EVENT))}
                  className="transition-colors hover:text-neon-main"
                >
                  معلومات الموقع
                </button>
              </li>
            </ul>

            <div className="mt-4 flex items-center gap-2">
              <a
                href={SITE.socials.discord}
                target="_blank"
                rel="noreferrer noopener"
                aria-label="ديسكورد"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/5 text-ice-main transition-colors hover:border-neon-main/40 hover:text-neon-main"
              >
                <DiscordIcon size={16} />
              </a>
              <a
                href={SITE.socials.youtube}
                target="_blank"
                rel="noreferrer noopener"
                aria-label="يوتيوب"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/5 text-ice-main transition-colors hover:border-neon-main/40 hover:text-neon-main"
              >
                <YoutubeIcon size={16} />
              </a>
              <a
                href={SITE.socials.tiktok}
                target="_blank"
                rel="noreferrer noopener"
                aria-label="تيك توك"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/5 text-ice-main transition-colors hover:border-neon-main/40 hover:text-neon-main"
              >
                <TiktokIcon size={16} />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-3 border-t border-white/8 pt-6 text-[0.8rem] text-ice-dim sm:flex-row">
          <span>© {SITE.year} {SITE.brand}. جميع الحقوق محفوظة.</span>
          <span>الموقع للاستخدام الشخصي، والملفات ملك لأصحابها.</span>
        </div>
      </div>
    </footer>
  );
}
