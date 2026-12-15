import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, MessageCircle } from 'lucide-react';
import { FAQ } from '../data/apps';

export default function FaqSection() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="section-wrap">
      <div className="container-fluid">
        <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div className="min-w-0">
            <span className="eyebrow">
              <MessageCircle size={14} />
              الأسئلة الشائعة
            </span>
            <h2 className="fs-display mt-3 font-title font-semibold text-ice-strong">قبل ما تسأل</h2>
            <p className="mt-3 max-w-sm text-[0.95rem] leading-relaxed text-ice-dim">
              أغلب المشاكل محلولة هنا. إذا ما لقيت جوابك، الديسكورد مفتوح لك.
            </p>
          </div>

          <div className="flex min-w-0 flex-col gap-3">
            {FAQ.map((item, i) => {
              const isOpen = open === i;
              return (
                <div
                  key={item.q}
                  className={`panel overflow-hidden transition-colors ${isOpen ? '!border-neon-main/30' : ''}`}
                >
                  <button
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-right"
                    aria-expanded={isOpen}
                  >
                    <span className="text-[0.97rem] font-medium text-ice-strong">{item.q}</span>
                    <ChevronDown
                      size={18}
                      className={`shrink-0 transition-transform duration-300 ${
                        isOpen ? 'rotate-180 text-neon-main' : 'text-ice-dim'
                      }`}
                    />
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <p className="px-5 pb-5 text-[0.92rem] leading-relaxed text-ice-dim">{item.a}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
