import { useEffect, useState } from 'react';
import { Menu, X, Download } from 'lucide-react';
import { DiscordIcon } from './BrandIcons';
import { SITE } from '../data/apps';
import { go } from '../lib/router';

const LINKS = [
  { id: 'apps', label: 'التطبيقات' },
  { id: 'pc', label: 'الكمبيوتر' },
  { id: 'how', label: 'طريقة التثبيت' },
  { id: 'faq', label: 'الأسئلة' },
];

export default function Navbar({ route }: { route: string }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  const jump = (id: string) => {
    setOpen(false);
    if (route !== '/') {
      go('/');
      window.setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 120);
      return;
    }
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled ? 'border-b border-white/10 bg-night-950/85 backdrop-blur-xl' : 'border-b border-transparent'
      }`}
      style={{ paddingInline: 'var(--section-px)' }}
    >
      <div className="container-fluid flex h-[68px] items-center justify-between gap-4">
        <button onClick={() => go('/')} className="flex items-center gap-2.5" aria-label="روميو — الرئيسية">
          <img
            src={SITE.logo}
            alt="ROMEO"
            className="h-9 w-9 rounded-xl border border-white/12 object-cover"
            width={36}
            height={36}
          />
          <span className="flex flex-col items-start leading-none">
            <span className="font-title text-[1.05rem] font-semibold tracking-wide text-ice-strong">ROMEO</span>
            <span className="mt-0.5 text-[0.62rem] tracking-[0.22em] text-neon-main">FAMILY</span>
          </span>
        </button>

        <nav className="hidden items-center gap-1 lg:flex">
          {LINKS.map((l) => (
            <button
              key={l.id}
              onClick={() => jump(l.id)}
              className="rounded-full px-3.5 py-2 text-[0.92rem] text-ice-main transition-colors hover:bg-white/5 hover:text-ice-strong"
            >
              {l.label}
            </button>
          ))}
          <button
            onClick={() => go('/install')}
            className="rounded-full px-3.5 py-2 text-[0.92rem] text-ice-main transition-colors hover:bg-white/5 hover:text-ice-strong"
          >
            ثبّت الموقع
          </button>
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={SITE.socials.discord}
            target="_blank"
            rel="noreferrer noopener"
            className="btn btn-outline hidden !px-4 !py-2 !text-[0.86rem] sm:inline-flex"
          >
            <DiscordIcon size={17} />
            الديسكورد
          </a>
          <button onClick={() => go('/install')} className="btn btn-accent !px-4 !py-2 !text-[0.86rem]">
            <Download size={16} />
            <span className="hidden sm:inline">ثبّت كتطبيق</span>
          </button>
          <button
            onClick={() => setOpen((v) => !v)}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 lg:hidden"
            aria-label="القائمة"
            aria-expanded={open}
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {open && (
        <div className="lg:hidden" style={{ paddingInline: 'var(--section-px)' }}>
          <div className="container-fluid pb-5">
            <div className="panel mt-1 flex flex-col p-2">
              {LINKS.map((l) => (
                <button
                  key={l.id}
                  onClick={() => jump(l.id)}
                  className="rounded-xl px-4 py-3 text-right text-[0.95rem] text-ice-main hover:bg-white/5"
                >
                  {l.label}
                </button>
              ))}
              <button
                onClick={() => {
                  setOpen(false);
                  go('/install');
                }}
                className="rounded-xl px-4 py-3 text-right text-[0.95rem] text-ice-main hover:bg-white/5"
              >
                ثبّت الموقع كتطبيق
              </button>
              <a
                href={SITE.socials.discord}
                target="_blank"
                rel="noreferrer noopener"
                className="mt-1 flex items-center gap-2 rounded-xl bg-white/5 px-4 py-3 text-[0.95rem] text-neon-main"
              >
                <DiscordIcon size={17} /> انضم للديسكورد
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
