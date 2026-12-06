const Mark = ({ className = 'h-7 w-7' }) => (
  <svg viewBox="0 0 32 32" className={className} fill="none" aria-hidden="true">
    <path
      d="M7 14.5h14.5c0 4.2-3.1 7.5-7.25 7.5S7 18.7 7 14.5Z"
      stroke="currentColor"
      strokeWidth="1.75"
    />
    <path
      d="M21.5 16.5h2.2a2.8 2.8 0 0 1 0 5.6H21.5"
      stroke="currentColor"
      strokeWidth="1.75"
    />
    <path
      d="M12 9.5c.4 1.8 1.8 1.8 2.2 0"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
    />
    <path
      d="M16.5 8.2c.4 1.8 1.8 1.8 2.2 0"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
    />
  </svg>
);

export default Mark;
