import { useEffect, useState } from 'react';

export default function IntroLoader() {
  const [exiting, setExiting] = useState(false);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const exitTimer = setTimeout(() => setExiting(true), 1150);
    const doneTimer = setTimeout(() => setDone(true), 1750);
    return () => {
      clearTimeout(exitTimer);
      clearTimeout(doneTimer);
    };
  }, []);

  if (done) return null;

  return (
    <div className={`intro-splash${exiting ? ' exiting' : ''}`} aria-hidden="true">
      <div className="intro-inner">
        <div className="intro-logo-wrap">
          <img src="/assets/logo.png" alt="Surya Labs" />
        </div>
        <div className="intro-line">
          <span className="intro-line-fill" />
        </div>
        <p className="intro-tagline">Precision Formulations • Under Surya Group</p>
      </div>
    </div>
  );
}
