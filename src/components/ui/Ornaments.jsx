/** Decorative haveli motifs. All exports are inert for assistive technology. */

export function KhatambandLattice({ className = '' }) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 khatamband ${className}`}
    />
  );
}

export function SaffronRule({ className = '' }) {
  return <div aria-hidden="true" className={`h-px w-full bg-saffron/70 ${className}`} />;
}

export function ChinarDivider({ className = '' }) {
  return (
    <img
      src="/ornaments/chinar-paisley.svg"
      alt=""
      aria-hidden="true"
      width="1200"
      height="120"
      loading="lazy"
      decoding="async"
      className={`h-12 w-full max-w-[560px] object-contain ${className}`}
    />
  );
}

const WISPS = [
  { left: '16%', bottom: '6%', width: 110, height: 170, duration: '11s', delay: '0s', drift: '22px', peak: 0.5 },
  { left: '38%', bottom: '2%', width: 140, height: 200, duration: '14s', delay: '2.4s', drift: '-18px', peak: 0.38 },
  { left: '58%', bottom: '8%', width: 90, height: 150, duration: '9s', delay: '1.2s', drift: '14px', peak: 0.55 },
  { left: '76%', bottom: '4%', width: 120, height: 185, duration: '12.5s', delay: '3.6s', drift: '-24px', peak: 0.42 },
];

export function Steam({ className = '' }) {
  return (
    <div aria-hidden="true" className={`pointer-events-none absolute inset-0 ${className}`}>
      {WISPS.map((wisp) => (
        <span
          key={wisp.left}
          className="steam-wisp"
          style={{
            left: wisp.left,
            bottom: wisp.bottom,
            width: `${wisp.width}px`,
            height: `${wisp.height}px`,
            '--steam-duration': wisp.duration,
            '--steam-delay': wisp.delay,
            '--steam-drift': wisp.drift,
            '--steam-peak': wisp.peak,
          }}
        />
      ))}
    </div>
  );
}
