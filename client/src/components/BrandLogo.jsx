export default function BrandLogo({ className = 'h-10 w-10' }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 64 64"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="mmShield" x1="8" y1="4" x2="56" y2="60" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#1D4ED8" />
          <stop offset="100%" stopColor="#0F172A" />
        </linearGradient>
        <linearGradient id="mmAccent" x1="16" y1="20" x2="48" y2="44" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#34D399" />
          <stop offset="100%" stopColor="#10B981" />
        </linearGradient>
      </defs>
      <path
        d="M32 4L54 12V30C54 44.5 44.4 55.8 32 60C19.6 55.8 10 44.5 10 30V12L32 4Z"
        fill="url(#mmShield)"
        stroke="#60A5FA"
        strokeWidth="2"
      />
      <path
        d="M17 34.5L21 25.5C21.8 23.8 23.5 22.8 25.3 22.8H38.7C40.5 22.8 42.2 23.8 43 25.5L47 34.5V39.5C47 40.6 46.1 41.5 45 41.5H43C41.9 41.5 41 40.6 41 39.5V38.2H23V39.5C23 40.6 22.1 41.5 21 41.5H19C17.9 41.5 17 40.6 17 39.5V34.5Z"
        fill="#FFFFFF"
      />
      <path d="M23.2 26.2H40.8L43.2 31.5H20.8L23.2 26.2Z" fill="#1E3A8A" />
      <circle cx="21.5" cy="35" r="1.8" fill="url(#mmAccent)" />
      <circle cx="42.5" cy="35" r="1.8" fill="url(#mmAccent)" />
      <path
        d="M26 16.5L30.2 20.2L38.5 13"
        stroke="url(#mmAccent)"
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
