import React, { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';

/**
 * TopLoadingBar — Sleek, cinematic amber-gold progress bar
 * Animates across the top of the viewport whenever the website loads or routes change.
 */
export const TopLoadingBar = () => {
  const location = useLocation();
  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    // Start progress
    setVisible(true);
    setProgress(25);

    const t1 = setTimeout(() => setProgress(65), 100);
    const t2 = setTimeout(() => setProgress(90), 250);
    const t3 = setTimeout(() => {
      setProgress(100);
      setTimeout(() => {
        setVisible(false);
        setProgress(0);
      }, 350);
    }, 450);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
    };
  }, [location.pathname, location.search]);

  if (!visible && progress === 0) return null;

  return (
    <div
      className="fixed top-0 left-0 w-full z-50 pointer-events-none transition-opacity duration-300"
      style={{ opacity: visible ? 1 : 0 }}
    >
      {/* Glow track */}
      <div
        className="h-[3px] bg-gradient-to-r from-[#E7B15B] via-[#F59E0B] to-[#C58A35] transition-all duration-300 ease-out shadow-[0_0_12px_rgba(231,177,91,0.85)] relative"
        style={{ width: `${progress}%` }}
      >
        {/* Leading bright light point */}
        <div className="absolute top-0 right-0 w-8 h-full bg-white opacity-80 shadow-[0_0_8px_#fff]" />
      </div>
    </div>
  );
};
export default TopLoadingBar;
