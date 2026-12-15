import { Download, ArrowRight, Check, ShieldCheck } from 'lucide-react';
import type { AppItem } from '../data/apps';
import { go } from '../lib/router';
import AppVisual from './AppVisual';

export default function AppCard({ app }: { app: AppItem }) {
  const isIos = app.platform === 'ios';

  return (
    <article className="glass-card group flex flex-col">
      <AppVisual app={app} />

      <div className="flex flex-1 flex-col p-[clamp(1rem,2vw,1.4rem)]">
        <h3 className="text-[1.02rem] font-title font-semibold text-ice-strong">{app.name}</h3>
        <p className="mt-1.5 text-[0.95rem] leading-relaxed text-ice-main">{app.tagline}</p>

        <ul className="mt-4 space-y-2">
          {app.features.slice(0, 3).map((f) => (
            <li key={f} className="flex items-start gap-2 text-[0.89rem] text-ice-dim">
              <Check size={15} className="mt-1 shrink-0 text-neon-main" />
              <span>{f}</span>
            </li>
          ))}
        </ul>

        <div className="mt-4 flex flex-wrap items-center gap-2 text-[0.78rem] text-ice-dim">
          {app.working && <span className="status-live">{app.statusLabel ?? 'يعمل'}</span>}
          <span className="chip chip-muted">{app.version}</span>
          {app.requirements && <span className="chip chip-muted">{app.requirements}</span>}
        </div>

        <div className="mt-5 flex flex-wrap items-center gap-2 pt-1">
          <a
            href={app.installUrl}
            target={app.installKind === 'itms' ? undefined : '_blank'}
            rel="noreferrer noopener"
            className={`btn ${isIos ? 'btn-accent' : 'btn-primary'} flex-1 !px-4 !py-2.5 !text-[0.9rem]`}
          >
            <Download size={16} />
            {app.installLabel ?? 'تحميل'}
          </a>
          <button
            onClick={() => go(`/app/${app.slug}`)}
            className="btn btn-outline !px-4 !py-2.5 !text-[0.9rem]"
          >
            التفاصيل
            <ArrowRight size={15} />
          </button>
        </div>

        {app.guaranteedUrl && (
          <a
            href={app.guaranteedUrl}
            target="_blank"
            rel="noreferrer noopener"
            className="btn btn-guarantee mt-3 w-full !px-4 !py-2.5 !text-[0.9rem]"
          >
            <ShieldCheck size={16} />
            {app.guaranteedLabel ?? 'تثبيت بضمانه'}
          </a>
        )}

        {app.directUrl && (
          <a
            href={app.directUrl}
            target="_blank"
            rel="noreferrer noopener"
            className="mt-3 flex items-center justify-center gap-1.5 text-center text-[0.8rem] text-ice-dim underline decoration-white/20 underline-offset-4 transition-colors hover:text-neon-main"
          >
            {app.directLabel ?? 'رابط مباشر'}
          </a>
        )}

        {app.mirrorUrl && (
          <a
            href={app.mirrorUrl}
            target="_blank"
            rel="noreferrer noopener"
            className="mt-3 text-center text-[0.8rem] text-ice-dim underline decoration-white/20 underline-offset-4 transition-colors hover:text-neon-main"
          >
            {app.mirrorLabel ?? 'رابط احتياطي'}
          </a>
        )}
      </div>
    </article>
  );
}
