import { useEffect, useRef, useState } from 'react';

/**
 * Odhalení obsahu při scrollování. Obsah je ve výchozím stavu viditelný a skryje se až po
 * spuštění skriptu, a jen pokud leží pod okrajem okna. Když se JavaScript nenačte, text zůstane.
 */
export function useScrollReveal() {
  const ref = useRef<HTMLDivElement>(null);
  const [isHidden, setIsHidden] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element || element.getBoundingClientRect().top < window.innerHeight) return;

    setIsHidden(true);
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsHidden(false);
          observer.disconnect();
        }
      },
      { threshold: 0.1, rootMargin: '0px 0px -100px 0px' },
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return { ref, isHidden };
}
