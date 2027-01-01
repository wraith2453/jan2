import React, { useEffect, useState } from 'react';
import SceneWrapper from '../components/SceneWrapper';
import SceneNavigation from '../components/SceneNavigation';
import StorybookSky from '../components/StorybookSky';
import { POEM_TITLE, POEM_STANZAS, POEM_FINAL_GREETING } from '../data/poem';

export default function Scene7({ onNext }) {
  const [visibleCount, setVisibleCount] = useState(0);
  const [showFinal, setShowFinal] = useState(false);

  useEffect(() => {
    const timers = [];

    POEM_STANZAS.forEach((_, idx) => {
      const timer = setTimeout(() => {
        setVisibleCount((prev) => Math.max(prev, idx + 1));
      }, 500 + idx * 1450);
      timers.push(timer);
    });

    const finalTimer = setTimeout(() => {
      setShowFinal(true);
    }, 500 + POEM_STANZAS.length * 1450 + 950);
    timers.push(finalTimer);

    return () => {
      timers.forEach((timer) => clearTimeout(timer));
    };
  }, []);

  return (
    <SceneWrapper className="scene7" scrollable ariaLabel="Birthday poem">
      <StorybookSky variant="poem" />

      <div className="scene__inner">
        <article className="poem-wrap">
          <h2 className="poem-title reveal-fade-up">{POEM_TITLE}</h2>

          <div className="poem-stanzas">
            {POEM_STANZAS.map((stanza, sIdx) => (
              <div
                key={sIdx}
                className={`poem-stanza ${sIdx < visibleCount ? 'poem-stanza--visible' : ''}`}
              >
                {stanza.map((line, lIdx) => (
                  <p key={lIdx} className="poem-line">
                    {line}
                  </p>
                ))}
              </div>
            ))}
          </div>

          <p className={`poem-final ${showFinal ? 'poem-final--visible' : ''}`}>
            {POEM_FINAL_GREETING}
          </p>
        </article>

        {showFinal && (
          <SceneNavigation
            onNext={onNext}
            label="one last thing"
            ariaLabel="Continue to the final message"
            className="scene-nav--floating reveal-fade-up"
          />
        )}
      </div>
    </SceneWrapper>
  );
}
