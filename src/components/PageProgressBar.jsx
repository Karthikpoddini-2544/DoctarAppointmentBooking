import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';

export default function PageProgressBar() {
  const location = useLocation();
  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    setVisible(true);
    setProgress(20);

    const timer1 = setTimeout(() => {
      setProgress(55);
    }, 100);

    const timer2 = setTimeout(() => {
      setProgress(85);
    }, 220);

    const timer3 = setTimeout(() => {
      setProgress(100);
    }, 350);

    const timer4 = setTimeout(() => {
      setVisible(false);
      setProgress(0);
    }, 600);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
      clearTimeout(timer3);
      clearTimeout(timer4);
    };
  }, [location.pathname]);

  if (!visible) return null;

  return (
    <div
      className="route-progress-bar"
      style={{
        width: `${progress}%`,
        opacity: progress === 100 ? 0 : 1,
      }}
      role="progressbar"
      aria-valuenow={progress}
      aria-valuemin={0}
      aria-valuemax={100}
    />
  );
}
