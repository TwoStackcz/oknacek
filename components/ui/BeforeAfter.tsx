'use client';
import {useRef, useState, useCallback} from 'react';

interface BeforeAfterProps {
  before: string;
  after: string;
  altBefore?: string;
  altAfter?: string;
}

export function BeforeAfter({before, after, altBefore = 'Before', altAfter = 'After'}: BeforeAfterProps) {
  const [position, setPosition] = useState(50);
  const containerRef = useRef<HTMLDivElement>(null);
  const isDragging = useRef(false);

  const updatePosition = useCallback((clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = Math.max(0, Math.min(clientX - rect.left, rect.width));
    setPosition((x / rect.width) * 100);
  }, []);

  const handlePointerDown = (e: React.PointerEvent) => {
    isDragging.current = true;
    (e.target as HTMLElement).setPointerCapture(e.pointerId);
    updatePosition(e.clientX);
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!isDragging.current) return;
    updatePosition(e.clientX);
  };

  const handlePointerUp = () => {
    isDragging.current = false;
  };

  return (
    <div
      ref={containerRef}
      className="relative overflow-hidden select-none cursor-col-resize"
      style={{aspectRatio: '4/3'}}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerLeave={handlePointerUp}
    >
      {/* Before — dirty (left side, full) */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={before}
        alt={altBefore}
        className="absolute inset-0 w-full h-full object-cover"
        style={{filter: 'sepia(0.35) brightness(0.82)'}}
        draggable={false}
      />

      {/* After — clean (clipped to left of handle) */}
      <div
        className="absolute inset-0 overflow-hidden"
        style={{clipPath: `inset(0 ${100 - position}% 0 0)`}}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={after}
          alt={altAfter}
          className="w-full h-full object-cover"
          draggable={false}
        />
      </div>

      {/* Handle */}
      <div
        data-handle
        className="absolute top-0 bottom-0"
        style={{left: `${position}%`, transform: 'translateX(-50%)'}}
      >
        {/* Vertical line */}
        <div className="absolute inset-y-0 left-1/2 w-px bg-frame -translate-x-1/2" />
        {/* Squeegee icon */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 bg-frame flex items-center justify-center">
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
            {/* Squeegee blade */}
            <rect x="6" y="0" width="2" height="14" fill="white" />
            <rect x="1" y="5" width="12" height="3" rx="1" fill="white" />
          </svg>
        </div>
      </div>
    </div>
  );
}
