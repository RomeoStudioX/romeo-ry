const WORDS = ['ROMEO FAMILY', 'IOS', 'ANDROID', 'تحميل مباشر', 'بدون مدفوعات', 'شهادات محدّثة', 'ROMEO FAMILY'];

export default function Ticker() {
  const line = (
    <div className="flex shrink-0 items-center">
      {WORDS.map((w, i) => (
        <span key={`${w}-${i}`} className="flex items-center">
          <span className="px-5 text-[0.82rem] font-medium tracking-[0.22em] text-ice-dim/80">{w}</span>
          <span className="h-1 w-1 rounded-full bg-neon-main/70" />
        </span>
      ))}
    </div>
  );

  return (
    <div className="relative overflow-hidden border-y border-white/8 bg-white/[0.02] py-3">
      <div className="hidden sm:block">
        <div className="ticker-track">
          {line}
          {line}
        </div>
      </div>
      <div className="flex items-center justify-center gap-2 sm:hidden">
        {['ROMEO FAMILY', 'IOS', 'ANDROID'].map((w) => (
          <span key={w} className="text-[0.7rem] font-medium tracking-[0.18em] text-ice-dim/80">
            {w}
          </span>
        ))}
      </div>
      <div className="pointer-events-none absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-night-950 to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-night-950 to-transparent" />
    </div>
  );
}
