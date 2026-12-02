import {type MouseEvent, type ReactNode, useRef, useState} from 'react';

interface TiltCard3DProps {
  children: ReactNode;
  className?: string;
  onClick?: () => void;
  asButton?: boolean;
  ariaLabel?: string;
}

export function TiltCard3D({
  children,
  className = '',
  onClick,
  asButton = false,
  ariaLabel,
}: TiltCard3DProps) {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const [tilt, setTilt] = useState({rotateX: 0, rotateY: 0, glowX: 50, glowY: 50, active: false});

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const px = x / rect.width;
    const py = y / rect.height;

    const rotateY = (px - 0.5) * 9;
    const rotateX = (0.5 - py) * 9;

    setTilt({
      rotateX,
      rotateY,
      glowX: px * 100,
      glowY: py * 100,
      active: true,
    });
  };

  const handleMouseLeave = () => {
    setTilt((prev) => ({...prev, rotateX: 0, rotateY: 0, active: false}));
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (asButton && onClick && (e.key === 'Enter' || e.key === ' ')) {
      e.preventDefault();
      onClick();
    }
  };

  return (
    <div
      ref={cardRef}
      role={asButton ? 'button' : undefined}
      tabIndex={asButton ? 0 : undefined}
      aria-label={ariaLabel}
      onClick={onClick}
      onKeyDown={handleKeyDown}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: `perspective(1200px) rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg) translateZ(0)`,
        transition: tilt.active
          ? 'transform 120ms cubic-bezier(0.16, 1, 0.3, 1)'
          : 'transform 260ms cubic-bezier(0.16, 1, 0.3, 1)',
      }}
      className={`group relative overflow-hidden rounded-2xl surface-obsidian ${
        asButton
          ? 'cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D6B45B] focus-visible:ring-offset-2 focus-visible:ring-offset-[#080808]'
          : ''
      } ${className}`}
    >
      {/* Interactive golden radial cursor light */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-200"
        style={{
          opacity: tilt.active ? 1 : 0,
          background: `radial-gradient(420px circle at ${tilt.glowX}% ${tilt.glowY}%, rgba(214, 180, 91, 0.14), transparent 60%)`,
        }}
      />
      {/* Subtle top specular hairline */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-[#F2D98A]/35 to-transparent"
      />
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}
