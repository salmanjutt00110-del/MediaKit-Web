'use client';

import { useEffect } from 'react';

export default function AnimationObserver() {
  useEffect(() => {
    const targets = Array.from(document.querySelectorAll('.reveal-3d'));
    if (targets.length === 0) return;

    const revealVisible = () => {
      for (const el of targets) {
        if (el.classList.contains('is-revealed')) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= window.innerHeight + 100) {
          el.classList.add('is-revealed');
        }
      }
    };

    if (typeof IntersectionObserver === 'undefined') {
      targets.forEach((el) => el.classList.add('is-revealed'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-revealed');
            observer.unobserve(entry.target);
          }
        }
      },
      {
        threshold: 0.01,
        rootMargin: '80px 0px 80px 0px',
      }
    );

    targets.forEach((el) => observer.observe(el));
    revealVisible();
    window.addEventListener('scroll', revealVisible, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', revealVisible);
    };
  }, []);

  return null;
}
