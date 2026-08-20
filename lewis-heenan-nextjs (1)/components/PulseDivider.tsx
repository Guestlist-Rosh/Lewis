export default function PulseDivider({ bg = "bg-paper", dark = false }: { bg?: string; dark?: boolean }) {
  const variant = dark ? "on-dark" : "";
  return (
    <div className={`w-full h-11 overflow-hidden ${bg}`} aria-hidden="true">
      <svg viewBox="0 0 1260 46" preserveAspectRatio="none" className="w-full h-full block">
        <path
          className={`pulse-line-bg ${variant}`}
          d="M0,23 L520,23 L540,4 L560,42 L580,12 L600,34 L620,23 L1260,23"
        />
        <path
          className={`pulse-line-fg ${variant}`}
          d="M0,23 L520,23 L540,4 L560,42 L580,12 L600,34 L620,23 L1260,23"
        />
      </svg>
    </div>
  );
}
