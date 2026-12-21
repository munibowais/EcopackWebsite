'use client';

import { useRef, useState } from 'react';
import { Icon } from '@/components/Icon';

type Clip = { src: string; poster: string; title: string; caption: string };

/**
 * One large player with the clips listed below it as numbered steps. Clips always play without sound
 * (factory clips are loud), so there are no native controls. When a clip ends the next one starts.
 * The stage is filled with a blurred copy of the clip's poster, so upright and wide clips both sit whole
 * on the same stage without black bars. Nothing downloads until played.
 */
export function VideoShowcase({ clips, labels }: { clips: Clip[]; labels: { play: string; pause: string; full: string; step: string } }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [autoplay, setAutoplay] = useState(false);
  const clip = clips[active] ?? clips[0];
  if (!clip) return null;

  const toggle = () => {
    const v = ref.current;
    if (!v) return;
    v.muted = true;
    if (v.paused) void v.play();
    else v.pause();
  };

  const choose = (i: number) => {
    if (i === active) return toggle();
    setAutoplay(true);
    setProgress(0);
    setActive(i);
  };

  return (
    <div>
      <div className="group relative isolate aspect-video overflow-hidden rounded-3xl bg-brand-800 shadow-2xl shadow-brand-900/25 ring-1 ring-brand-900/10">
        {/* eslint-disable-next-line @next/next/no-img-element -- decorative blurred backdrop of the poster */}
        <img key={`bg-${active}`} src={clip.poster} alt="" aria-hidden="true" className="vs-fade absolute inset-0 -z-10 size-full scale-125 object-cover opacity-80 blur-2xl" />
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-brand-900/25" />

        <video
          key={clip.src}
          ref={ref}
          src={clip.src}
          poster={clip.poster}
          muted
          playsInline
          preload="none"
          disablePictureInPicture
          autoPlay={autoplay}
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
          onEnded={() => choose((active + 1) % clips.length)}
          onTimeUpdate={(e) => {
            const v = e.currentTarget;
            if (v.duration) setProgress(v.currentTime / v.duration);
          }}
          onVolumeChange={(e) => {
            e.currentTarget.muted = true;
          }}
          className="vs-fade size-full object-contain drop-shadow-2xl"
        />

        <button
          type="button"
          onClick={toggle}
          aria-label={`${playing ? labels.pause : labels.play}: ${clip.title}`}
          aria-pressed={playing}
          className="absolute inset-0 grid cursor-pointer place-items-center"
        >
          <span
            className={`grid size-16 place-items-center rounded-full bg-white/90 text-brand-700 shadow-xl backdrop-blur transition duration-300 group-hover:scale-110 group-hover:bg-white md:size-20 ${playing ? 'scale-75 opacity-0' : 'opacity-100'}`}
          >
            <Icon name="play" className="ms-1 size-7 md:size-8" strokeWidth={2.25} />
          </span>
        </button>

        <button
          type="button"
          onClick={() => {
            const v = ref.current as (HTMLVideoElement & { webkitEnterFullscreen?: () => void }) | null;
            if (!v) return;
            v.muted = true;
            if (v.paused) void v.play();
            // iPhone Safari only supports full screen on the video element itself.
            if (v.requestFullscreen) void v.requestFullscreen().catch(() => v.webkitEnterFullscreen?.());
            else v.webkitEnterFullscreen?.();
          }}
          aria-label={labels.full}
          title={labels.full}
          className="absolute end-4 top-4 grid size-10 place-items-center rounded-full bg-white/85 text-brand-800 opacity-0 shadow backdrop-blur transition hover:scale-110 hover:bg-white group-hover:opacity-100 group-focus-within:opacity-100 [@media(hover:none)]:opacity-100"
        >
          <Icon name="expand" className="size-5" />
        </button>

        <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-1 bg-white/20">
          <div className="h-full origin-left bg-lime-400 transition-[width] duration-200 ease-linear rtl:ms-auto" style={{ width: `${progress * 100}%` }} />
        </div>
      </div>

      <ol className="mt-4 grid gap-3 sm:grid-cols-3">
        {clips.map((c, i) => {
          const on = i === active;
          return (
            <li key={c.src} className="lp-up" style={{ '--d': `${0.3 + i * 0.12}s` } as React.CSSProperties}>
              <button
                type="button"
                onClick={() => choose(i)}
                aria-current={on ? 'step' : undefined}
                className={`group/s flex h-full w-full cursor-pointer gap-3 rounded-2xl p-3 text-start transition duration-300 ${
                  on ? 'bg-brand-600 text-white shadow-lg shadow-brand-600/25' : 'bg-white text-ink ring-1 ring-brand-100 hover:-translate-y-0.5 hover:bg-brand-50 hover:shadow-md'
                }`}
              >
                <span className="relative h-16 w-20 shrink-0 overflow-hidden rounded-xl bg-brand-100">
                  {/* eslint-disable-next-line @next/next/no-img-element -- small poster thumbnail */}
                  <img src={c.poster} alt="" className="size-full object-cover transition duration-500 group-hover/s:scale-110" />
                  <span className={`absolute inset-0 grid place-items-center transition ${on && playing ? 'bg-brand-900/40' : 'bg-brand-900/20'}`}>
                    {on && playing ? <EqBars /> : <Icon name="play" className="ms-0.5 size-5 text-white drop-shadow" strokeWidth={2.25} />}
                  </span>
                </span>
                <span className="min-w-0">
                  <span className={`block text-xs font-bold uppercase tracking-wider ${on ? 'text-lime-300' : 'text-brand-600'}`}>
                    {labels.step} {i + 1}
                  </span>
                  <span className="block font-semibold leading-snug">{c.title}</span>
                  <span className={`mt-0.5 line-clamp-2 block text-xs leading-relaxed ${on ? 'text-white/80' : 'text-body'}`}>{c.caption}</span>
                </span>
              </button>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

/** Three bouncing bars: "this one is playing". */
function EqBars() {
  return (
    <span aria-hidden="true" className="flex h-5 items-end gap-0.5">
      {[0, 0.2, 0.4].map((delay) => (
        <span key={delay} className="vs-eq w-1 rounded-full bg-lime-300" style={{ animationDelay: `${delay}s` }} />
      ))}
    </span>
  );
}
