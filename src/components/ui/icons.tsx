import type { SVGProps } from "react";

export function ArrowRight(props: SVGProps<SVGSVGElement>) {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden {...props}>
      <path
        d="M3 8h10m0 0L8.5 3.5M13 8l-4.5 4.5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function TelegramIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden {...props}>
      <path
        d="M21.5 4.2L2.8 11.5c-.9.3-.9 1.5 0 1.8l4.3 1.4 1.8 5.7c.2.8 1.2 1 1.7.4l2.4-2.6 4.5 3.3c.7.5 1.7.1 1.9-.7l3.1-15.4c.2-1-.7-1.8-1.6-1.2zM10 15.5l-.5 3-1.4-4.3 9.8-7.5L10 15.5z"
        fill="currentColor"
      />
    </svg>
  );
}

export function VKIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden {...props}>
      <path
        d="M13.2 17.6c-5.8 0-9.2-4-9.3-10.6h2.9c.1 4.8 2.2 6.8 3.9 7.2V7h2.7v4.1c1.7-.2 3.5-2.1 4.1-4.1h2.7c-.5 2.5-2.4 4.5-3.7 5.2 1.3.6 3.5 2.3 4.3 5.4h-3c-.7-2.2-2.3-3.9-4.4-4.1v4.1h-.2z"
        fill="currentColor"
      />
    </svg>
  );
}

export function WhatsAppIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden {...props}>
      <path
        d="M17.5 14.4c-.3-.2-1.8-.9-2-1s-.5-.1-.7.1c-.2.3-.8 1-1 1.2-.2.2-.4.2-.7 0-.3-.2-1.3-.5-2.4-1.5-.9-.8-1.5-1.8-1.7-2.1-.2-.3 0-.5.1-.6.1-.1.3-.4.4-.5.1-.2.2-.3.3-.5.1-.2 0-.4 0-.5-.1-.2-.7-1.6-.9-2.2-.2-.6-.5-.5-.7-.5H7.7c-.2 0-.5.1-.8.4-.3.3-1.1 1-1.1 2.5s1.1 2.9 1.3 3.2c.1.2 2.2 3.4 5.3 4.7.7.3 1.3.5 1.8.6.8.2 1.5.2 2 .1.6-.1 1.8-.7 2.1-1.5.2-.7.2-1.3.2-1.5-.1-.1-.3-.2-.5-.3zM12 22c-1.8 0-3.4-.5-4.9-1.3L3 22l1.3-4C3.5 16.5 3 14.9 3 13c0-5 4-9 9-9s9 4 9 9-4 9-9 9z"
        fill="currentColor"
      />
    </svg>
  );
}

export function ChatIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden {...props}>
      <path
        d="M4 6a3 3 0 013-3h10a3 3 0 013 3v8a3 3 0 01-3 3h-4.5L7 21.5V17H7a3 3 0 01-3-3V6z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <circle cx="9" cy="10" r="1" fill="currentColor" />
      <circle cx="12" cy="10" r="1" fill="currentColor" />
      <circle cx="15" cy="10" r="1" fill="currentColor" />
    </svg>
  );
}

export function MaxIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden {...props}>
      <path
        d="M4.5 18 4.5 6 8 6l4 7 4-7 3.5 0 0 12-3 0 0-6.8L13 16l-2 0-3.5-4.8 0 6.8z"
        fill="currentColor"
      />
    </svg>
  );
}

export function GlobeIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden {...props}>
      <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.6" />
      <path d="M3 12h18M12 3c2.5 3 2.5 15 0 18M12 3c-2.5 3-2.5 15 0 18" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  );
}

/* PS symbols — tiny decorative glyphs */
export function PSTriangle(props: SVGProps<SVGSVGElement>) {
  return (
    <svg width="10" height="10" viewBox="0 0 10 10" fill="none" aria-hidden {...props}>
      <path d="M5 1 9 9 1 9z" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round" />
    </svg>
  );
}
export function PSCircle(props: SVGProps<SVGSVGElement>) {
  return (
    <svg width="10" height="10" viewBox="0 0 10 10" fill="none" aria-hidden {...props}>
      <circle cx="5" cy="5" r="3.8" stroke="currentColor" strokeWidth="1.2" />
    </svg>
  );
}
export function PSCross(props: SVGProps<SVGSVGElement>) {
  return (
    <svg width="10" height="10" viewBox="0 0 10 10" fill="none" aria-hidden {...props}>
      <path d="M1.5 1.5 8.5 8.5M8.5 1.5 1.5 8.5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
    </svg>
  );
}
export function PSSquare(props: SVGProps<SVGSVGElement>) {
  return (
    <svg width="10" height="10" viewBox="0 0 10 10" fill="none" aria-hidden {...props}>
      <rect x="1.5" y="1.5" width="7" height="7" stroke="currentColor" strokeWidth="1.2" />
    </svg>
  );
}
