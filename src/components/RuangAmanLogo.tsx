interface RuangAmanLogoProps {
  size?: number;
  className?: string;
}

export function RuangAmanLogo({ size = 38, className = '' }: RuangAmanLogoProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 44 44"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M22 4L7 10.2V20.5C7 29.8 13.3 37.8 22 40.5C30.7 37.8 37 29.8 37 20.5V10.2L22 4Z"
        fill="#15966B"
        stroke="#20332D"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      <path
        d="M22 5.4V39C29.8 36.5 35.6 29 35.6 20.5V11.1L22 5.4Z"
        fill="#0B6249"
        fillOpacity="0.32"
      />
      <path
        d="M22 28.4C22 28.4 14.4 23.5 14.4 17.8C14.4 15.3 16.3 13.5 18.7 13.5C20.2 13.5 21.4 14.2 22 15.3C22.6 14.2 23.8 13.5 25.3 13.5C27.7 13.5 29.6 15.3 29.6 17.8C29.6 23.5 22 28.4 22 28.4Z"
        fill="#FFFFFF"
        stroke="#20332D"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path
        d="M14 25.8C16 29 18.8 31.3 22 32.6C25.2 31.3 28 29 30 25.8"
        stroke="#F5C451"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
    </svg>
  );
}
