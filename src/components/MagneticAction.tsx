import React, { useRef, useState } from 'react';
import { trackConversionEvent, TrackingEventName } from '../utils/analytics';

interface MagneticActionProps {
  href: string;
  children: React.ReactNode;
  className?: string;
  originSection: string;
  eventName?: TrackingEventName;
  external?: boolean;
  onClick?: () => void;
  ariaLabel?: string;
}

export const MagneticAction: React.FC<MagneticActionProps> = ({
  href,
  children,
  className = '',
  originSection,
  eventName = 'whatsapp_click',
  external = true,
  onClick,
  ariaLabel,
}) => {
  const ref = useRef<HTMLAnchorElement | null>(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (typeof window === 'undefined') return;
    if (!window.matchMedia('(pointer: fine)').matches) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const el = ref.current;
    if (!el) return;

    const rect = el.getBoundingClientRect();
    const relX = (e.clientX - (rect.left + rect.width / 2)) / (rect.width / 2);
    const relY = (e.clientY - (rect.top + rect.height / 2)) / (rect.height / 2);
    setOffset({
      x: Math.max(-1, Math.min(1, relX)) * 5,
      y: Math.max(-1, Math.min(1, relY)) * 4,
    });
  };

  const handleMouseLeave = () => {
    setOffset({ x: 0, y: 0 });
  };

  const handleClick = () => {
    trackConversionEvent(eventName, originSection);
    if (onClick) onClick();
  };

  return (
    <a
      ref={ref}
      href={href}
      target={external ? '_blank' : undefined}
      rel={external ? 'noopener noreferrer' : undefined}
      aria-label={ariaLabel}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={handleClick}
      style={{
        transform: `translate3d(${offset.x}px, ${offset.y}px, 0)`,
      }}
      className={`transition-[transform,background-color,box-shadow,border-color] duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] will-change-transform whitespace-nowrap shrink-0 ${className}`}
    >
      {children}
    </a>
  );
};
