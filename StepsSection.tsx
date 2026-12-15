import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Apple, Smartphone, AlertCircle } from 'lucide-react';
import { ANDROID_STEPS, IOS_STEPS } from '../data/apps';

const TABS = [
  { id: 'ios', label: 'آيفون / آيباد', icon: Apple, steps: IOS_STEPS },
  { id: 'android', label: 'أندرويد', icon: Smartphone, steps: ANDROID_STEPS },
] as const;

export default function StepsSection() {
  const [active, setActive] = useState<'ios' | 'android'>('ios');
  const current = TABS.find((t) => t.id === active)!;

  return (
    <section id="how" className="section-wrap">
      <div className="container-fluid">
        <div className="mx-auto max-w-2xl text-center">
          <span className="eyebrow justify-center">طريقة التثبيت</span>
          <h2 className="fs-display mt-3 font-title text-ice-strong">تثبيت بخطوات واضحة</h2>
          <p className="mt-3 text-ice-dim">اختر جهازك واتبع الخطوات بالترتيب — ما تحتاج كمبيوتر ولا برامج إضافية.</p>
        </div>

        <div className="mt-8 flex justify-center">
          <div className="inline-flex gap-1 rounded-full border border-white/10 bg-white/5 p-1">
            {TABS.map((t) => {
              const on = t.id === active;
              return (
                <button
                  key={t.id}
                  onClick={() => setActive(t.id)}
                  className={`relative flex items-center gap-2 rounded-full px-4 py-2 text-[0.9rem] transition-colors ${
                    on ? 'text-night-950' : 'text-ice-main hover:text-ice-strong'
                  }`}
                >
                  {on && (
                    <motion.span
                      layoutId="step-tab"
                      className="absolute inset-0 rounded-full"
                      style={{ background: 'var(--gradient-accent)' }}
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    />
                  )}
                  <t.icon size={15} className="relative z-10" />
                  <span className="relative z-10 font-medium">{t.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.ol
            key={active}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="mx-auto mt-9 grid max-w-5xl gap-4 sm:grid-cols-2"
          >
            {current.steps.map((s, i) => (
              <li key={s.title} className="glass-card flex gap-4 p-[clamp(1rem,2vw,1.35rem)]">
                <span
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-[0.95rem] font-semibold text-night-950"
                  style={{ background: 'var(--gradient-accent)' }}
                >
                  {i + 1}
                </span>
                <div className="min-w-0">
                  <h3 className="text-[1rem] font-semibold text-ice-strong">{s.title}</h3>
                  <p className="mt-1.5 text-[0.9rem] leading-relaxed text-ice-dim">{s.body}</p>
                </div>
              </li>
            ))}
          </motion.ol>
        </AnimatePresence>

        <div className="mx-auto mt-6 flex max-w-5xl items-start gap-3 rounded-2xl border border-white/10 bg-white/[0.03] p-4 text-[0.86rem] text-ice-dim">
          <AlertCircle size={17} className="mt-0.5 shrink-0 text-neon-main" />
          <p>
            الملفات من مصادرها الرسمية بدون تعديل. استخدم حساب ثانوي عند تجربة أي أداة خارج المتجر الرسمي.
          </p>
        </div>
      </div>
    </section>
  );
}
