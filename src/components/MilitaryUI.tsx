/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';

interface MilitaryButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  variant?: 'cyan' | 'red';
  className?: string;
  disabled?: boolean;
}

export const MilitaryButton: React.FC<MilitaryButtonProps> = ({ 
  children, 
  onClick, 
  variant = 'cyan', 
  className = '',
  disabled = false
}) => {
  const colorClass = variant === 'cyan' ? 'border-military-cyan text-military-cyan hover:bg-military-cyan/10' : 'border-military-red text-military-red hover:bg-military-red/10';
  const glowClass = variant === 'cyan' ? 'hover:shadow-[0_0_15px_rgba(0,180,216,0.3)]' : 'hover:shadow-[0_0_15px_rgba(204,26,26,0.3)]';

  return (
    <motion.button
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      onClick={onClick}
      disabled={disabled}
      className={`
        relative px-6 py-2 font-display text-sm uppercase tracking-widest border-2 
        transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed
        ${colorClass} ${glowClass} ${className}
      `}
      style={{
        clipPath: 'polygon(0 8px, 8px 0, 100% 0, 100% calc(100% - 8px), calc(100% - 8px) 100%, 0 100%)'
      }}
    >
      {children}
    </motion.button>
  );
};

interface HolographicCardProps {
  children: React.ReactNode;
  variant?: 'cyan' | 'red';
  className?: string;
}

export const HolographicCard: React.FC<HolographicCardProps> = ({ 
  children, 
  variant = 'cyan',
  className = ''
}) => {
  const borderColor = variant === 'cyan' ? 'border-military-cyan/30' : 'border-military-red/30';
  
  return (
    <div className={`holographic-card ${borderColor} ${className}`}>
      {children}
    </div>
  );
};

export const SectionTitle: React.FC<{ title: string; subtitle: string; variant?: 'cyan' | 'red' }> = ({ 
  title, 
  subtitle, 
  variant = 'cyan' 
}) => {
  const colorClass = variant === 'cyan' ? 'text-military-cyan' : 'text-military-red';
  const borderColor = variant === 'cyan' ? 'border-military-cyan' : 'border-military-red';

  return (
    <div className="mb-10">
      <div className="flex items-center gap-3 mb-2">
        <div className={`w-2 h-6 ${variant === 'cyan' ? 'bg-military-cyan' : 'bg-military-red'}`} />
        <span className={`font-mono text-xs uppercase tracking-[0.3em] ${colorClass}`}>{subtitle}</span>
      </div>
      <h2 className="text-3xl md:text-4xl font-display uppercase tracking-tight text-white" data-text={title}>
        {title}
      </h2>
      <div className={`w-full h-px mt-4 bg-gradient-to-r from-${variant === 'cyan' ? 'military-cyan' : 'military-red'}/40 to-transparent`} />
    </div>
  );
};

export const TechIcon = ({ symbol }: { symbol: '▲' | '►' | '◆' | '⬡' }) => (
  <span className="font-mono text-military-cyan mr-2">{symbol}</span>
);
