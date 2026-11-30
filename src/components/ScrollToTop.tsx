'use client';

import React, { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';

export default function ScrollToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 420);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (!visible) return null;

  return (
    <button
      type="button"
      aria-label="Scroll to top"
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      style={{
        position: 'fixed',
        right: '24px',
        bottom: '24px',
        zIndex: 55,
        width: '46px',
        height: '46px',
        borderRadius: '12px',
        border: '1px solid rgba(0, 200, 255, 0.45)',
        background: 'linear-gradient(135deg, rgba(0, 120, 255, 0.92), rgba(225, 29, 72, 0.9))',
        color: '#ffffff',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        cursor: 'pointer',
        boxShadow: '0 10px 26px rgba(0, 0, 0, 0.45)',
      }}
    >
      <ArrowUp size={20} />
    </button>
  );
}
