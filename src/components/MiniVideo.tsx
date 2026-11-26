import { useEffect, useRef, useState } from 'react';

interface MiniVideoProps {
  src: string;
  poster: string;
  className: string;
}

export default function MiniVideo({ src, poster, className }: MiniVideoProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [visible, setVisible] = useState(false);
  const [allowed, setAllowed] = useState(false);

  useEffect(() => {
    setAllowed(!window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  }, []);

  useEffect(() => {
    const el = videoRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), {
      threshold: 0.25,
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // El vídeo no se descarga hasta que la tarjeta entra en viewport. Antes se
  // muestra el poster; con movimiento reducido no se carga nunca.
  const source = visible && allowed ? src : undefined;

  useEffect(() => {
    const el = videoRef.current;
    if (!el) return;
    if (source) el.play().catch(() => {});
    else el.pause();
  }, [source]);

  return (
    <video
      ref={videoRef}
      src={source}
      poster={poster}
      preload="none"
      muted
      loop
      playsInline
      aria-hidden="true"
      className={className}
    />
  );
}
