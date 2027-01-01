import React from 'react';

export default function AnimatedText({
  as: Tag = 'p',
  children,
  className = '',
  delay = 0,
  style = {}
}) {
  return (
    <Tag
      className={`reveal-fade-up ${className}`.trim()}
      style={{ animationDelay: `${delay}ms`, ...style }}
    >
      {children}
    </Tag>
  );
}
