import React, { useCallback, useEffect, useRef, useState } from 'react';
import AmbientLavenderBg from './components/AmbientLavenderBg';
import Scene1 from './scenes/Scene1';
import Scene2 from './scenes/Scene2';
import Scene3 from './scenes/Scene3';
import Scene4 from './scenes/Scene4';
import Scene5 from './scenes/Scene5';
import Scene6 from './scenes/Scene6';
import Scene7 from './scenes/Scene7';
import Scene8 from './scenes/Scene8';

const TOTAL_SCENES = 8;
const TRANSITION_GUARD_MS = 550;

export default function App() {
  const [scene, setScene] = useState(1);
  const transitionLockRef = useRef(false);
  const lockTimerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (lockTimerRef.current) clearTimeout(lockTimerRef.current);
    };
  }, []);

  const goToNextScene = useCallback(() => {
    if (transitionLockRef.current) return;

    transitionLockRef.current = true;
    setScene((current) => (current < TOTAL_SCENES ? current + 1 : current));

    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }

    lockTimerRef.current = setTimeout(() => {
      transitionLockRef.current = false;
    }, TRANSITION_GUARD_MS);
  }, []);

  const showSharedLavenderBg = scene >= 1 && scene <= 4;
  const showProgressDots = scene >= 2 && scene <= 7;

  return (
    <main className="app-shell">
      {showSharedLavenderBg && <AmbientLavenderBg />}

      {showProgressDots && (
        <div className="scene-progress" aria-hidden="true">
          {Array.from({ length: TOTAL_SCENES }, (_, i) => {
            const index = i + 1;
            return (
              <span
                key={index}
                className={`scene-progress__dot ${
                  index === scene ? 'scene-progress__dot--active' : ''
                }`}
              />
            );
          })}
        </div>
      )}

      {scene === 1 && <Scene1 onNext={goToNextScene} />}
      {scene === 2 && <Scene2 onNext={goToNextScene} />}
      {scene === 3 && <Scene3 onNext={goToNextScene} />}
      {scene === 4 && <Scene4 onNext={goToNextScene} />}
      {scene === 5 && <Scene5 onNext={goToNextScene} />}
      {scene === 6 && <Scene6 onNext={goToNextScene} />}
      {scene === 7 && <Scene7 onNext={goToNextScene} />}
      {scene === 8 && <Scene8 />}
    </main>
  );
}
