type HamburgerProps = {
  abierto: boolean;
  onClick: () => void;
  controla: string;
  className?: string;
};

export default function Hamburger({ abierto, onClick, controla, className }: HamburgerProps) {
  return (
    <button type="button" className={className} onClick={onClick}
      aria-expanded={abierto} aria-haspopup="dialog" aria-controls={controla}
      aria-label="Abrir menú de navegación">
      <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24"
        stroke="currentColor" strokeWidth="2" strokeLinecap="round">
        <path d="M3 5h18M3 12h18M3 19h18" />
      </svg>
    </button>
  );
}
