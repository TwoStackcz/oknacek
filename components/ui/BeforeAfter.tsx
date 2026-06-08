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
  const wasDragged = useRef(false);

  const updatePosition = useCallback((clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = Math.max(0, Math.min(clientX - rect.left, rect.width));
    setPosition((x / rect.width) * 100);
  }, []);

  const handlePointerDown = (e: React.PointerEvent) => {
    isDragging.current = true;
    wasDragged.current = false;
    (e.target as HTMLElement).setPointerCapture(e.pointerId);
    updatePosition(e.clientX);
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!isDragging.current) return;
    wasDragged.current = true;
    updatePosition(e.clientX);
  };

  const handlePointerUp = () => {
    isDragging.current = false;
  };

  const handleClick = (e: React.MouseEvent) => {
    if (wasDragged.current) {
      e.stopPropagation();
      wasDragged.current = false;
    }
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
      onClick={handleClick}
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
        <div className="absolute inset-y-0 left-1/2 w-0.5 bg-ink -translate-x-1/2" />
        {/* Squeegee handle puck */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-hustle border-2.5 border-ink flex items-center justify-center shadow-[3px_3px_0_0_#111]">
          <svg width="16" height="16" viewBox="0 0 14 14" fill="none" aria-hidden="true">
            <rect x="6" y="0" width="2" height="14" fill="white" />
            <rect x="1" y="5" width="12" height="3" rx="1" fill="white" />
          </svg>
        </div>
        {/* "táhni mě" label */}
        <span className="absolute top-2 left-1/2 -translate-x-1/2 sticker-label inline-block px-2 py-0.5 whitespace-nowrap">
          <span className="label-mono text-ink text-[9px]">táhni mě</span>
        </span>
      </div>
    </div>
  );
}
