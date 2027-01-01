import React, { useEffect, useState } from 'react';
import SceneWrapper from '../components/SceneWrapper';

export default function Scene8() {
  const [showFirst, setShowFirst] = useState(false);
  const [showSecond, setShowSecond] = useState(false);

  useEffect(() => {
    const t1 = setTimeout(() => setShowFirst(true), 420);
    const t2 = setTimeout(() => setShowSecond(true), 2900);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, []);

  return (
    <SceneWrapper className="scene8" ariaLabel="Final birthday message">
      <div className="scene8__inner">
        <p className={`scene8__message ${showFirst ? 'scene8__message--visible' : ''}`}>
          And if there&apos;s one thing I hope you never forget, it&apos;s that somewhere in this
          big world, there&apos;s someone who is endlessly grateful that you exist.
        </p>

        <p className={`scene8__closing ${showSecond ? 'scene8__closing--visible' : ''}`}>
          Happy birthday, Ridhi, my lovely partner. ♡
        </p>
      </div>
    </SceneWrapper>
  );
}
