import { SOCIAL_LINKS } from "@/lib/site";

const glyphs = {
  whatsapp: (
    <path d="M12 2.5a9.5 9.5 0 0 0-8.2 14.3L2.5 21.5l4.8-1.3A9.5 9.5 0 1 0 12 2.5zm0 1.8a7.7 7.7 0 0 1 6.5 11.8l-.2.4.7 2.6-2.7-.7-.4.2A7.7 7.7 0 1 1 12 4.3zm-3 3.6c-.2 0-.5 0-.7.3-.2.3-.9.9-.9 2.1s.9 2.4 1 2.6c.1.1 1.8 2.9 4.5 4 .6.3 1.1.4 1.5.5.6.2 1.2.2 1.6.1.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.1-1.2-.1-.1-.2-.2-.5-.3l-1.9-.9c-.3-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1-.3-.1-1.1-.4-2.1-1.3-.8-.7-1.3-1.6-1.5-1.8-.1-.2 0-.4.1-.5l.4-.5c.1-.2.2-.3.3-.5.1-.2 0-.4 0-.5l-.9-2.1c-.2-.5-.4-.4-.6-.4z" />
  ),
  instagram: (
    <path d="M8 2.5h8a5.5 5.5 0 0 1 5.5 5.5v8A5.5 5.5 0 0 1 16 21.5H8A5.5 5.5 0 0 1 2.5 16V8A5.5 5.5 0 0 1 8 2.5zm0 1.8A3.7 3.7 0 0 0 4.3 8v8A3.7 3.7 0 0 0 8 19.7h8a3.7 3.7 0 0 0 3.7-3.7V8A3.7 3.7 0 0 0 16 4.3zM12 7.3a4.7 4.7 0 1 1 0 9.4 4.7 4.7 0 0 1 0-9.4zm0 1.8a2.9 2.9 0 1 0 0 5.8 2.9 2.9 0 0 0 0-5.8zm5-2.9a1.1 1.1 0 1 1 0 2.2 1.1 1.1 0 0 1 0-2.2z" />
  ),
  linkedin: (
    <path d="M4.98 3.5a2.3 2.3 0 1 0 0 4.6 2.3 2.3 0 0 0 0-4.6zM3.2 9.8h3.6v10.7H3.2zM9.9 9.8h3.5v1.5h.05c.5-.9 1.7-1.85 3.4-1.85 3.6 0 4.3 2.4 4.3 5.4v6.2h-3.6v-5.5c0-1.3 0-3-1.85-3-1.85 0-2.1 1.45-2.1 2.9v5.6H9.9z" />
  ),
};

function SocialIcon({
  kind,
  url,
  label,
  dark,
}: {
  kind: keyof typeof glyphs;
  url: string | null;
  label: string;
  dark: boolean;
}) {
  const icon = (
    <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5" aria-hidden="true">
      {glyphs[kind]}
    </svg>
  );

  if (!url) {
    return (
      <span
        className={`flex h-9 w-9 items-center justify-center rounded-full border ${
          dark ? "border-white/15 text-white/30" : "border-hairline text-ink/25"
        }`}
        title={`${label} — coming soon`}
        aria-label={`${label} (coming soon)`}
      >
        {icon}
      </span>
    );
  }

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className={`flex h-9 w-9 items-center justify-center rounded-full border transition-colors hover:border-gold hover:text-gold ${
        dark ? "border-white/20 text-white/80" : "border-hairline text-navy/70"
      }`}
    >
      {icon}
    </a>
  );
}

export default function SocialIcons({
  className = "",
  variant = "dark",
}: {
  className?: string;
  variant?: "dark" | "light";
}) {
  const dark = variant === "dark";
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <SocialIcon kind="whatsapp" url={SOCIAL_LINKS.whatsapp} label="WhatsApp" dark={dark} />
      <SocialIcon kind="instagram" url={SOCIAL_LINKS.instagram} label="Instagram" dark={dark} />
      <SocialIcon kind="linkedin" url={SOCIAL_LINKS.linkedin} label="LinkedIn" dark={dark} />
    </div>
  );
}
