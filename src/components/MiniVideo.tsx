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
  const [active, setActive] = useState(false);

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

  // La sección entra con una transición de ~750 ms. Cargar el mp4 en ese
  // momento compite con el desplazamiento y produce un tirón; se espera a que
  // la transición termine. Si el usuario se va antes, el timer se cancela.
  useEffect(() => {
    if (!visible || !allowed) {
      setActive(false);
      return;
    }
    const timer = setTimeout(() => setActive(true), 850);
    return () => clearTimeout(timer);
  }, [visible, allowed]);

  // El vídeo no se descarga hasta que la tarjeta lleva un momento en viewport.
  const source = active ? src : undefined;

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
