import type { IconProps } from '../types';

export default function Group9Icon({ width = 16, height = 19, className }: IconProps) {
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 16 19"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <rect x="4" width="1" height="2" fill="currentColor" />
      <rect x="12" width="1" height="2" fill="currentColor" />
      <path
        d="M16 18C16 18.5523 15.5523 19 15 19H1C0.447715 19 2.01332e-09 18.5523 0 18V9H16V18ZM7.8916 9.82031C7.56271 10.0232 7.2053 10.1559 6.6875 10.2539V10.8906H7.62598V14.167H6.5127V15H9.62793V14.167H8.65527V9.82031H7.8916ZM12 4H13V2H15C15.5523 2 16 2.44772 16 3V8H0V3C0 2.44772 0.447715 2 1 2H4V4H5V2H12V4Z"
        fill="currentColor"
      />
      <path
        d="M8 9.82031H7.8916C7.56271 10.0232 7.2053 10.1559 6.6875 10.2539V10.8906H7.62598V14.167H6.5127V15H8V19H1C0.447715 19 2.01332e-09 18.5523 0 18V9H8V9.82031ZM8 8H0V3C0 2.44772 0.447715 2 1 2H4V4H5V2H8V8Z"
        fill="currentColor"
        fillOpacity={0.8}
      />
    </svg>
  );
}
