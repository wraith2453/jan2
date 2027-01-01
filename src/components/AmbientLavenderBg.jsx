import React from 'react';
import Lotus from './Lotus';

const STARS = [
  { id: 1, top: '14%', left: '16%', size: 3, dur: '4.6s', delay: '0s' },
  { id: 2, top: '22%', left: '82%', size: 2.5, dur: '5.8s', delay: '1.1s' },
  { id: 3, top: '38%', left: '10%', size: 2, dur: '5.2s', delay: '2s' },
  { id: 4, top: '62%', left: '88%', size: 3, dur: '6.1s', delay: '0.6s' },
  { id: 5, top: '76%', left: '22%', size: 2, dur: '4.9s', delay: '1.7s' },
  { id: 6, top: '12%', left: '54%', size: 2.5, dur: '6.4s', delay: '2.4s' },
  { id: 7, top: '84%', left: '72%', size: 2.5, dur: '5.5s', delay: '0.3s' }
];

export default function AmbientLavenderBg() {
  return (
    <div className="ambient-lavender-bg" aria-hidden="true">
      {STARS.map((star) => (
        <span
          key={star.id}
          className="ambient-star"
          style={{
            top: star.top,
            left: star.left,
            width: `${star.size}px`,
            height: `${star.size}px`,
            '--dur': star.dur,
            '--delay': star.delay
          }}
        />
      ))}

      <div className="ambient-lotus-accent ambient-lotus-accent--top">
        <Lotus bloomed decorative />
      </div>
      <div className="ambient-lotus-accent ambient-lotus-accent--bottom">
        <Lotus bloomed decorative />
      </div>
    </div>
  );
}
