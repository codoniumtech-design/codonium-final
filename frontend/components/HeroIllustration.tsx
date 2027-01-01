export default function HeroIllustration() {
  return (
    <svg
      viewBox="0 0 420 340"
      className="w-full max-w-md"
      role="img"
      aria-label="Illustration of a website with automated chat and workflow"
    >
      {/* browser window */}
      <rect x="20" y="30" width="300" height="200" rx="12" fill="#14325C" />
      <rect x="20" y="30" width="300" height="34" rx="12" fill="#1B3D6E" />
      <circle cx="40" cy="47" r="4.5" fill="#F4B23E" />
      <circle cx="54" cy="47" r="4.5" fill="#6C88B0" />
      <circle cx="68" cy="47" r="4.5" fill="#6C88B0" />
      <rect x="40" y="84" width="170" height="14" rx="4" fill="#9FB4D4" />
      <rect x="40" y="108" width="240" height="8" rx="3" fill="#3E5A87" />
      <rect x="40" y="124" width="240" height="8" rx="3" fill="#3E5A87" />
      <rect x="40" y="140" width="150" height="8" rx="3" fill="#3E5A87" />
      <rect x="40" y="166" width="90" height="28" rx="7" fill="#F4B23E" />

      {/* small bar chart card */}
      <rect x="170" y="166" width="110" height="46" rx="8" fill="#0F2545" stroke="#3E5A87" strokeWidth="1.5" />
      <rect x="182" y="196" width="10" height="10" rx="2" fill="#F4B23E" />
      <rect x="198" y="188" width="10" height="18" rx="2" fill="#6C88B0" />
      <rect x="214" y="180" width="10" height="26" rx="2" fill="#F4B23E" />
      <rect x="230" y="190" width="10" height="16" rx="2" fill="#6C88B0" />

      {/* chat bubble (automation / whatsapp-style) */}
      <g transform="translate(250 10)">
        <rect x="0" y="0" width="150" height="110" rx="18" fill="#F4B23E" />
        <path d="M18 100 L18 125 L45 100 Z" fill="#F4B23E" />
        <circle cx="35" cy="40" r="6" fill="#0F2545" />
        <circle cx="75" cy="40" r="6" fill="#0F2545" />
        <circle cx="115" cy="40" r="6" fill="#0F2545" />
        <rect x="24" y="66" width="102" height="9" rx="4.5" fill="#0F2545" opacity="0.85" />
        <rect x="24" y="82" width="70" height="9" rx="4.5" fill="#0F2545" opacity="0.6" />
      </g>

      {/* gear (automation) */}
      <g transform="translate(305 225)">
        <circle cx="30" cy="30" r="18" fill="none" stroke="#0F2545" strokeWidth="6" />
        <circle cx="30" cy="30" r="7" fill="#0F2545" />
        {Array.from({ length: 8 }).map((_, i) => {
          const angle = (i * Math.PI) / 4;
          const x1 = 30 + Math.cos(angle) * 22;
          const y1 = 30 + Math.sin(angle) * 22;
          const x2 = 30 + Math.cos(angle) * 30;
          const y2 = 30 + Math.sin(angle) * 30;
          return (
            <line
              key={i}
              x1={x1}
              y1={y1}
              x2={x2}
              y2={y2}
              stroke="#0F2545"
              strokeWidth="7"
              strokeLinecap="round"
            />
          );
        })}
      </g>

      {/* connecting dotted path suggesting automation flow */}
      <path
        d="M230 180 C 260 150, 260 120, 300 100"
        fill="none"
        stroke="#F4B23E"
        strokeWidth="2.5"
        strokeDasharray="2 8"
        strokeLinecap="round"
      />
      <path
        d="M230 200 C 270 220, 290 235, 320 245"
        fill="none"
        stroke="#9FB4D4"
        strokeWidth="2.5"
        strokeDasharray="2 8"
        strokeLinecap="round"
      />
    </svg>
  );
}
