import React from 'react';

export default function SceneWrapper({
  children,
  className = '',
  scrollable = false,
  ariaLabel,
  onClick,
  onKeyDown,
  tabIndex
}) {
  const classes = ['scene', scrollable ? 'scene--scrollable' : '', className]
    .filter(Boolean)
    .join(' ');

  return (
    <section
      className={classes}
      aria-label={ariaLabel}
      onClick={onClick}
      onKeyDown={onKeyDown}
      tabIndex={tabIndex}
    >
      {children}
    </section>
  );
}
