import { useEffect, useState } from 'react';
import { DiscordIcon } from './BrandIcons';
import { SITE } from '../data/apps';

const STORAGE_KEY = 'romeo_welcome_v2';
export const OPEN_WELCOME_EVENT = 'romeo:open-welcome';

export default function WelcomeModal() {
  const [open, setOpen] = useState(false);
  const [step, setStep] = useState<1 | 2>(1);
  const [closing, setClosing] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    let seen = false;
    try {
      seen = localStorage.getItem(STORAGE_KEY) === '1';
    } catch {
      seen = false;
    }
    const t = window.setTimeout(() => {
      if (!seen) setOpen(true);
    }, 600);
    const onOpen = () => {
      setStep(1);
      setClosing(false);
      setOpen(true);
    };
    window.addEventListener(OPEN_WELCOME_EVENT, onOpen);
    return () => {
      window.clearTimeout(t);
      window.removeEventListener(OPEN_WELCOME_EVENT, onOpen);
    };
  }, []);

  useEffect(() => {
    if (open) {
      const t = window.setTimeout(() => setMounted(true), 30);
      document.body.style.overflow = 'hidden';
      return () => {
        window.clearTimeout(t);
        document.body.style.overflow = '';
      };
    }
    setMounted(false);
    document.body.style.overflow = '';
    return undefined;
  }, [open]);

  const finish = () => {
    setClosing(true);
    try {
      localStorage.setItem(STORAGE_KEY, '1');
    } catch {
      /* ignore */
    }
    window.setTimeout(() => {
      setOpen(false);
      setClosing(false);
      if (window.location.hash && window.location.hash !== '#/') {
        window.location.hash = '#/';
      }
    }, 320);
  };

  if (!open) return null;

  return (
    <div className="welcome-layer" role="dialog" aria-modal="true" aria-label="ترحيب">
      <div className={`welcome-backdrop ${mounted && !closing ? 'is-in' : ''}`} onClick={finish} />

      <div className={`welcome-box ${mounted && !closing ? 'is-in' : ''}`}>
        <div className="welcome-glow" aria-hidden="true" />
        <div className="welcome-ring" aria-hidden="true" />

        <div className="welcome-inner">
          {step === 1 ? (
            <>
              <div className="welcome-emblem">
                <img src={SITE.logo} alt="ROMEO" width={72} height={72} />
                <span className="welcome-emblem-pulse" aria-hidden="true" />
              </div>

              <div className="welcome-kicker">ROMEO HACK</div>
              <h2 className="welcome-title">أهلًا وسهلًا فيك 👋</h2>

              <p className="welcome-text">
                أهلًا وسهلًا بك في موقع <span className="welcome-hl">روميو هاك</span> — الموقع يوفّر لك هاكات
                آيفون وهاكات أندرويد. للاستفسار يرجى الدخول إلى سيرفرنا في ديسكورد.
              </p>

              <a
                href={SITE.socials.discordServer}
                target="_blank"
                rel="noreferrer noopener"
                className="welcome-discord"
              >
                <DiscordIcon size={20} />
                ادخل سيرفر الديسكورد
              </a>

              <button type="button" onClick={() => setStep(2)} className="welcome-done">
                تم
              </button>

              <div className="welcome-dots" aria-hidden="true">
                <span className="is-active" />
                <span />
              </div>
            </>
          ) : (
            <>
              <div className="welcome-emblem welcome-emblem-alt">
                <span className="welcome-warn">!</span>
              </div>

              <div className="welcome-kicker">تنبيه مهم</div>
              <h2 className="welcome-title">قبل ما تكمّل</h2>

              <p className="welcome-text">
                ما لنا علاقة بأي شيء يصير لك مع الهاك، وشكرًا 🙏
              </p>

              <div className="welcome-note">
                كل الملفات والروابط من مصادرها الرسمية، والاستخدام على مسؤوليتك.
              </div>

              <button type="button" onClick={finish} className="welcome-done welcome-done-solid">
                تم
              </button>

              <div className="welcome-dots" aria-hidden="true">
                <span />
                <span className="is-active" />
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
