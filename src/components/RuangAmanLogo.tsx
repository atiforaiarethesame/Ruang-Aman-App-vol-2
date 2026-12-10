interface RuangAmanLogoProps {
  size?: number;
  className?: string;
}

export function RuangAmanLogo({ size = 36, className = '' }: RuangAmanLogoProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M20 3.5L6.5 9.2V18.8C6.5 27.4 12.25 34.7 20 37.2C27.75 34.7 33.5 27.4 33.5 18.8V9.2L20 3.5Z"
        fill="#15966B"
      />
      <path
        d="M20 3.5V37.2C27.75 34.7 33.5 27.4 33.5 18.8V9.2L20 3.5Z"
        fill="#0B6249"
        fillOpacity="0.35"
      />
      <path
        d="M20 26.8C20 26.8 13.2 22.4 13.2 17.1C13.2 14.9 14.9 13.2 17.05 13.2C18.35 13.2 19.45 13.85 20 14.85C20.55 13.85 21.65 13.2 22.95 13.2C25.1 13.2 26.8 14.9 26.8 17.1C26.8 22.4 20 26.8 20 26.8Z"
        fill="#FFFFFF"
      />
      <path
        d="M12.5 24.2C14.3 27.2 16.95 29.35 20 30.55C23.05 29.35 25.7 27.2 27.5 24.2"
        stroke="#E9F7F0"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}
