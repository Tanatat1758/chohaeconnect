import React, { useState } from 'react';
import { MapPin } from 'lucide-react';

interface PlaceVisualProps {
  imageUrl?: string;
  illustrationType?: 'market' | 'pavilion';
  alt: string;
  title?: string;
  className?: string;
  imgClassName?: string;
  priority?: boolean;
}

function EditorialPlateIllustration({
  type,
}: {
  type: 'market' | 'pavilion';
}) {
  return (
    <div className="relative h-full w-full overflow-hidden bg-[#ECE6DA] text-[#1A1816] select-none">
      <svg
        viewBox="0 0 400 260"
        preserveAspectRatio="xMidYMid slice"
        className="h-full w-full"
        aria-hidden="true"
      >
        <defs>
          <pattern
            id={`grid-${type}`}
            width="24"
            height="24"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 24 0 L 0 0 0 24"
              fill="none"
              stroke="#DDD4C3"
              strokeWidth="0.7"
            />
          </pattern>
        </defs>
        <rect width="400" height="260" fill={`url(#grid-${type})`} />
        {type === 'market' ? (
          <g stroke="#1A1816" fill="none" strokeLinecap="round" strokeLinejoin="round">
            <path
              d="M0 175 Q90 120 190 155 T400 140"
              stroke="#A16207"
              strokeWidth="1.6"
              opacity="0.5"
            />
            <path d="M55 135 L200 58 L345 135 Z" fill="#FAF8F4" strokeWidth="2.2" />
            <path d="M85 135 L200 78 L315 135" stroke="#A16207" strokeWidth="1.6" />
            <line x1="95" y1="135" x2="95" y2="215" strokeWidth="2.2" />
            <line x1="200" y1="135" x2="200" y2="215" strokeWidth="1.5" />
            <line x1="305" y1="135" x2="305" y2="215" strokeWidth="2.2" />
            <ellipse cx="145" cy="196" rx="26" ry="11" fill="#F2EEE6" strokeWidth="1.8" />
            <path d="M119 196 Q145 224 171 196" fill="#A16207" fillOpacity="0.24" strokeWidth="1.8" />
            <ellipse cx="255" cy="196" rx="24" ry="10" fill="#F2EEE6" strokeWidth="1.8" />
            <path d="M231 196 Q255 220 279 196" fill="#1B365D" fillOpacity="0.2" strokeWidth="1.8" />
            <circle cx="135" cy="154" r="9" fill="#CA8A04" fillOpacity="0.32" stroke="#A16207" strokeWidth="1.5" />
            <circle cx="265" cy="154" r="9" fill="#CA8A04" fillOpacity="0.32" stroke="#A16207" strokeWidth="1.5" />
            <line x1="40" y1="215" x2="360" y2="215" strokeWidth="1.8" />
          </g>
        ) : (
          <g stroke="#1A1816" fill="none" strokeLinecap="round" strokeLinejoin="round">
            <path d="M0 198 Q100 185 200 200 T400 194" stroke="#1B365D" strokeWidth="1.8" opacity="0.45" />
            <path d="M0 218 Q120 206 230 220 T400 214" stroke="#1B365D" strokeWidth="1.3" opacity="0.32" />
            <path d="M85 128 L200 54 L315 128 Z" fill="#FAF8F4" strokeWidth="2.2" />
            <path d="M188 54 L200 38 L212 54" stroke="#A16207" strokeWidth="1.8" />
            <rect x="112" y="128" width="176" height="58" fill="#FAF8F4" fillOpacity="0.78" strokeWidth="2" />
            <circle cx="200" cy="164" r="14" fill="#A16207" fillOpacity="0.24" strokeWidth="1.8" />
            <path d="M214 162 Q226 158 223 169" strokeWidth="1.8" />
            <line x1="60" y1="186" x2="340" y2="186" strokeWidth="2" />
            <circle cx="62" cy="112" r="26" fill="#A16207" fillOpacity="0.12" stroke="#5C5750" strokeWidth="1.3" />
            <circle cx="338" cy="106" r="30" fill="#1B365D" fillOpacity="0.1" stroke="#5C5750" strokeWidth="1.3" />
          </g>
        )}
      </svg>
    </div>
  );
}

export const PlaceVisual: React.FC<PlaceVisualProps> = ({
  imageUrl,
  illustrationType,
  alt,
  title,
  className = '',
  imgClassName = '',
  priority = false,
}) => {
  const [hasError, setHasError] = useState(false);

  if (imageUrl && !hasError) {
    return (
      <div className={`relative overflow-hidden bg-[#ECE6DA] ${className}`}>
        <img
          src={imageUrl}
          alt={alt}
          referrerPolicy="no-referrer"
          loading={priority ? 'eager' : 'lazy'}
          onError={() => setHasError(true)}
          className={`h-full w-full object-cover ${imgClassName}`}
        />
      </div>
    );
  }

  if (illustrationType) {
    return (
      <div className={`relative overflow-hidden ${className}`}>
        <EditorialPlateIllustration type={illustrationType} />
      </div>
    );
  }

  // Fallback container if image fails
  return (
    <div
      className={`relative flex flex-col items-center justify-center gap-2 overflow-hidden bg-[#EBE5D9] p-6 text-center text-[#5C5750] ${className}`}
    >
      <MapPin className="h-6 w-6 text-[#A16207]" aria-hidden="true" />
      <span className="text-sm font-medium text-[#1A1816]">{title || alt}</span>
    </div>
  );
};
