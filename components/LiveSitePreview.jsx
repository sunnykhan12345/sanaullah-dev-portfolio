'use client';

import { useEffect, useRef, useState } from 'react';

const DESKTOP_WIDTH = 1280;

export default function LiveSitePreview({ url, title, fallbackImage, fallbackAlt }) {
  const containerRef = useRef(null);
  const [scale, setScale] = useState(0.45);
  const [heightPx, setHeightPx] = useState(800);
  const [shouldLoad, setShouldLoad] = useState(false);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const update = () => {
      const rect = el.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const nextScale = rect.width / DESKTOP_WIDTH;
      setScale(nextScale);
      setHeightPx(Math.ceil(rect.height / nextScale));
    };

    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);

    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setShouldLoad(true);
          io.disconnect();
        }
      },
      { rootMargin: '250px 0px' }
    );
    io.observe(el);

    return () => {
      ro.disconnect();
      io.disconnect();
    };
  }, []);

  return (
    <div ref={containerRef} className="live-preview-frame">
      {!loaded && (
        fallbackImage ? (
          <img
            src={fallbackImage}
            alt={fallbackAlt || title}
            className="live-preview-fallback"
          />
        ) : (
          <div className="live-preview-skeleton">
            <span>Loading live preview…</span>
          </div>
        )
      )}
      {shouldLoad && (
        <iframe
          src={url}
          title={`${title} live preview`}
          loading="lazy"
          sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
          onLoad={() => setLoaded(true)}
          className={`live-preview-iframe${loaded ? ' is-loaded' : ''}`}
          style={{
            width: `${DESKTOP_WIDTH}px`,
            height: `${heightPx}px`,
            transform: `scale(${scale})`,
            transformOrigin: 'top left',
          }}
        />
      )}
    </div>
  );
}
