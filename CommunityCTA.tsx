import { ArrowLeft } from 'lucide-react';
import { DiscordIcon, YoutubeIcon, TiktokIcon } from './BrandIcons';
import { SITE } from '../data/apps';
import Reveal from './Reveal';

const CHANNELS = [
  { name: 'ديسكورد', desc: 'الدعم والشهادات والتحديثات', href: SITE.socials.discord, Icon: DiscordIcon },
  { name: 'يوتيوب', desc: 'شروحات التثبيت والاستخدام', href: SITE.socials.youtube, Icon: YoutubeIcon },
  { name: 'تيك توك', desc: 'مقاطع سريعة وتحديثات', href: SITE.socials.tiktok, Icon: TiktokIcon },
];

export default function CommunityCTA() {
  return (
    <section className="section-wrap pt-0">
      <div className="container-fluid">
        <Reveal>
          <a
            href={SITE.socials.discordServer}
            target="_blank"
            rel="noreferrer noopener"
            aria-label="ادخل سيرفر روميو في ديسكورد"
            className="community-hit glass-card !rounded-[1.8rem] overflow-hidden p-[clamp(1.4rem,3.5vw,2.6rem)]"
          >
            <div
              className="pointer-events-none absolute inset-0"
              style={{ background: 'radial-gradient(34% 60% at 26% 10%, rgba(76,217,255,0.18) 0%, rgba(4,6,13,0) 70%)' }}
            />
            <div className="shine" />
            <div className="relative z-10 flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
              <div className="min-w-0 max-w-md">
                <span className="eyebrow">
                  <DiscordIcon size={14} />
                  المجتمع
                </span>
                <h2 className="fs-heading mt-2 font-title text-ice-strong">متجمع روميو</h2>
                <p className="mt-2 text-[0.95rem] text-ice-dim">
                  اضغط هنا وادخل سيرفرنا في ديسكورد — الدعم، الشهادات، والتحديثات أول بأول.
                </p>
                <span className="mt-4 inline-flex items-center gap-2 rounded-full border border-neon-main/35 bg-neon-main/10 px-4 py-2 text-[0.86rem] font-medium text-neon-main">
                  <DiscordIcon size={16} />
                  ادخل السيرفر الآن
                  <ArrowLeft size={15} />
                </span>
              </div>

              <div className="grid w-full gap-3 sm:grid-cols-3 lg:w-auto lg:min-w-[520px]">
                {CHANNELS.map(({ name, desc, Icon }) => (
                  <span
                    key={name}
                    className="group flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.035] p-4 text-right transition-all group-hover:border-neon-main/40 sm:flex-col sm:items-start"
                  >
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-neon-main/25 bg-neon-main/10 text-neon-main">
                      <Icon size={19} />
                    </span>
                    <span className="flex min-w-0 flex-col gap-1">
                      <span className="text-[0.95rem] font-medium text-ice-strong">{name}</span>
                      <span className="text-[0.78rem] leading-snug text-ice-dim">{desc}</span>
                    </span>
                  </span>
                ))}
              </div>
            </div>
          </a>
        </Reveal>
      </div>
    </section>
  );
}
