import React from 'react';

export default function SceneNavigation({
  onNext,
  label = 'continue',
  ariaLabel,
  variant = 'default',
  className = '',
  showArrow = true
}) {
  const classes = [
    'scene-nav',
    variant === 'paper' ? 'scene-nav--paper' : '',
    className
  ]
    .filter(Boolean)
    .join(' ');

  const handleClick = (event) => {
    event.stopPropagation();
    onNext();
  };

  return (
    <button
      type="button"
      className={classes}
      onClick={handleClick}
      aria-label={ariaLabel || label}
    >
      <span>{label}</span>
      {showArrow && (
        <span className="scene-nav__arrow" aria-hidden="true">
          →
        </span>
      )}
    </button>
  );
}
