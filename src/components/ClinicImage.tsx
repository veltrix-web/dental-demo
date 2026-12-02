import {useState} from 'react';
import {Stethoscope} from 'lucide-react';

interface ClinicImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
  loading?: 'lazy' | 'eager';
}

export function ClinicImage({
  src,
  alt,
  className = '',
  fallbackLabel = 'Kessler Park Dental',
  loading = 'lazy',
}: ClinicImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#0F766E]/10 via-slate-100 to-slate-200/80 text-slate-600 p-6 text-center ${className}`}
      >
        <Stethoscope className="w-8 h-8 text-[#0F766E] mb-2" aria-hidden="true" />
        <span className="text-sm font-medium text-slate-700">{fallbackLabel}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
