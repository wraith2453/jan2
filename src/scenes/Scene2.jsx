import React, { useState } from 'react';
import SceneWrapper from '../components/SceneWrapper';
import SceneNavigation from '../components/SceneNavigation';
import BirthdayCandle from '../components/BirthdayCandle';
import AnimatedText from '../components/AnimatedText';

export default function Scene2({ onNext }) {
  const [extinguished, setExtinguished] = useState(false);

  return (
    <SceneWrapper className="scene2" ariaLabel="The birthday candle">
      <div className="scene__inner scene2__content">
        <AnimatedText as="h2" className="scene2__question" delay={120}>
          guess who just grew a year older?
        </AnimatedText>

        <BirthdayCandle onExtinguished={() => setExtinguished(true)} />

        <div className="scene2__wish-wrap" aria-live="polite">
          {extinguished ? (
            <p className="scene2__wish">Make a wish, birthday girl ♡</p>
          ) : (
            <p className="scene2__hint">tap the flame to blow it out</p>
          )}
        </div>

        <SceneNavigation
          onNext={onNext}
          label="read the letter"
          ariaLabel="Continue to the letter"
        />
      </div>
    </SceneWrapper>
  );
}
