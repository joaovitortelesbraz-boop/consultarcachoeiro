type Props = {
  variant?: 'full' | 'mark';
  className?: string;
};

export function Logo({ variant = 'full', className = '' }: Props) {
  if (variant === 'mark') {
    return (
      <svg
        className={className}
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 64 64"
        width="40"
        height="40"
        role="img"
        aria-label="ConsultaR"
      >
        <circle cx="32" cy="32" r="32" fill="#1B2C4F" />
        <g fill="#F18C22">
          <ellipse cx="32" cy="14" rx="5.2" ry="7.5" />
          <ellipse cx="22" cy="17" rx="5" ry="7.2" transform="rotate(-28 22 17)" />
          <ellipse cx="42" cy="17" rx="5" ry="7.2" transform="rotate(28 42 17)" />
          <ellipse cx="15.5" cy="24" rx="4.6" ry="6.6" transform="rotate(-48 15.5 24)" />
          <ellipse cx="48.5" cy="24" rx="4.6" ry="6.6" transform="rotate(48 48.5 24)" />
          <ellipse cx="26" cy="22" rx="4.2" ry="5.8" transform="rotate(-12 26 22)" />
          <ellipse cx="38" cy="22" rx="4.2" ry="5.8" transform="rotate(12 38 22)" />
        </g>
        <path
          fill="#FFFFFF"
          d="M32 22c-2.4 0-4.3 1.9-4.3 4.3v6.2c-4.8 1.4-8.2 5.2-8.2 9.8v2.2h4.2v-2.2c0-2.8 2.5-5.2 6.2-5.9v16.1h4.2V36.4c3.7.7 6.2 3.1 6.2 5.9v2.2h4.2v-2.2c0-4.6-3.4-8.4-8.2-9.8v-6.2C36.3 23.9 34.4 22 32 22z"
        />
      </svg>
    );
  }

  return (
    <span className={`logo ${className}`.trim()}>
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 64 64"
        width="42"
        height="42"
        aria-hidden="true"
      >
        <circle cx="32" cy="32" r="32" fill="#1B2C4F" />
        <g fill="#F18C22">
          <ellipse cx="32" cy="14" rx="5.2" ry="7.5" />
          <ellipse cx="22" cy="17" rx="5" ry="7.2" transform="rotate(-28 22 17)" />
          <ellipse cx="42" cy="17" rx="5" ry="7.2" transform="rotate(28 42 17)" />
          <ellipse cx="15.5" cy="24" rx="4.6" ry="6.6" transform="rotate(-48 15.5 24)" />
          <ellipse cx="48.5" cy="24" rx="4.6" ry="6.6" transform="rotate(48 48.5 24)" />
          <ellipse cx="26" cy="22" rx="4.2" ry="5.8" transform="rotate(-12 26 22)" />
          <ellipse cx="38" cy="22" rx="4.2" ry="5.8" transform="rotate(12 38 22)" />
        </g>
        <path
          fill="#FFFFFF"
          d="M32 22c-2.4 0-4.3 1.9-4.3 4.3v6.2c-4.8 1.4-8.2 5.2-8.2 9.8v2.2h4.2v-2.2c0-2.8 2.5-5.2 6.2-5.9v16.1h4.2V36.4c3.7.7 6.2 3.1 6.2 5.9v2.2h4.2v-2.2c0-4.6-3.4-8.4-8.2-9.8v-6.2C36.3 23.9 34.4 22 32 22z"
        />
      </svg>
      <span className="logo__text">
        <span className="logo__name">ConsultaR</span>
        <span className="logo__place">Cachoeiro</span>
      </span>
    </span>
  );
}
