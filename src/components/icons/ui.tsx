import type React from 'react';

/**
 * The site's own interface icons: a 16px grid, 1.5px strokes, square caps and mitred
 * corners, to match the sharp 0.25rem radius and the serif headings. Kept to the few
 * the interface needs; text labels carry the rest.
 */
type IconProps = React.SVGProps<SVGSVGElement>;

function makeIcon(name: string, paths: React.ReactNode) {
  function Icon({className, ...props}: IconProps) {
    return (
      <svg
        viewBox="0 0 16 16"
        xmlns="http://www.w3.org/2000/svg"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.5}
        strokeLinecap="square"
        strokeLinejoin="miter"
        className={['icon', `icon-${name}`, className]
          .filter(Boolean)
          .join(' ')}
        {...props}
      >
        {paths}
      </svg>
    );
  }
  Icon.displayName = `${name}Icon`;
  return Icon;
}

export const MailIcon = makeIcon(
  'mail',
  <>
    <path d="M1.75 3.75h12.5v8.5H1.75z" />
    <path d="M1.75 3.75 8 8.75l6.25-5" />
  </>,
);

export const PhoneIcon = makeIcon(
  'phone',
  <>
    <path d="M4.25 1.75h7.5v12.5h-7.5z" />
    <path d="M7.25 11.75h1.5" />
  </>,
);

export const DownloadIcon = makeIcon(
  'download',
  <>
    <path d="M8 1.75v8" />
    <path d="M4.75 6.75 8 10l3.25-3.25" />
    <path d="M2.25 14.25h11.5" />
  </>,
);

export const PrintIcon = makeIcon(
  'print',
  <>
    <path d="M4.25 5.75v-4h7.5v4" />
    <path d="M4.25 11.25h-2.5v-5.5h12.5v5.5h-2.5" />
    <path d="M4.25 9.25h7.5v5h-7.5z" />
  </>,
);

export const SunIcon = makeIcon(
  'sun',
  <>
    <path d="M5.25 5.25h5.5v5.5h-5.5z" />
    <path d="M8 .75v1.5M8 13.75v1.5M.75 8h1.5M13.75 8h1.5M2.75 2.75l1 1M12.25 12.25l1 1M2.75 13.25l1-1M12.25 3.75l1-1" />
  </>,
);

export const MoonIcon = makeIcon(
  'moon',
  <path d="M13.75 10.25A6.25 6.25 0 0 1 5.75 2.25a6.25 6.25 0 1 0 8 8z" />,
);

export const MonitorIcon = makeIcon(
  'monitor',
  <>
    <path d="M1.75 2.75h12.5v8.5H1.75z" />
    <path d="M5.25 14.25h5.5M8 11.25v3" />
  </>,
);

export const ArrowLeftIcon = makeIcon(
  'arrow-left',
  <>
    <path d="M14.25 8H2.25" />
    <path d="M6.25 4 2.25 8l4 4" />
  </>,
);

export const RetryIcon = makeIcon(
  'retry',
  <>
    <path d="M2.25 2.75v3.5h3.5" />
    <path d="M2.75 6.25A5.75 5.75 0 1 1 2.5 10" />
  </>,
);

export const CheckIcon = makeIcon(
  'check',
  <>
    <path d="M1.75 1.75h12.5v12.5H1.75z" />
    <path d="M4.75 8.25 7 10.5l4.25-4.75" />
  </>,
);
