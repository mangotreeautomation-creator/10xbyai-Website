'use client';
import { useEffect, useRef, useState } from 'react';

interface YTPlayer {
  mute: () => void;
  unMute: () => void;
  playVideo: () => void;
  pauseVideo: () => void;
  seekTo: (seconds: number, allowSeekAhead: boolean) => void;
  destroy: () => void;
}

declare global {
  interface Window {
    YT?: {
      Player: new (
        el: HTMLElement | string,
        opts: {
          videoId: string;
          playerVars?: Record<string, number | string>;
          events?: {
            onReady?: (e: { target: YTPlayer }) => void;
            onStateChange?: (e: { data: number; target: YTPlayer }) => void;
          };
        }
      ) => YTPlayer;
      PlayerState?: { ENDED: number; PLAYING: number; PAUSED: number };
    };
    onYouTubeIframeAPIReady?: () => void;
  }
}

export default function WorkshopHeroVideo({ videoId = 'sGH-mQvjBao' }: { videoId?: string }) {
  const hostRef = useRef<HTMLDivElement>(null);
  const playerRef = useRef<YTPlayer | null>(null);
  const [muted, setMuted] = useState(true);
  const [stoppedAtStart, setStoppedAtStart] = useState(false);

  useEffect(() => {
    let cancelled = false;

    const initPlayer = () => {
      if (cancelled || !hostRef.current || !window.YT?.Player) return;
      playerRef.current = new window.YT.Player(hostRef.current, {
        videoId,
        playerVars: {
          autoplay: 1,
          mute: 1,
          controls: 1,
          rel: 0,
          modestbranding: 1,
          iv_load_policy: 3,
          playsinline: 1,
        },
        events: {
          onReady: (e) => {
            e.target.mute();
            e.target.playVideo();
          },
          onStateChange: (e) => {
            // When video finishes, rewind to 0:00 and pause so user must click to replay
            if (e.data === 0) {
              e.target.seekTo(0, true);
              e.target.pauseVideo();
              setStoppedAtStart(true);
            } else if (e.data === 1) {
              setStoppedAtStart(false);
            }
          },
        },
      });
    };

    if (window.YT?.Player) {
      initPlayer();
    } else {
      const prev = window.onYouTubeIframeAPIReady;
      window.onYouTubeIframeAPIReady = () => {
        prev?.();
        initPlayer();
      };
      if (!document.querySelector('script[src="https://www.youtube.com/iframe_api"]')) {
        const s = document.createElement('script');
        s.src = 'https://www.youtube.com/iframe_api';
        s.async = true;
        document.head.appendChild(s);
      }
    }

    return () => {
      cancelled = true;
      playerRef.current?.destroy();
    };
  }, [videoId]);

  const toggleSound = () => {
    const p = playerRef.current;
    if (!p) return;
    if (muted) {
      p.unMute();
      setMuted(false);
    } else {
      p.mute();
      setMuted(true);
    }
  };

  const handleManualPlay = () => {
    const p = playerRef.current;
    if (!p) return;
    p.seekTo(0, true);
    p.unMute();
    setMuted(false);
    setStoppedAtStart(false);
    p.playVideo();
  };

  return (
    <div
      data-unlocked-10x="1"
      style={{
        position: 'relative',
        maxWidth: 920,
        margin: '0 auto 30px',
        aspectRatio: '16 / 9',
        borderRadius: 18,
        overflow: 'hidden',
        border: '1.5px solid rgba(196, 181, 253, 0.35)',
        boxShadow: '0 22px 54px rgba(0, 0, 0, 0.4)',
        background: '#0c0a20',
      }}
    >
      <div
        ref={hostRef}
        data-unlocked-10x="1"
        style={{ width: '100%', height: '100%' }}
      />

      {!stoppedAtStart && (
        <button
          type="button"
          onClick={toggleSound}
          style={{
            position: 'absolute',
            top: 14,
            right: 14,
            zIndex: 6,
            padding: '7px 14px',
            borderRadius: 999,
            border: '1px solid rgba(196, 181, 253, 0.45)',
            background: 'rgba(22, 19, 58, 0.85)',
            color: '#ffffff',
            fontSize: 12,
            fontWeight: 700,
            cursor: 'pointer',
            backdropFilter: 'blur(8px)',
          }}
        >
          {muted ? 'Unmute Sound' : 'Mute Sound'}
        </button>
      )}

      {stoppedAtStart && (
        <button
          type="button"
          onClick={handleManualPlay}
          aria-label="Play video"
          style={{
            position: 'absolute',
            inset: 0,
            zIndex: 7,
            background: 'rgba(15, 14, 42, 0.42)',
            border: 'none',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <span
            style={{
              width: 70,
              height: 70,
              borderRadius: 999,
              background: 'linear-gradient(135deg, #4f46e5 0%, #7c3aed 100%)',
              color: '#ffffff',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 14px 36px rgba(79, 70, 229, 0.55)',
            }}
          >
            <svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <polygon points="6 3 20 12 6 21 6 3" />
            </svg>
          </span>
        </button>
      )}
    </div>
  );
}
