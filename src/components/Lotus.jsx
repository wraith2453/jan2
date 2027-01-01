import React from 'react';

export default function Lotus({ bloomed = true, decorative = false, className = '' }) {
  const classes = [
    'lotus',
    bloomed ? 'lotus--bloomed' : 'lotus--closed',
    bloomed && !decorative ? 'lotus--breathe' : '',
    className
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div className={classes} aria-hidden={decorative ? 'true' : undefined}>
      <svg
        className="lotus__svg"
        viewBox="0 0 200 165"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        role={decorative ? undefined : 'img'}
        aria-label={decorative ? undefined : 'A blooming lavender lotus'}
      >
        <defs>
          <linearGradient id="lotusPetalOuter" x1="100" y1="32" x2="100" y2="132" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#efe6f8" />
            <stop offset="60%" stopColor="#d4c0e8" />
            <stop offset="100%" stopColor="#b898d4" />
          </linearGradient>
          <linearGradient id="lotusPetalInner" x1="100" y1="24" x2="100" y2="130" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#fcf7ff" />
            <stop offset="55%" stopColor="#e2d1f1" />
            <stop offset="100%" stopColor="#c4a6dc" />
          </linearGradient>
          <linearGradient id="lotusPetalCenter" x1="100" y1="18" x2="100" y2="130" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="52%" stopColor="#ece0f7" />
            <stop offset="100%" stopColor="#cfb5e3" />
          </linearGradient>
          <linearGradient id="lotusLeaf" x1="100" y1="126" x2="100" y2="156" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#a9b9a0" />
            <stop offset="100%" stopColor="#7d9174" />
          </linearGradient>
          <radialGradient id="lotusGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#fbf5ff" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#d9c2ee" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Soft halo behind the bloom */}
        <circle cx="100" cy="88" r="62" fill="url(#lotusGlow)" />

        {/* Subtle botanical leaves / base */}
        <path
          d="M100 130 C76 124, 48 128, 30 140 C52 149, 78 148, 100 138 Z"
          fill="url(#lotusLeaf)"
          opacity="0.72"
        />
        <path
          d="M100 130 C124 124, 152 128, 170 140 C148 149, 122 148, 100 138 Z"
          fill="url(#lotusLeaf)"
          opacity="0.72"
        />

        {/* Outer petals */}
        <g className="lotus__petal lotus__petal--outer-left">
          <path
            d="M100 128 C70 124, 34 106, 22 80 C48 80, 78 96, 100 128 Z"
            fill="url(#lotusPetalOuter)"
            stroke="#ab8ec4"
            strokeWidth="0.9"
          />
        </g>
        <g className="lotus__petal lotus__petal--outer-right">
          <path
            d="M100 128 C130 124, 166 106, 178 80 C152 80, 122 96, 100 128 Z"
            fill="url(#lotusPetalOuter)"
            stroke="#ab8ec4"
            strokeWidth="0.9"
          />
        </g>

        {/* Middle petals */}
        <g className="lotus__petal lotus__petal--mid-left">
          <path
            d="M100 128 C72 114, 48 86, 48 54 C72 62, 92 90, 100 128 Z"
            fill="url(#lotusPetalInner)"
            stroke="#b69bce"
            strokeWidth="0.9"
          />
        </g>
        <g className="lotus__petal lotus__petal--mid-right">
          <path
            d="M100 128 C128 114, 152 86, 152 54 C128 62, 108 90, 100 128 Z"
            fill="url(#lotusPetalInner)"
            stroke="#b69bce"
            strokeWidth="0.9"
          />
        </g>

        {/* Inner petals */}
        <g className="lotus__petal lotus__petal--inner-left">
          <path
            d="M100 128 C78 104, 68 70, 76 36 C92 54, 100 88, 100 128 Z"
            fill="url(#lotusPetalInner)"
            stroke="#c1a6d8"
            strokeWidth="0.85"
          />
        </g>
        <g className="lotus__petal lotus__petal--inner-right">
          <path
            d="M100 128 C122 104, 132 70, 124 36 C108 54, 100 88, 100 128 Z"
            fill="url(#lotusPetalInner)"
            stroke="#c1a6d8"
            strokeWidth="0.85"
          />
        </g>

        {/* Center petal */}
        <g className="lotus__petal lotus__petal--center">
          <path
            d="M100 128 C82 98, 80 56, 100 22 C120 56, 118 98, 100 128 Z"
            fill="url(#lotusPetalCenter)"
            stroke="#c6aedb"
            strokeWidth="0.9"
          />
        </g>

        {/* Warm golden-cream stamens */}
        <g className="lotus__core">
          <ellipse cx="100" cy="116" rx="14" ry="5" fill="#e6cfa4" opacity="0.65" />
          <circle cx="92" cy="110" r="1.8" fill="#ebd09a" />
          <circle cx="100" cy="107" r="2.1" fill="#f3dfb3" />
          <circle cx="108" cy="110" r="1.8" fill="#ebd09a" />
        </g>
      </svg>
    </div>
  );
}
