'use client';
import { useEffect, useRef } from 'react';

declare global {
  interface Window {
    Vidalytics?: { Embed: new () => { run: (id: string) => void; loadCss: () => void } };
    _vidalytics?: { embeds?: Record<string, { type: string; options: unknown }> };
  }
}

const ACCOUNT = '8Okpkhqb';

export default function VidalyticsPlayer({
  id,
  aspect = '16 / 9',
}: {
  id: string;
  aspect?: string;
}) {
  const bootedRef = useRef(false);

  useEffect(() => {
    if (bootedRef.current) return;
    bootedRef.current = true;

    const loaderSrc = `https://fast.vidalytics.com/embeds/${ACCOUNT}/${id}/loader.min.js`;
    const runEmbed = () => {
      if (window.Vidalytics && window.Vidalytics.Embed) {
        const ve = new window.Vidalytics.Embed();
        ve.run(id);
        ve.loadCss();
      } else {
        setTimeout(runEmbed, 60);
      }
    };

    if (!document.querySelector(`script[src="${loaderSrc}"]`)) {
      const s = document.createElement('script');
      s.async = true;
      s.src = loaderSrc;
      document.head.appendChild(s);
    }

    fetch(`https://fast.vidalytics.com/embeds/${ACCOUNT}/${id}/player.settings.json?ac=${Date.now()}`)
      .then((r) => (r.ok ? r.json() : null))
      .then((sd) => {
        if (!sd) return;
        // Disable auto-play muted popup ("Your Video Is Playing / Click To Unmute")
        // and theme Vidalytics controls/play button in 10XbyAi Forest Green
        if (sd.playback?.autoplay) {
          sd.playback.autoplay.enabled = false;
          sd.playback.autoplay.mobile = false;
        }
        if (sd.ui?.color) {
          sd.ui.color.background = '#1e3a2f';
          sd.ui.color.foreground = '#ffffff';
        }
        if (sd.ui?.smartAutoplay) {
          sd.ui.smartAutoplay.enabled = false;
        }
        window._vidalytics = window._vidalytics || {};
        window._vidalytics.embeds = window._vidalytics.embeds || {};
        window._vidalytics.embeds[id] = { type: 'video', options: sd };
        runEmbed();
      })
      .catch(() => {});
  }, [id]);

  return (
    <div
      style={{
        width: '100%',
        aspectRatio: aspect,
        borderRadius: 16,
        overflow: 'hidden',
        background: '#0e1a15',
        border: '1px solid rgba(255,255,255,0.16)',
        position: 'relative',
      }}
    >
      <div id={id} style={{ width: '100%', height: '100%', position: 'relative' }} />
    </div>
  );
}
