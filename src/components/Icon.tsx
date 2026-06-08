import type { IconProps } from '../types';

export default function Icon({ width = 18, height = 18, className }: IconProps) {
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 18 18"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M10 0C11.1046 0 12 0.895431 12 2V3H15C16.1046 3 17 3.89543 17 5V9.25684C16.0491 8.47157 14.8296 8 13.5 8C10.4624 8 8 10.4624 8 13.5C8 14.4005 8.21789 15.2497 8.60156 16H2C0.895431 16 4.02666e-08 15.1046 0 14V5C0 3.89543 0.895431 3 2 3H5V2C5 0.895431 5.89543 4.83192e-08 7 0H10ZM7 1.5C6.72386 1.5 6.5 1.72386 6.5 2V3H10.5V2C10.5 1.72386 10.2761 1.5 10 1.5H7Z"
        fill="currentColor"
        fillOpacity={0.5}
      />
      <path
        d="M13.5 9C15.9853 9 18 11.0147 18 13.5C18 15.9853 15.9853 18 13.5 18C11.0147 18 9 15.9853 9 13.5C9 11.0147 11.0147 9 13.5 9ZM13 11V13.293C13 13.5184 13.0896 13.7342 13.249 13.8936L15.1025 15.7471L15.5967 15.2529L13.7432 13.3994C13.7151 13.3713 13.6992 13.3327 13.6992 13.293V11H13Z"
        fill="currentColor"
        fillOpacity={0.5}
      />
      <path
        d="M9 1.5H7C6.72386 1.5 6.5 1.72386 6.5 2V3H9V10.3389C8.37053 11.2333 8 12.3232 8 13.5C8 14.4005 8.21789 15.2497 8.60156 16H2C0.895431 16 4.02666e-08 15.1046 0 14V5C0 3.89543 0.895431 3 2 3H5V2C5 0.895431 5.89543 4.83192e-08 7 0H9V1.5Z"
        fill="currentColor"
      />
    </svg>
  );
}
