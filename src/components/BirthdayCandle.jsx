import React, { useState, useRef, useEffect } from 'react';

export default function BirthdayCandle({ onExtinguished }) {
  const [status, setStatus] = useState('lit'); // 'lit' | 'blowing' | 'out'
  const timerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const handleBlowOut = (event) => {
    event.stopPropagation();
    if (status !== 'lit') return;

    setStatus('blowing');
    timerRef.current = setTimeout(() => {
      setStatus('out');
      if (onExtinguished) onExtinguished();
    }, 760);
  };

  return (
    <div className="candle">
      <button
        type="button"
        className="candle__flame-hit"
        onClick={handleBlowOut}
        disabled={status !== 'lit'}
        aria-label={status === 'lit' ? 'Tap the candle flame to blow it out' : 'Candle extinguished'}
      >
        <span
          className={`candle__glow ${status === 'out' ? 'candle__glow--out' : ''}`}
          aria-hidden="true"
        />

        {/* Flame SVG */}
        <svg
          className={[
            'candle__flame',
            status === 'blowing' ? 'candle__flame--blowing' : '',
            status === 'out' ? 'candle__flame--out' : ''
          ]
            .filter(Boolean)
            .join(' ')}
          viewBox="0 0 24 40"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <path
            d="M12 2 C17 11, 22 18, 22 26 C22 33, 17.5 38, 12 38 C6.5 38, 2 33, 2 26 C2 18, 7 11, 12 2 Z"
            fill="#f2a96b"
          />
          <path
            d="M12 11 C15 17, 17.5 22, 17.5 27 C17.5 31.5, 15 34.5, 12 34.5 C9 34.5, 6.5 31.5, 6.5 27 C6.5 22, 9 17, 12 11 Z"
            fill="#fff2c6"
          />
        </svg>

        {/* Rising smoke trails once extinguished */}
        {status === 'out' && (
          <>
            <svg
              className="candle__smoke"
              viewBox="0 0 28 72"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              <path
                d="M14 68 C8 54, 21 42, 13 26 C7 14, 17 8, 14 2"
                stroke="#8e7d9d"
                strokeWidth="2.4"
                strokeLinecap="round"
                opacity="0.55"
              />
            </svg>
            <svg
              className="candle__smoke candle__smoke--two"
              viewBox="0 0 28 72"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              <path
                d="M14 68 C20 52, 8 40, 16 24 C20 14, 12 6, 15 2"
                stroke="#a595b3"
                strokeWidth="1.8"
                strokeLinecap="round"
                opacity="0.4"
              />
            </svg>
          </>
        )}
      </button>

      {/* Candle wick, pastel body, wax drip & saucer */}
      <svg
        className="candle__svg"
        viewBox="0 0 88 124"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="candleBodyGrad" x1="24" y1="24" x2="64" y2="104" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#fdf6fa" />
            <stop offset="55%" stopColor="#e8d4e5" />
            <stop offset="100%" stopColor="#d7bed8" />
          </linearGradient>
        </defs>

        {/* Wick */}
        <path
          d="M44 10 C43.5 16, 44.5 19, 44 24"
          stroke="#4d3d54"
          strokeWidth="2.3"
          strokeLinecap="round"
        />

        {/* Candle cylinder */}
        <rect
          x="26"
          y="24"
          width="36"
          height="78"
          rx="8"
          fill="url(#candleBodyGrad)"
          stroke="#c3a7c7"
          strokeWidth="1"
        />

        {/* Soft diagonal pastel ribbon */}
        <path d="M26 48 L62 34 L62 41 L26 55 Z" fill="#ffffff" opacity="0.34" />
        <path d="M26 70 L62 56 L62 63 L26 77 Z" fill="#ffffff" opacity="0.28" />

        {/* Wax drips along top rim */}
        <path
          d="M26 28 C30 24, 38 24, 44 24 C50 24, 58 24, 62 28 L62 33 C59 35, 56 32, 54 38 C53 42, 49 42, 48 37 C47 32, 42 31, 40 36 C38 41, 34 40, 33 34 C32 30, 28 31, 26 33 Z"
          fill="#fbf6f0"
          opacity="0.92"
        />

        {/* Porcelain holder plate */}
        <ellipse cx="44" cy="105" rx="34" ry="8.5" fill="#e6dce9" stroke="#c3b1cb" strokeWidth="1" />
        <ellipse cx="44" cy="103" rx="28" ry="5.5" fill="#f7f1f8" />
      </svg>
    </div>
  );
}
