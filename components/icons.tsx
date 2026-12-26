import type { ReactNode, SVGProps } from "react";

export type IconName =
  | "users"
  | "code"
  | "building"
  | "coins"
  | "bridge"
  | "search"
  | "screen"
  | "messages"
  | "check"
  | "mail"
  | "phone"
  | "pin"
  | "arrow";

const iconPaths: Record<IconName, ReactNode> = {
  users: (
    <>
      <circle cx="9" cy="8" r="3" />
      <path d="M3.5 19c.4-3.1 2.2-5 5.5-5s5.1 1.9 5.5 5" />
      <path d="M16 5.5a3 3 0 0 1 0 5.8M17 14c2.2.5 3.4 2.1 3.6 4.5" />
    </>
  ),
  code: (
    <>
      <path d="m8 7-5 5 5 5M16 7l5 5-5 5M14 4l-4 16" />
    </>
  ),
  building: (
    <>
      <path d="M4 20V5l8-2 8 2v15M8 8h1m6 0h1M8 12h1m6 0h1M8 16h1m6 0h1M2 20h20" />
      <path d="M10 20v-3h4v3" />
    </>
  ),
  coins: (
    <>
      <ellipse cx="9" cy="7" rx="6" ry="3" />
      <path d="M3 7v5c0 1.7 2.7 3 6 3 1 0 2-.1 2.8-.4M3 12c0 1.7 2.7 3 6 3" />
      <path d="M15 11.5c-3.3 0-6 1.3-6 3v4c0 1.7 2.7 3 6 3s6-1.3 6-3v-4c0-1.7-2.7-3-6-3Z" />
      <path d="M9 14.5c0 1.7 2.7 3 6 3s6-1.3 6-3" />
    </>
  ),
  bridge: (
    <>
      <path d="M3 18c4-8 14-8 18 0M6 18l6-12 6 12M3 18h18" />
    </>
  ),
  search: (
    <>
      <circle cx="10.5" cy="10.5" r="6.5" />
      <path d="m16 16 4 4" />
    </>
  ),
  screen: (
    <>
      <rect x="3" y="4" width="18" height="13" rx="2" />
      <path d="M8 21h8m-4-4v4m-5-9 3-3 2 2 4-4" />
    </>
  ),
  messages: (
    <>
      <path d="M4 5h16v11H9l-5 4V5Z" />
      <path d="M8 9h8m-8 4h5" />
    </>
  ),
  check: (
    <>
      <path d="m5 12 4 4L19 6" />
      <circle cx="12" cy="12" r="9" />
    </>
  ),
  mail: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m4 7 8 6 8-6" />
    </>
  ),
  phone: (
    <>
      <path d="M7 3H5a2 2 0 0 0-2 2c0 8.8 7.2 16 16 16a2 2 0 0 0 2-2v-2l-5-2-2 3a14 14 0 0 1-6-6l3-2-2-5Z" />
    </>
  ),
  pin: (
    <>
      <path d="M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 1 1 14 0Z" />
      <circle cx="12" cy="10" r="2" />
    </>
  ),
  arrow: (
    <>
      <path d="M5 19 19 5M7 5h12v12" />
    </>
  ),
};

export function Icon({
  name,
  ...props
}: SVGProps<SVGSVGElement> & { name: IconName }) {
  return (
    <svg
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.7"
      viewBox="0 0 24 24"
      {...props}
    >
      {iconPaths[name]}
    </svg>
  );
}
