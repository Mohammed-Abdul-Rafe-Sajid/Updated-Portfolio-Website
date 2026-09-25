import { useState } from 'react';
import './ImageWithFallback.css';

interface ImageWithFallbackProps {
  src: string;
  alt: string;
  className?: string;
  fallbackText?: string;
  aspectRatio?: string;
  objectFit?: 'cover' | 'contain' | 'fill';
}

export default function ImageWithFallback({
  src,
  alt,
  className = '',
  fallbackText,
  aspectRatio,
  objectFit = 'cover',
}: ImageWithFallbackProps) {
  const [hasError, setHasError] = useState(false);

  const style: React.CSSProperties = {
    objectFit,
    ...(aspectRatio ? { aspectRatio } : {}),
  };

  if (hasError || !src) {
    return (
      <div
        className={`image-fallback-placeholder ${className}`}
        style={aspectRatio ? { aspectRatio } : undefined}
        title={alt}
        role="img"
        aria-label={alt}
      >
        <span className="image-fallback-placeholder__text">
          {fallbackText || alt || 'Asset Preview'}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      className={`image-with-fallback ${className}`}
      style={style}
      onError={() => setHasError(true)}
    />
  );
}
