type BrandLogoProps = {
  className?: string;
  markClassName?: string;
  textClassName?: string;
  showText?: boolean;
};

export function BrandLogo({
  className = '',
  markClassName = '',
  textClassName = '',
  showText = true,
}: BrandLogoProps) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <span
        className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border ${markClassName}`}
        aria-hidden="true"
      >
        <svg viewBox="0 0 40 40" className="h-7 w-7" fill="none">
          <path
            d="M12 27c4.8-7.8 11.6-8.4 16-15"
            stroke="currentColor"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <path
            d="M12 27c4.2 1.2 9.4-.6 14-4.8"
            stroke="currentColor"
            strokeWidth="3"
            strokeLinecap="round"
            opacity="0.42"
          />
          <circle cx="12" cy="27" r="3" fill="currentColor" />
          <circle cx="28" cy="12" r="3" fill="currentColor" />
        </svg>
      </span>
      {showText && (
        <span className={`font-sans font-extrabold leading-none tracking-normal ${textClassName}`}>
          Maroc Rahala
        </span>
      )}
    </span>
  );
}
