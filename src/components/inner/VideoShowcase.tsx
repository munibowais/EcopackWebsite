'use client';

import { useRef, useState } from 'react';
import { Icon } from '@/components/Icon';

type Clip = { src: string; poster: string; caption: string };
type Labels = { play: string; pause: string; full: string };

/**
 * Factory clips side by side, each with its caption underneath. Clips always play without sound
 * (factory clips are loud), so there are no native controls. Nothing downloads until played.
 */
export function VideoShowcase({ clips, labels }: { clips: Clip[]; labels: Labels }) {
  return (
    <ul className="grid gap-5 sm:grid-cols-2">
      {clips.map((c, i) => (
        <li key={c.src} className="lp-up" style={{ '--d': `${0.15 + i * 0.15}s` } as React.CSSProperties}>
          <ClipCard clip={c} labels={labels} />
        </li>
      ))}
    </ul>
  );
}

function ClipCard({ clip, labels }: { clip: Clip; labels: Labels }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [progress, setProgress] = useState(0);

  const toggle = () => {
    const v = ref.current;
    if (!v) return;
    v.muted = true;
    if (v.paused) void v.play();
    else v.pause();
  };

  return (
    <figure className="group/card">
      <div className="group relative aspect-[4/3] overflow-hidden rounded-3xl bg-brand-800 shadow-xl shadow-brand-900/20 ring-1 ring-brand-900/10 transition duration-500 group-hover/card:-translate-y-1 group-hover/card:shadow-2xl">
        <video
          ref={ref}
          src={clip.src}
          poster={clip.poster}
          muted
          loop
          playsInline
          preload="none"
          disablePictureInPicture
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
          onTimeUpdate={(e) => {
            const v = e.currentTarget;
            if (v.duration) setProgress(v.currentTime / v.duration);
          }}
          onVolumeChange={(e) => {
            e.currentTarget.muted = true;
          }}
          className={`size-full object-cover transition-transform duration-700 ${playing ? '' : 'group-hover:scale-105'}`}
        />

        <button type="button" onClick={toggle} aria-label={`${playing ? labels.pause : labels.play}: ${clip.caption}`} aria-pressed={playing} className="absolute inset-0 grid cursor-pointer place-items-center">
          <span
            className={`grid size-16 place-items-center rounded-full bg-white/90 text-brand-700 shadow-xl backdrop-blur transition duration-300 group-hover:scale-110 group-hover:bg-white ${playing ? 'scale-75 opacity-0' : 'opacity-100'}`}
          >
            <Icon name="play" className="ms-1 size-7" strokeWidth={2.25} />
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
          <div className="h-full bg-lime-400 transition-[width] duration-200 ease-linear rtl:ms-auto" style={{ width: `${progress * 100}%` }} />
        </div>
      </div>
      <figcaption className="mt-3 flex items-center gap-2.5 px-1 font-display text-lg font-bold text-ink">
        <span aria-hidden="true" className={`size-2.5 rounded-full transition ${playing ? 'bg-lime-400 ring-4 ring-lime-400/25' : 'bg-brand-500'}`} />
        {clip.caption}
      </figcaption>
    </figure>
  );
}
