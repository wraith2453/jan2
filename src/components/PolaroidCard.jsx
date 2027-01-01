import React from 'react';
import Butterfly from './Butterfly';

function MotifIcon({ motif }) {
  if (motif === 'butterfly') {
    return <Butterfly tint="mauve" />;
  }

  if (motif === 'lotus') {
    return (
      <svg viewBox="0 0 64 52" fill="none" aria-hidden="true" width="42" height="36">
        <path
          d="M32 42 C20 38, 8 30, 8 20 C18 22, 26 30, 32 42 Z"
          fill="#d7c2e6"
          stroke="#9e82b4"
          strokeWidth="1"
        />
        <path
          d="M32 42 C44 38, 56 30, 56 20 C46 22, 38 30, 32 42 Z"
          fill="#d7c2e6"
          stroke="#9e82b4"
          strokeWidth="1"
        />
        <path
          d="M32 42 C24 30, 24 16, 32 8 C40 16, 40 30, 32 42 Z"
          fill="#f1e6f8"
          stroke="#9e82b4"
          strokeWidth="1"
        />
      </svg>
    );
  }

  if (motif === 'leaf') {
    return (
      <svg viewBox="0 0 40 40" fill="none" aria-hidden="true" width="28" height="28">
        <path
          d="M10 32 C10 18, 20 8, 32 8 C32 20, 22 30, 10 32 Z"
          fill="#b8c6ae"
          stroke="#7d9174"
          strokeWidth="1.2"
        />
        <path d="M10 32 L26 14" stroke="#7d9174" strokeWidth="1" strokeLinecap="round" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 40 40" fill="none" aria-hidden="true" width="32" height="32">
      <path
        d="M20 5 L23.5 16.5 L35 20 L23.5 23.5 L20 35 L16.5 23.5 L5 20 L16.5 16.5 Z"
        fill="#d9c2ce"
        stroke="#a7869a"
        strokeWidth="1"
      />
    </svg>
  );
}

export default function PolaroidCard({ memory }) {
  return (
    <article
      className="polaroid"
      style={{
        '--card-rot': `${memory.rotation}deg`,
        '--tape-rot': `${memory.tapeAngle}deg`
      }}
    >
      <span className="polaroid__tape" aria-hidden="true" />
      <div className="polaroid__frame">
        <span className="polaroid__motif">
          <MotifIcon motif={memory.motif} />
        </span>
        <p className="polaroid__placeholder">{memory.caption}</p>
      </div>
      <div className="polaroid__meta">
        <h3 className="polaroid__title">{memory.title}</h3>
        <span className="polaroid__tag">{memory.tag}</span>
      </div>
    </article>
  );
}

export { MotifIcon };
