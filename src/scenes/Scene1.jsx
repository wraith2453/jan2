import React, { useEffect, useState } from 'react';
import SceneWrapper from '../components/SceneWrapper';

export default function Scene1({ onNext }) {
  // 'entering' -> 'visible' -> 'fading' -> 'ready'
  const [phase, setPhase] = useState('entering');

  useEffect(() => {
    const t1 = setTimeout(() => setPhase('visible'), 120);
    const t2 = setTimeout(() => setPhase('fading'), 3100);
    const t3 = setTimeout(() => setPhase('ready'), 4200);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
    };
  }, []);

  const canAdvance = phase === 'ready';

  const handleAdvance = () => {
    if (!canAdvance) return;
    onNext();
  };

  const handleKeyDown = (event) => {
    if (!canAdvance) return;
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      onNext();
    }
  };

  return (
    <SceneWrapper
      className="scene1"
      ariaLabel="Opening scene"
      onClick={handleAdvance}
      onKeyDown={handleKeyDown}
      tabIndex={canAdvance ? 0 : -1}
    >
      <div className="scene__inner">
        <div className="scene1__stage">
          <h1
            className={[
              'scene1__title',
              phase === 'visible' ? 'scene1__title--visible' : '',
              phase === 'fading' || phase === 'ready' ? 'scene1__title--fading' : ''
            ]
              .filter(Boolean)
              .join(' ')}
          >
            hey cutie
          </h1>

          <p
            className={`scene1__prompt ${canAdvance ? 'scene1__prompt--visible' : ''}`}
            aria-live="polite"
          >
            tap anywhere to continue
          </p>
        </div>
      </div>
    </SceneWrapper>
  );
}
