import React from 'react';

/**
 * Hand-painted style illustrated storybook sky rendered entirely in SVG.
 * Purple sky (never blue), illustrated sun above soft fluffy clouds,
 * and muted botanical green grass along the bottom.
 * Two distinct compositions via `variant="letter"` and `variant="poem"`.
 */
export default function StorybookSky({ variant = 'letter' }) {
  const isPoem = variant === 'poem';

  return (
    <div
      className={`storybook-bg ${isPoem ? 'storybook-bg--poem' : 'storybook-bg--letter'}`}
      aria-hidden="true"
    >
      <svg
        className="storybook-svg"
        viewBox="0 0 430 860"
        preserveAspectRatio="xMidYMax slice"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <radialGradient id={`sunHalo-${variant}`} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#fbf0d5" stopOpacity="0.85" />
            <stop offset="48%" stopColor="#f3dfb7" stopOpacity="0.34" />
            <stop offset="100%" stopColor="#f3dfb7" stopOpacity="0" />
          </radialGradient>
          <linearGradient id={`hillBack-${variant}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#93a78a" />
            <stop offset="100%" stopColor="#72866b" />
          </linearGradient>
          <linearGradient id={`hillFront-${variant}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#819878" />
            <stop offset="100%" stopColor="#61765b" />
          </linearGradient>
        </defs>

        {/* Illustrated sun positioned above the clouds (different spot for Scene 7) */}
        <g transform={isPoem ? 'translate(105, 130)' : 'translate(318, 128)'}>
          <circle r="78" fill={`url(#sunHalo-${variant})`} />
          <circle r="31" fill="#f7e5be" opacity="0.96" />
          <circle r="27" fill="#fbf0d6" opacity="0.65" />
        </g>

        {/* Fluffy storybook clouds */}
        {isPoem ? (
          <>
            <g className="storybook-cloud-a" fill="#efe6f3" opacity="0.72">
              <ellipse cx="95" cy="186" rx="58" ry="20" />
              <ellipse cx="64" cy="176" rx="28" ry="18" />
              <ellipse cx="116" cy="172" rx="34" ry="22" />
            </g>
            <g className="storybook-cloud-b" fill="#f5eef7" opacity="0.62">
              <ellipse cx="348" cy="240" rx="64" ry="22" />
              <ellipse cx="318" cy="228" rx="30" ry="19" />
              <ellipse cx="372" cy="226" rx="32" ry="21" />
            </g>
            <g className="storybook-cloud-a" fill="#e9dcef" opacity="0.45">
              <ellipse cx="215" cy="340" rx="70" ry="18" />
              <ellipse cx="192" cy="332" rx="30" ry="15" />
            </g>
          </>
        ) : (
          <>
            <g className="storybook-cloud-a" fill="#f4edf7" opacity="0.78">
              <ellipse cx="318" cy="182" rx="64" ry="22" />
              <ellipse cx="286" cy="170" rx="32" ry="19" />
              <ellipse cx="344" cy="168" rx="30" ry="21" />
            </g>
            <g className="storybook-cloud-b" fill="#eee3f3" opacity="0.64">
              <ellipse cx="96" cy="224" rx="60" ry="20" />
              <ellipse cx="68" cy="212" rx="26" ry="17" />
              <ellipse cx="122" cy="210" rx="32" ry="20" />
            </g>
            <g className="storybook-cloud-a" fill="#e7d9ed" opacity="0.42">
              <ellipse cx="250" cy="650" rx="90" ry="24" />
            </g>
          </>
        )}

        {/* Green botanical grass hills along the bottom */}
        {isPoem ? (
          <>
            <path
              d="M0 748 Q125 696 250 742 T430 726 L430 860 L0 860 Z"
              fill={`url(#hillBack-${variant})`}
            />
            <path
              d="M0 784 Q155 748 310 782 T430 768 L430 860 L0 860 Z"
              fill={`url(#hillFront-${variant})`}
            />
          </>
        ) : (
          <>
            <path
              d="M0 732 Q110 704 220 738 T430 718 L430 860 L0 860 Z"
              fill={`url(#hillBack-${variant})`}
            />
            <path
              d="M0 778 Q140 736 285 774 T430 756 L430 860 L0 860 Z"
              fill={`url(#hillFront-${variant})`}
            />
          </>
        )}

        {/* Gentle hand-drawn grass blades */}
        <g stroke="#a3b797" strokeWidth="1.6" strokeLinecap="round" opacity="0.55">
          <path d="M44 824 Q40 806 34 798" />
          <path d="M52 824 Q55 804 62 796" />
          <path d="M168 830 Q165 812 158 804" />
          <path d="M294 822 Q299 804 307 796" />
          <path d="M366 832 Q362 814 356 806" />
          <path d="M376 832 Q382 814 390 806" />
        </g>

        {/* Tiny lavender meadow specks */}
        <g fill="#dfd0ec" opacity="0.65">
          <circle cx="82" cy="806" r="2.2" />
          <circle cx="132" cy="818" r="1.8" />
          <circle cx="240" cy="812" r="2.2" />
          <circle cx="332" cy="802" r="1.9" />
        </g>
      </svg>
    </div>
  );
}
