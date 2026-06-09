interface IconProps {
  src: string;
  alt: string;
  className?: string;
  size?: number;
}

export function Icon({ src, alt, className = '', size = 24 }: IconProps) {
  return (
    <img
      src={src}
      alt={alt}
      className={className}
      style={{
        width: `${size}px`,
        height: `${size}px`,
        filter: 'invert(56%) sepia(18%) saturate(767%) hue-rotate(89deg) brightness(92%) contrast(87%)'
      }}
    />
  );
}
