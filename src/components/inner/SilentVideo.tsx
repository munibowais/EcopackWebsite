'use client';

import { useRef, useState } from 'react';
import { Icon } from '@/components/Icon';

/**
 * A video that always plays without sound (factory clips are loud). No native controls, so there is
 * no volume button: one play/pause button over the picture instead. Nothing downloads until played.
 */
export function SilentVideo({ src, poster, className = '', labels }: { src: string; poster?: string; className?: string; labels: { play: string; pause: string; full: string } }) {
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
    <div className={`group relative ${className}`}>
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
        className="size-full bg-black object-contain"
      />
      <button
        type="button"
        onClick={toggle}
        aria-label={playing ? labels.pause : labels.play}
        aria-pressed={playing}
        className={`absolute inset-0 grid place-items-center transition ${playing ? 'cursor-pointer' : 'bg-navy-900/20 hover:bg-navy-900/10'}`}
      >
        {/* Big play button only while stopped; nothing covers the picture while it plays. */}
        {playing ? (
          <span className="absolute bottom-3 start-3 grid size-9 place-items-center rounded-full bg-navy-900/70 text-white opacity-0 backdrop-blur transition group-hover:opacity-100 group-focus-within:opacity-100">
            <Icon name="pause" className="size-4" strokeWidth={2.25} />
          </span>
        ) : (
          <span className="grid size-16 place-items-center rounded-full bg-lime-400 text-navy-900 shadow-xl shadow-black/30 transition group-hover:scale-110">
            <Icon name="play" className="size-7" strokeWidth={2.25} />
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
        className={`absolute end-3 top-3 grid size-10 place-items-center rounded-full bg-navy-900/70 text-white backdrop-blur transition hover:scale-110 hover:bg-navy-900 ${playing ? 'opacity-0 group-hover:opacity-100 group-focus-within:opacity-100' : ''}`}
      >
        <Icon name="expand" className="size-5" />
      </button>
    </div>
  );
}
