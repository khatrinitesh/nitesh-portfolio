import { useEffect, useRef, useState } from 'react';
import { PortfolioScene } from '../three/PortfolioScene';

export function ThreeBackground() {
  const mountRef = useRef<HTMLDivElement>(null);
  const [webglFailed, setWebglFailed] = useState(false);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    let sceneInstance: PortfolioScene | null = null;
    try {
      sceneInstance = new PortfolioScene(container);
    } catch {
      setWebglFailed(true);
    }

    return () => {
      sceneInstance?.dispose();
    };
  }, []);

  return (
    <>
      <div
        ref={mountRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#090b18]"
      />
      {webglFailed && (
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-0 bg-[radial-gradient(ellipse_at_75%_25%,_rgba(139,92,246,0.22),_transparent_45%),radial-gradient(ellipse_at_20%_75%,_rgba(34,211,238,0.14),_transparent_45%)] bg-[#090b18]"
        />
      )}
    </>
  );
}
