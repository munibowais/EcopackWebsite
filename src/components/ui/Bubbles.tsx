/**
 * Soft bubbles drifting up through a dark green panel (the staff login panel's background effect).
 * Decorative only. Place it inside a `relative isolate overflow-hidden` parent; it sits behind the
 * content. Starting heights are spread out so tall sections get bubbles all the way up.
 * Hidden when the visitor prefers reduced motion (see `.lp-float` in globals.css).
 * `inside`: the parent is already a background layer, so don't push the bubbles further back.
 */
export function Bubbles({ count = 16, tone = 'bg-lime-300/20', inside = false }: { count?: number; tone?: string; inside?: boolean }) {
  return (
    <span aria-hidden="true" className={`pointer-events-none absolute inset-0 overflow-hidden ${inside ? '' : '-z-10'}`}>
      {Array.from({ length: count }, (_, i) => {
        const size = 6 + (i % 5) * 4;
        return (
          <span
            key={i}
            className={`lp-float absolute rounded-full ${tone}`}
            style={
              {
                insetInlineStart: `${(i * 37) % 100}%`,
                bottom: `${(i * 23) % 45}%`,
                width: size,
                height: size,
                '--d': `${(i * 0.9) % 8}s`,
                '--t': `${8 + (i % 4) * 2}s`,
              } as React.CSSProperties
            }
          />
        );
      })}
    </span>
  );
}
