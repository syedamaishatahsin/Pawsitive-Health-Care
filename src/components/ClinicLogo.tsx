export function ClinicLogo({ className = 'h-8 w-8' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect width="40" height="40" rx="12" fill="#012d1d" />
      <path
        d="M20 7.5C25.2 7.5 29.5 10.7 30.8 15.2C32.2 20 30.2 26.7 20 32.5C9.8 26.7 7.8 20 9.2 15.2C10.5 10.7 14.8 7.5 20 7.5Z"
        fill="#1b4332"
        stroke="#92f7c3"
        strokeWidth="1.5"
      />
      <ellipse cx="15.2" cy="16.2" rx="1.7" ry="2.2" fill="#92f7c3" />
      <ellipse cx="20" cy="14.2" rx="1.7" ry="2.2" fill="#92f7c3" />
      <ellipse cx="24.8" cy="16.2" rx="1.7" ry="2.2" fill="#92f7c3" />
      <path
        d="M15.4 22.8C15.4 20.4 17.5 18.8 20 18.8C22.5 18.8 24.6 20.4 24.6 22.8C24.6 24.6 23.1 25.8 21.5 25.5C20.5 25.3 19.5 25.3 18.5 25.5C16.9 25.8 15.4 24.6 15.4 22.8Z"
        fill="#ffffff"
      />
      <path d="M20 20.4V24M18.2 22.2H21.8" stroke="#006c48" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}
