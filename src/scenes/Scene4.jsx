import React, { useEffect, useState } from 'react';
import SceneWrapper from '../components/SceneWrapper';
import SceneNavigation from '../components/SceneNavigation';
import AnimatedText from '../components/AnimatedText';
import Lotus from '../components/Lotus';

export default function Scene4({ onNext }) {
  const [bloomed, setBloomed] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setBloomed(true);
    }, 320);
    return () => clearTimeout(timer);
  }, []);

  return (
    <SceneWrapper className="scene4" ariaLabel="The lotus reveal">
      <div className="scene__inner scene4__content">
        <div className="scene4__lotus-wrap">
          <Lotus bloomed={bloomed} />
        </div>

        <AnimatedText as="h2" className="scene4__name" delay={480}>
          Ridhi
        </AnimatedText>

        <AnimatedText as="p" className="scene4__hashtag" delay={820}>
          #mini ridi
        </AnimatedText>

        <SceneNavigation
          onNext={onNext}
          label="turn the page"
          ariaLabel="Turn the page to the scrapbook"
        />
      </div>
    </SceneWrapper>
  );
}
