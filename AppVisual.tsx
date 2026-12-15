import { Apple, Smartphone, BadgeCheck, Monitor } from 'lucide-react';
import type { AppItem } from '../data/apps';
import { SITE } from '../data/apps';

export default function AppVisual({ app, aspect = '16 / 9' }: { app: AppItem; aspect?: string }) {
  const isIos = app.platform === 'ios';
  const isPc = app.platform === 'pc';

  return (
    <div className="relative overflow-hidden" style={{ aspectRatio: aspect }}>
      <img
        src={SITE.banner}
        alt=""
        aria-hidden="true"
        className="absolute inset-0 h-full w-full object-cover object-center opacity-25 blur-[2px]"
      />
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(90% 120% at 50% 0%, rgba(47,123,255,0.55) 0%, rgba(4,6,13,0.6) 55%, rgba(4,6,13,0.92) 100%)',
        }}
      />
      <div className="shine" />

      <div className="absolute inset-0 flex flex-col items-center justify-center gap-3">
        <div className="relative">
          <img
            src={SITE.logo}
            alt={app.name}
            className="relative h-[54px] w-[54px] rounded-2xl border border-white/20 object-cover shadow-[0_0_26px_-2px_rgba(47,123,255,0.55),0_18px_40px_-18px_rgba(0,0,0,0.9)]"
            width={54}
            height={54}
            loading="lazy"
          />
        </div>
        <div className="text-center leading-tight">
          <div className="text-[0.78rem] tracking-[0.28em] text-neon-main">ROMEO FAMILY</div>
          <div className="mt-1 text-[0.86rem] text-ice-main/90">{isPc ? 'PC Edition' : isIos ? 'iOS Edition' : 'Android Edition'}</div>
        </div>
      </div>

      <div className="absolute top-3 left-3 flex items-center gap-1.5 rounded-full border border-white/20 bg-night-950/60 px-2.5 py-1 text-[0.72rem] text-ice-main backdrop-blur-md">
        {isPc ? <Monitor size={12} /> : isIos ? <Apple size={12} /> : <Smartphone size={12} />}
        {isPc ? 'PC' : isIos ? 'iOS' : 'Android'}
      </div>

      {app.badge && (
        <div className="absolute top-3 right-3 flex items-center gap-1.5 rounded-full border border-neon-main/40 bg-neutral-950/60 px-2.5 py-1 text-[0.72rem] text-neon-soft backdrop-blur-md">
          <BadgeCheck size={12} />
          {app.badge}
        </div>
      )}
    </div>
  );
}
