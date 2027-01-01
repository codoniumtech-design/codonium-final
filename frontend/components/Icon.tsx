import type { IconName } from "@/lib/site";

const paths: Record<IconName, React.ReactNode> = {
  website: (
    <>
      <rect x="3" y="4.5" width="18" height="15" rx="2" />
      <path d="M3 8.5h18" />
      <circle cx="6" cy="6.5" r="0.6" fill="currentColor" stroke="none" />
      <circle cx="8" cy="6.5" r="0.6" fill="currentColor" stroke="none" />
      <path d="M7 13l3 3-3 3M13 19h4" />
    </>
  ),
  seo: (
    <>
      <circle cx="10.5" cy="10.5" r="6.5" />
      <path d="M15.5 15.5L21 21" />
      <path d="M8 11l1.6 1.6L13.5 9" />
    </>
  ),
  maintenance: (
    <>
      <path d="M14.7 6.3a4 4 0 0 1-5.4 5.4L4 17l3 3 5.3-5.3a4 4 0 0 1 5.4-5.4l-2.6 2.6-2-2z" />
    </>
  ),
  automation: (
    <>
      <rect x="4" y="7" width="16" height="12" rx="2.5" />
      <path d="M9 7V4.5a1.5 1.5 0 0 1 3 0V7M12 7V4.5a1.5 1.5 0 0 1 3 0V7" />
      <circle cx="9" cy="13" r="1" fill="currentColor" stroke="none" />
      <circle cx="15" cy="13" r="1" fill="currentColor" stroke="none" />
      <path d="M9 16.5h6" />
    </>
  ),
  social: (
    <>
      <circle cx="6" cy="12" r="2.3" />
      <circle cx="17.5" cy="6" r="2.3" />
      <circle cx="17.5" cy="18" r="2.3" />
      <path d="M8.1 10.8l7.4-3.6M8.1 13.2l7.4 3.6" />
    </>
  ),
  call: (
    <>
      <path d="M6.6 4.5h3l1.4 4.2-2 1.6a12 12 0 0 0 5.7 5.7l1.6-2 4.2 1.4v3a1.5 1.5 0 0 1-1.6 1.5A16.5 16.5 0 0 1 5 5.1a1.5 1.5 0 0 1 1.6-1.6z" />
    </>
  ),
  quote: (
    <>
      <path d="M4 7h16v8.5H9L4 20z" />
      <path d="M8 10.2h8M8 13h5" />
    </>
  ),
  preview: (
    <>
      <path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z" />
      <circle cx="12" cy="12" r="2.6" />
    </>
  ),
  launch: (
    <>
      <path d="M12 3c2.5 2.3 4 5.6 4 9.2 0 2-0.5 3.6-1 4.8h-6c-0.5-1.2-1-2.8-1-4.8C8 8.6 9.5 5.3 12 3z" />
      <circle cx="12" cy="10.5" r="1.6" />
      <path d="M8.5 16l-2 4M15.5 16l2 4" />
    </>
  ),
  invoice: (
    <>
      <path d="M6 3.5h12v17l-2.5-1.5L13 20.5l-1-1.5-1 1.5-2.5-1.5L6 20.5z" />
      <path d="M8.5 8h7M8.5 11h7M8.5 14h4" />
    </>
  ),
  agreement: (
    <>
      <path d="M7 3.5h10v17l-3-2-2 2-2-2-3 2z" />
      <path d="M9.5 8.5l2 2 3.5-3.5" />
    </>
  ),
  support: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <circle cx="12" cy="12" r="3.3" />
      <path d="M5.5 5.5l3.6 3.6M18.5 5.5l-3.6 3.6M5.5 18.5l3.6-3.6M18.5 18.5l-3.6-3.6" />
    </>
  ),
  shield: (
    <>
      <path d="M12 3l7 3v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6z" />
      <path d="M9 12l2 2 4-4" />
    </>
  ),
};

export default function Icon({
  name,
  className = "h-6 w-6",
}: {
  name: IconName;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      {paths[name]}
    </svg>
  );
}
