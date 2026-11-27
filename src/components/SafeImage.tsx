import {useState} from 'react';
import {PenTool} from 'lucide-react';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  loading?: 'lazy' | 'eager';
  fetchPriority?: 'high' | 'low' | 'auto';
  width?: number;
  height?: number;
}

export function SafeImage({
  src,
  alt,
  className = '',
  fallbackTitle = 'M&H Crafting',
  loading = 'lazy',
  fetchPriority = 'auto',
  width,
  height,
}: SafeImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-[#EDE3D5] text-[#6B6560] p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <PenTool className="w-7 h-7 text-[#B76E79] mb-2" strokeWidth={1.5} />
        <span className="font-serif text-base text-[#171515]">{fallbackTitle}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      width={width}
      height={height}
      loading={loading}
      decoding={loading === 'eager' ? 'sync' : 'async'}
      fetchPriority={fetchPriority}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={`max-w-full ${className}`}
    />
  );
}
