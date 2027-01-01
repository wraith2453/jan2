import React from 'react';
import SceneWrapper from '../components/SceneWrapper';
import SceneNavigation from '../components/SceneNavigation';
import AnimatedText from '../components/AnimatedText';
import Butterfly from '../components/Butterfly';

export default function Scene3({ onNext }) {
  return (
    <SceneWrapper className="scene3" ariaLabel="Birthday reveal">
      <div className="scene__inner scene3__content">
        <AnimatedText as="h2" className="scene3__title" delay={120}>
          yep, it is you my lady
        </AnimatedText>

        <div className="scene3__caption-row reveal-fade-up" style={{ animationDelay: '520ms' }}>
          <p className="scene3__hashtag">#mini ridi</p>
          <span className="scene3__butterfly">
            <Butterfly tint="lavender" />
          </span>
        </div>

        <SceneNavigation
          onNext={onNext}
          label="continue"
          ariaLabel="Continue to the lotus reveal"
        />
      </div>
    </SceneWrapper>
  );
}
