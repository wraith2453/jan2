import React, { useEffect, useRef, useState } from 'react';
import SceneWrapper from '../components/SceneWrapper';
import SceneNavigation from '../components/SceneNavigation';
import StorybookSky from '../components/StorybookSky';
import Envelope from '../components/Envelope';
import { LETTER_PARAGRAPHS } from '../data/letter';

export default function Scene6({ onNext }) {
  // 'closed' -> 'opening' -> 'open'
  const [stage, setStage] = useState('closed');
  const timerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const handleOpenEnvelope = (event) => {
    event.stopPropagation();
    if (stage !== 'closed') return;

    setStage('opening');
    timerRef.current = setTimeout(() => {
      setStage('open');
    }, 1150);
  };

  return (
    <SceneWrapper className="scene6" scrollable ariaLabel="The birthday letter">
      <StorybookSky variant="letter" />

      <div className="scene__inner">
        {stage !== 'open' ? (
          <>
            <header className="scene6__intro reveal-fade-up">
              <h2 className="scene6__label">a letter for you</h2>
              <p className="scene6__hint">tap the envelope to open</p>
            </header>

            <Envelope isOpening={stage === 'opening'} onOpen={handleOpenEnvelope} />
          </>
        ) : (
          <>
            <article className="letter-panel" aria-label="Birthday letter to Ridhi">
              <p className="letter-panel__flourish" aria-hidden="true">
                · ♡ ·
              </p>
              {LETTER_PARAGRAPHS.map((paragraph, index) => (
                <p
                  key={index}
                  className="letter-panel__paragraph"
                  style={{ animationDelay: `${160 + index * 150}ms` }}
                >
                  {paragraph}
                </p>
              ))}
            </article>

            <SceneNavigation
              onNext={onNext}
              label="continue"
              ariaLabel="Continue to the poem"
              variant="paper"
              className="scene-nav--floating"
            />
          </>
        )}
      </div>
    </SceneWrapper>
  );
}
