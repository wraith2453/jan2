import React from 'react';

export default function Butterfly({ className = '', tint = 'lavender' }) {
  const palette =
    tint === 'mauve'
      ? { top: '#e7ceda', mid: '#cca5b9', stroke: '#9f788d' }
      : { top: '#eee2f9', mid: '#c8b0e0', stroke: '#9178ad' };

  return (
    <span className={`butterfly ${className}`.trim()} aria-hidden="true">
      <svg
        className="butterfly__svg"
        viewBox="0 0 100 84"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id={`bfWing-${tint}`} x1="50" y1="10" x2="50" y2="74" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor={palette.top} />
            <stop offset="100%" stopColor={palette.mid} />
          </linearGradient>
        </defs>

        {/* Left wing — independent transform-origin */}
        <g className="butterfly__wing-left">
          <path
            d="M49 41 C40 20, 14 10, 10 26 C6 40, 26 49, 48 45 Z"
            fill={`url(#bfWing-${tint})`}
            stroke={palette.stroke}
            strokeWidth="1.2"
          />
          <path
            d="M48 45 C32 48, 18 58, 24 68 C30 76, 44 64, 49 49 Z"
            fill={palette.mid}
            fillOpacity="0.88"
            stroke={palette.stroke}
            strokeWidth="1.1"
          />
          <circle cx="25" cy="28" r="2.8" fill="#fbf7f0" fillOpacity="0.72" />
          <circle cx="31" cy="58" r="2" fill="#fbf7f0" fillOpacity="0.62" />
        </g>

        {/* Right wing — independent transform-origin */}
        <g className="butterfly__wing-right">
          <path
            d="M51 41 C60 20, 86 10, 90 26 C94 40, 74 49, 52 45 Z"
            fill={`url(#bfWing-${tint})`}
            stroke={palette.stroke}
            strokeWidth="1.2"
          />
          <path
            d="M52 45 C68 48, 82 58, 76 68 C70 76, 56 64, 51 49 Z"
            fill={palette.mid}
            fillOpacity="0.88"
            stroke={palette.stroke}
            strokeWidth="1.1"
          />
          <circle cx="75" cy="28" r="2.8" fill="#fbf7f0" fillOpacity="0.72" />
          <circle cx="69" cy="58" r="2" fill="#fbf7f0" fillOpacity="0.62" />
        </g>

        {/* Delicate body and antennae */}
        <path
          d="M49 27 C47 20, 42 15, 38 12"
          stroke={palette.stroke}
          strokeWidth="1.2"
          strokeLinecap="round"
        />
        <path
          d="M51 27 C53 20, 58 15, 62 12"
          stroke={palette.stroke}
          strokeWidth="1.2"
          strokeLinecap="round"
        />
        <ellipse cx="50" cy="44" rx="2.7" ry="16" fill="#6b5680" />
        <circle cx="50" cy="27" r="2.8" fill="#6b5680" />
      </svg>
    </span>
  );
}
