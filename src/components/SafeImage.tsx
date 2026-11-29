import { useState } from 'react';
import { PawPrint } from 'lucide-react';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
}

export function SafeImage({
  src,
  alt,
  className = '',
  fallbackTitle,
}: SafeImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError || !src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#e0e3e8] via-[#f1f4f9] to-[#c1ecd4] text-[#012d1d] p-4 text-center ${className}`}
      >
        <PawPrint className="w-8 h-8 text-[#006c48] mb-1.5" aria-hidden="true" />
        <span className="text-xs font-semibold text-[#181c20] max-w-[180px] truncate">
          {fallbackTitle || alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
