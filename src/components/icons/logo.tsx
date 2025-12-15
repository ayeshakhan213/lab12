import type { SVGProps } from 'react';

export function Logo(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M12 12c-2.209 0-4-1.791-4-4s1.791-4 4-4 4 1.791 4 4-1.791 4-4 4z" />
      <path d="M12 12c2.209 0 4 1.791 4 4s-1.791 4-4 4-4-1.791-4-4 1.791-4 4-4z" />
      <path d="M12 12c-2.209 0-4-1.791-4-4" />
      <path d="M12 12c2.209 0 4 1.791 4 4" />
      <path d="M12 12c-2.209 0-4 1.791-4 4" />
      <path d="M12 12c2.209 0-4-1.791-4-4" />
      <path d="M4 12c0 2.209 1.791 4 4 4" />
      <path d="M20 12c0-2.209-1.791-4-4-4" />
      <path d="m15.5 6.5 1-1" />
      <path d="m8.5 6.5-1-1" />
      <path d="m15.5 17.5 1 1" />
      <path d="m8.5 17.5-1 1" />
    </svg>
  );
}
