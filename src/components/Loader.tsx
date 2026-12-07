'use client';

import { useEffect, useState } from 'react';
import { BrandMark } from '@/components/BrandLogo';

export default function Loader() {
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setHidden(true);
    }, 850);

    return () => clearTimeout(timer);
  }, []);

  return (
    <div
      id="loader"
      className={`loader${hidden ? ' hidden' : ''}`}
      role="status"
      aria-label="Page loading"
      aria-hidden={hidden}
    >
      <div className="loader-content">
        <div className="loader-heart">
          <BrandMark size={64} variant="maroon" />
        </div>
        <p className="loader-brand">Aitemad</p>
        <p className="loader-sub">Marriage Consultancy</p>
      </div>
    </div>
  );
}
