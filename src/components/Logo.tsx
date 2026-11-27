// Ícono de la marca: taxi porteño clásico en viaje (elegido por Julian, 2026-11-27).
// Es el mismo dibujo que src/app/icon.svg (favicon). Si cambia uno, cambiar el otro y
// regenerar favicon.ico e icon1.png.
export function IconoMarca({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true" focusable="false">
      <rect width="48" height="48" rx="11" fill="#FFC700" />
      <g fill="#111">
        <rect x="2.5" y="19" width="7" height="2.2" rx="1.1" />
        <rect x="4.5" y="24" width="5" height="2.2" rx="1.1" />
      </g>
      <g transform="translate(7.5 1.5) scale(0.86)">
        <path d="M14 23.5 L18 16.2 Q18.8 15 20.4 15 H31.2 Q32.8 15 33.6 16.2 L37.8 23.5Z" fill="#111" />
        <path d="M17.4 22.6 L19.9 17.4 H25 V22.6Z M26.6 22.6 V17.4 H31.7 L34.4 22.6Z" fill="#FFC700" />
        <rect x="22.5" y="11.6" width="7" height="3" rx="1" fill="#111" />
        <path
          d="M4 30.4 V25.6 Q4 23.4 6.2 23.3 H41.8 Q44 23.4 44 25.6 V30.4 Q44 31.4 43 31.4 H5 Q4 31.4 4 30.4Z"
          fill="#111"
        />
        <rect x="3.4" y="27.4" width="41.2" height="1.4" rx="0.7" fill="#FFC700" />
        <circle cx="13" cy="31.6" r="4.4" fill="#111" stroke="#FFC700" strokeWidth="1.8" />
        <circle cx="35" cy="31.6" r="4.4" fill="#111" stroke="#FFC700" strokeWidth="1.8" />
        <circle cx="13" cy="31.6" r="1.6" fill="#FFC700" />
        <circle cx="35" cy="31.6" r="1.6" fill="#FFC700" />
      </g>
    </svg>
  );
}
