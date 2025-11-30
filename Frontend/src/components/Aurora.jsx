import { useEffect, useRef } from 'react';
import gsap from 'gsap';

export function Aurora() {
  const auroraRef = useRef(null);

  useEffect(() => {
    const aurora = auroraRef.current;
    if (!aurora) return;

    // Create multiple blobs for the aurora effect
    const createBlob = () => {
      const blob = document.createElement('div');
      blob.className = 'aurora-blob';
      blob.style.left = `${Math.random() * 100}%`;
      aurora.appendChild(blob);

      // Animate the blob
      gsap.to(blob, {
        y: -40,
        scale: "random(1.1, 1.4)",
        duration: "random(5, 7)",
        opacity: 0,
        ease: "none",
        onComplete: () => {
          aurora.removeChild(blob);
          createBlob();
        }
      });
    };

    // Create initial blobs
    for (let i = 0; i < 3; i++) {
      setTimeout(() => createBlob(), i * 1500);
    }

    return () => {
      while (aurora.firstChild) {
        aurora.removeChild(aurora.firstChild);
      }
    };
  }, []);

  return <div ref={auroraRef} className="aurora-container" />;
}