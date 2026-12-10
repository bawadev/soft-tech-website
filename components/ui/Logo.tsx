'use client';

import React from 'react';

interface LogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg';
  /** 'light' is for dark grounds such as the footer, where the gradient's dark end reads at 1.8:1. */
  tone?: 'gradient' | 'light';
}

export const Logo: React.FC<LogoProps> = ({ className = '', size = 'md', tone = 'gradient' }) => {
  const sizeClasses = {
    sm: 'text-xl',
    md: 'text-2xl',
    lg: 'text-3xl',
  };

  return (
    <div className={`font-bold ${tone === 'light' ? 'text-white' : 'text-gradient'} flex items-baseline ${sizeClasses[size]} ${className}`}>
      <span>Soft</span>
      <span
        className={tone === 'light' ? 'mx-0.5 text-primary-300' : 'mx-0.5'}
        style={{
          fontFamily: 'SpaceX, sans-serif',
          fontSize: '1.2em',
          lineHeight: '0.8',
          letterSpacing: '-0.02em'
        }}
      >
        X
      </span>
      <span className="ml-1">World</span>
    </div>
  );
};
