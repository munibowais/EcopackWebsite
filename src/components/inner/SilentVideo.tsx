'use client';

import { useRef, useState } from 'react';
import { Icon } from '@/components/Icon';

/**
 * A video that always plays without sound (factory clips are loud). No native controls, so there is
 * no volume button: one play/pause button over the picture instead. Nothing downloads until played.
 */
export function SilentVideo({ src, poster, className = '', labels }: { src: string; poster?: string; className?: string; labels: { play: string; pause: string } }) {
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
        className="size-full bg-black object-cover"
      />
      <button
        type="button"
        onClick={toggle}
        aria-label={playing ? labels.pause : labels.play}
        aria-pressed={playing}
        className="absolute inset-0 grid place-items-center bg-navy-900/20 transition hover:bg-navy-900/10 aria-pressed:bg-transparent"
      >
        <span
          className={`grid size-16 place-items-center rounded-full bg-lime-400 text-navy-900 shadow-xl shadow-black/30 transition group-hover:scale-110 ${playing ? 'opacity-0 group-hover:opacity-100 group-focus-within:opacity-100' : ''}`}
        >
          <Icon name={playing ? 'pause' : 'play'} className="size-7" strokeWidth={2.25} />
        </span>
      </button>
    </div>
  );
}
