interface IconProps {
  className?: string;
}

/** Hand-ish squeegee — main weapon against šmouhy */
export function SqueegeeIcon({className}: IconProps) {
  return (
    <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
      <rect x="21" y="4" width="6" height="26" rx="2" fill="#FF6B00" stroke="#111" strokeWidth="2.5" />
      <rect x="8" y="26" width="32" height="9" rx="3" fill="#111" />
      <rect x="8" y="26" width="32" height="4" rx="2" fill="#38BDF8" />
      <path d="M14 35 L34 35 L31 43 L17 43 Z" fill="#F8FAFC" stroke="#111" strokeWidth="2.5" strokeLinejoin="round" />
    </svg>
  );
}

/** Soap bubble with a tiny grinning face */
export function BubbleIcon({className}: IconProps) {
  return (
    <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
      <circle cx="24" cy="24" r="18" fill="#7CFFCB" stroke="#111" strokeWidth="2.5" />
      <circle cx="17" cy="17" r="4" fill="#F8FAFC" opacity="0.8" />
      <circle cx="19" cy="21" r="2" fill="#111" />
      <circle cx="29" cy="21" r="2" fill="#111" />
      <path d="M19 28c2 2.5 8 2.5 10 0" stroke="#111" strokeWidth="2" strokeLinecap="round" fill="none" />
    </svg>
  );
}

/** Four-point sparkle — pop accent for hovers/reveals */
export function SparkleIcon({className}: IconProps) {
  return (
    <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
      <path
        d="M24 4 L28 20 L44 24 L28 28 L24 44 L20 28 L4 24 L20 20 Z"
        fill="#FFE45E"
        stroke="#111"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** Bucket with sunglasses — confident mascot */
export function BucketIcon({className}: IconProps) {
  return (
    <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
      <path d="M11 18 L37 18 L33 42 L15 42 Z" fill="#38BDF8" stroke="#111" strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M14 12 C14 8 34 8 34 12" stroke="#111" strokeWidth="2.5" fill="none" strokeLinecap="round" />
      <rect x="14" y="22" width="9" height="5.5" rx="1.5" fill="#111" />
      <rect x="25" y="22" width="9" height="5.5" rx="1.5" fill="#111" />
      <path d="M23 24.5 L25 24.5" stroke="#111" strokeWidth="2" />
      <circle cx="20" cy="35" r="2" fill="#FFE45E" />
      <circle cx="28" cy="36" r="1.4" fill="#FFE45E" />
    </svg>
  );
}

/** Loose hand-drawn arrow for doodle annotations */
export function DoodleArrowIcon({className}: IconProps) {
  return (
    <svg viewBox="0 0 64 32" fill="none" className={className} aria-hidden="true">
      <path
        d="M4 12 C 18 22, 34 4, 46 16"
        stroke="#111"
        strokeWidth="2.5"
        strokeLinecap="round"
        fill="none"
      />
      <path d="M38 8 L48 16 L37 23" stroke="#111" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
    </svg>
  );
}

/** Window with a grin — happy clean-glass character */
export function HappyWindowIcon({className}: IconProps) {
  return (
    <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
      <rect x="6" y="6" width="36" height="36" rx="6" fill="#F8FAFC" stroke="#111" strokeWidth="2.5" />
      <line x1="24" y1="6" x2="24" y2="42" stroke="#111" strokeWidth="2" />
      <line x1="6" y1="24" x2="42" y2="24" stroke="#111" strokeWidth="2" />
      <circle cx="16" cy="16" r="2" fill="#111" />
      <circle cx="32" cy="16" r="2" fill="#111" />
      <path d="M14 32 Q 24 40 34 32" stroke="#FF6B00" strokeWidth="2.5" fill="none" strokeLinecap="round" />
    </svg>
  );
}

/** Droplet with a wink — freshness accent */
export function DropletIcon({className}: IconProps) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
      <path d="M16 3 C16 3 6 16 6 22 a10 10 0 0 0 20 0 C26 16 16 3 16 3Z" fill="#38BDF8" stroke="#111" strokeWidth="2.5" strokeLinejoin="round" />
      <circle cx="13" cy="22" r="2.4" fill="#F8FAFC" opacity="0.85" />
    </svg>
  );
}
