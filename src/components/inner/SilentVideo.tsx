'use client';

import { useRef, useState } from 'react';
import { Icon } from '@/components/Icon';

/**
 * A video that always plays without sound (factory clips are loud). No native controls, so there is
 * no volume button: a play button over the picture instead, and the caption sits on the picture until
 * it plays. Nothing covers the picture while it plays. Nothing downloads until played.
 */
export function SilentVideo({
  src,
  poster,
  caption,
  fit = 'contain',
  className = '',
  labels,
}: {
  src: string;
  poster?: string;
  caption?: string;
  fit?: 'contain' | 'cover';
  className?: string;
  labels: { play: string; pause: string; full: string };
}) {
  const ref = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);

  const toggle = () => {
    const v = ref.current;
    if (!v) return;
    v.muted = true;
    if (v.paused) void v.play();
    else v.pause();
  };

  return (
    <div className={`group relative overflow-hidden ${className}`}>
      <video
        ref={ref}
        src={src}
        poster={poster}
        muted
        loop
        playsInline
        preload="none"
        disablePictureInPicture
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onVolumeChange={(e) => {
          e.currentTarget.muted = true;
        }}
        className={`lp-video size-full bg-brand-900 transition-transform duration-700 ${fit === 'cover' ? 'object-cover' : 'object-contain'} ${playing ? '' : 'group-hover:scale-105'}`}
      />

      {/* Caption on the picture, fading out once the video plays. */}
      {caption ? (
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-brand-900/90 via-brand-900/45 to-transparent px-5 pb-4 pt-16 text-sm font-medium leading-relaxed text-white transition-opacity duration-500 ${playing ? 'opacity-0' : 'opacity-100'}`}
        >
          {caption}
        </div>
      ) : null}

      <button
        type="button"
        onClick={toggle}
        aria-label={`${playing ? labels.pause : labels.play}${caption ? `: ${caption}` : ''}`}
        aria-pressed={playing}
        className="absolute inset-0 grid cursor-pointer place-items-center"
      >
        {playing ? (
          <span className="absolute bottom-3 start-3 grid size-9 place-items-center rounded-full bg-brand-900/70 text-white opacity-0 backdrop-blur transition group-hover:opacity-100 group-focus-within:opacity-100">
            <Icon name="pause" className="size-4" strokeWidth={2.25} />
          </span>
        ) : (
          <span className="relative grid size-16 place-items-center">
            <span aria-hidden="true" className="csr-ripple absolute inset-0 rounded-full bg-lime-300/70" />
            <span aria-hidden="true" className="csr-ripple absolute inset-0 rounded-full bg-lime-300/50 [animation-delay:1.1s]" />
            <span className="relative grid size-16 place-items-center rounded-full bg-lime-400 text-brand-900 shadow-xl shadow-brand-900/40 transition duration-300 group-hover:scale-110">
              <Icon name="play" className="ms-0.5 size-7" strokeWidth={2.25} />
            </span>
          </span>
        )}
      </button>

      <button
        type="button"
        onClick={() => {
          const v = ref.current;
          if (!v) return;
          v.muted = true;
          if (v.paused) void v.play();
          // iPhone Safari only supports full screen on the video element itself.
          const el = v as HTMLVideoElement & { webkitEnterFullscreen?: () => void };
          if (el.requestFullscreen) void el.requestFullscreen().catch(() => el.webkitEnterFullscreen?.());
          else el.webkitEnterFullscreen?.();
        }}
        aria-label={labels.full}
        title={labels.full}
        className="absolute end-3 top-3 grid size-10 place-items-center rounded-full bg-brand-900/60 text-white opacity-0 backdrop-blur transition hover:scale-110 hover:bg-brand-900 group-hover:opacity-100 group-focus-within:opacity-100 [@media(hover:none)]:opacity-100"
      >
        <Icon name="expand" className="size-5" />
      </button>
    </div>
  );
}
