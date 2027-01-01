import React, { useEffect, useRef, useState } from 'react';
import SceneWrapper from '../components/SceneWrapper';
import SceneNavigation from '../components/SceneNavigation';
import PolaroidCard, { MotifIcon } from '../components/PolaroidCard';
import Butterfly from '../components/Butterfly';
import { COLLAGE_MEMORIES, JOURNAL_MEMORIES } from '../data/memories';

function JournalCard({ memory, index }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    if (typeof IntersectionObserver === 'undefined') {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.16, rootMargin: '0px 0px -24px 0px' }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <article
      ref={ref}
      className={`journal-card ${visible ? 'journal-card--visible' : ''}`}
      style={{ transitionDelay: `${(index % 2) * 110}ms` }}
    >
      <div className="journal-card__top">
        <h3 className="journal-card__title">{memory.title}</h3>
        <span className="journal-card__date">{memory.dateLabel}</span>
      </div>

      <p className="journal-card__caption">{memory.caption}</p>
      <p className="journal-card__note">{memory.note}</p>

      <span className="journal-card__botanical" aria-hidden="true">
        <MotifIcon motif={memory.motif} />
      </span>
    </article>
  );
}

export default function Scene5({ onNext }) {
  return (
    <SceneWrapper className="scene5" scrollable ariaLabel="Dreams that were real scrapbook">
      <div className="scene5__paper-grain" aria-hidden="true" />

      <div className="scene__inner">
        <header className="scene5__header reveal-fade-up">
          <h2 className="scene5__heading">dreams that were real</h2>
          <p className="scene5__sub">little pages waiting for our memories</p>
          <span className="scene5__header-butterfly" aria-hidden="true">
            <Butterfly tint="mauve" />
          </span>
        </header>

        {/* Scattered Polaroid-style collage */}
        <div className="scrapbook-collage">
          {COLLAGE_MEMORIES.map((memory, idx) => (
            <div
              key={memory.id}
              className="polaroid-slot reveal-fade-up"
              style={{ animationDelay: `${220 + idx * 180}ms` }}
            >
              <PolaroidCard memory={memory} />
            </div>
          ))}
        </div>

        {/* Vertical scrapbook journal */}
        <div className="journal-divider">
          <span>scrapbook notes</span>
        </div>

        <div className="scrapbook-journal">
          {JOURNAL_MEMORIES.map((memory, idx) => (
            <JournalCard key={memory.id} memory={memory} index={idx} />
          ))}
        </div>

        <SceneNavigation
          onNext={onNext}
          label="read the letter"
          ariaLabel="Continue to the letter"
          className="scene-nav--floating"
        />
      </div>
    </SceneWrapper>
  );
}
