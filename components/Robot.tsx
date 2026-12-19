export function Robot({ color = '#009DA8', size = 110 }: { color?: string; size?: number }) {
  return (
    <svg viewBox="0 0 120 90" width={size} aria-hidden="true">
      <ellipse cx="60" cy="82" rx="40" ry="5" fill="#0002" />
      <rect x="34" y="62" width="14" height="16" rx="3" fill="#33435c" /><rect x="72" y="62" width="14" height="16" rx="3" fill="#33435c" />
      <rect x="28" y="30" width="64" height="38" rx="10" fill={color} /><rect x="28" y="54" width="64" height="14" fill="#0001" />
      <rect x="38" y="38" width="44" height="16" rx="8" fill="#071C3B" /><circle cx="50" cy="46" r="4" fill="#5ff0f5" /><circle cx="70" cy="46" r="4" fill="#5ff0f5" />
      <rect x="57" y="16" width="6" height="14" fill="#9aa9bd" /><circle cx="60" cy="14" r="5" fill="#FFC400" />
      <rect x="18" y="40" width="10" height="20" rx="5" fill={color} /><rect x="92" y="40" width="10" height="20" rx="5" fill={color} />
    </svg>
  );
}

export function HeroArt() {
  return (
    <svg viewBox="0 0 520 420" role="img" aria-label="Robot" className="mx-auto w-full max-w-[520px]">
      <defs>
        <linearGradient id="g1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0b2f63" /><stop offset="1" stopColor="#071C3B" /></linearGradient>
        <linearGradient id="g2" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#14b8c2" /><stop offset="1" stopColor="#009DA8" /></linearGradient>
      </defs>
      <circle cx="270" cy="200" r="190" fill="url(#g1)" />
      <g stroke="#0075D4" strokeWidth="2" fill="none" opacity=".55"><path d="M90 120h60l20 20h60" /><path d="M380 90h50l20-20" /><path d="M420 300h-60l-20-20" /></g>
      <rect x="60" y="330" width="420" height="22" rx="8" fill="#0d2c55" /><ellipse cx="270" cy="332" rx="140" ry="9" fill="#0007" />
      <rect x="195" y="270" width="36" height="62" rx="8" fill="#33435c" /><rect x="309" y="270" width="36" height="62" rx="8" fill="#33435c" />
      <rect x="160" y="150" width="220" height="140" rx="30" fill="url(#g2)" /><rect x="168" y="156" width="204" height="10" rx="5" fill="#ffffff40" />
      <rect x="190" y="175" width="160" height="62" rx="31" fill="#071C3B" /><circle cx="235" cy="206" r="15" fill="#5ff0f5" /><circle cx="305" cy="206" r="15" fill="#5ff0f5" />
      <circle cx="240" cy="201" r="5" fill="#fff" /><circle cx="310" cy="201" r="5" fill="#fff" />
      <rect x="232" y="252" width="76" height="14" rx="7" fill="#071C3B" /><rect x="240" y="256" width="14" height="6" rx="3" fill="#FFC400" /><rect x="260" y="256" width="14" height="6" rx="3" fill="#5ff0f5" />
      <rect x="263" y="100" width="14" height="50" rx="4" fill="#9aa9bd" /><circle cx="270" cy="94" r="16" fill="#FFC400" />
      <path d="M160 190q-50 10-60 70" stroke="#14b8c2" strokeWidth="24" strokeLinecap="round" fill="none" /><circle cx="100" cy="264" r="18" fill="#FFC400" />
      <path d="M380 190q50-20 70-80" stroke="#14b8c2" strokeWidth="24" strokeLinecap="round" fill="none" /><circle cx="452" cy="100" r="18" fill="#FFC400" />
      <g transform="translate(395 300)"><rect width="70" height="32" rx="8" fill="#FFC400" /><circle cx="16" cy="-2" r="5" fill="#e0a800" /><circle cx="35" cy="-2" r="5" fill="#e0a800" /><circle cx="54" cy="-2" r="5" fill="#e0a800" /></g>
      <g transform="translate(70 290)"><rect width="56" height="40" rx="6" fill="#0075D4" /><rect x="6" y="6" width="44" height="22" rx="3" fill="#071C3B" /><text x="12" y="22" fill="#5ff0f5" fontFamily="monospace" fontSize="11">{'</>'}</text></g>
    </svg>
  );
}

export function Logo() {
  return (
    <svg width="38" height="38" viewBox="0 0 40 40" aria-hidden="true"><rect width="40" height="40" rx="10" fill="#009DA8" /><rect x="9" y="12" width="22" height="17" rx="4" fill="#fff" /><circle cx="16" cy="20" r="3" fill="#071C3B" /><circle cx="24" cy="20" r="3" fill="#071C3B" /><rect x="18.5" y="5" width="3" height="7" fill="#FFC400" /><circle cx="20" cy="5" r="2.6" fill="#FFC400" /></svg>
  );
}
