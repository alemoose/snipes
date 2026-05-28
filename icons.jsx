// Inline icon set — kept simple, line-style, brand-agnostic
const Icon = {
  Phone: (p) => (
    <svg viewBox="0 0 24 24" width={p.size||18} height={p.size||18} fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" {...p}>
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.79 19.79 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
    </svg>
  ),
  Menu: (p) => (
    <svg viewBox="0 0 24 24" width={p.size||22} height={p.size||22} fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
      <line x1="4" y1="7" x2="20" y2="7"/>
      <line x1="4" y1="13" x2="20" y2="13"/>
      <line x1="4" y1="19" x2="14" y2="19"/>
    </svg>
  ),
  Close: (p) => (
    <svg viewBox="0 0 24 24" width={p.size||20} height={p.size||20} fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
      <line x1="6" y1="6" x2="18" y2="18"/><line x1="18" y1="6" x2="6" y2="18"/>
    </svg>
  ),
  Arrow: (p) => (
    <svg viewBox="0 0 24 24" width={p.size||16} height={p.size||16} fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="5" y1="12" x2="19" y2="12"/>
      <polyline points="12 5 19 12 12 19"/>
    </svg>
  ),
  Check: (p) => (
    <svg viewBox="0 0 24 24" width={p.size||22} height={p.size||22} fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="20 6 9 17 4 12"/>
    </svg>
  ),
  Star: (p) => (
    <svg viewBox="0 0 24 24" width={p.size||16} height={p.size||16} fill="currentColor">
      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"/>
    </svg>
  ),
  // Service glyphs — abstract pictograms, no clip-art
  Emergency: (p) => (
    <svg viewBox="0 0 32 32" width={p.size||28} height={p.size||28} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M16 3 L4 17 h8 l-2 12 L28 13 h-8 l2 -10 z"/>
    </svg>
  ),
  Drain: (p) => (
    <svg viewBox="0 0 32 32" width={p.size||28} height={p.size||28} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="16" cy="16" r="12"/>
      <line x1="4" y1="16" x2="28" y2="16"/>
      <line x1="16" y1="4" x2="16" y2="28"/>
      <path d="M7 7 Q16 16 25 7"/><path d="M7 25 Q16 16 25 25"/>
    </svg>
  ),
  Jet: (p) => (
    <svg viewBox="0 0 32 32" width={p.size||28} height={p.size||28} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 22 L13 12 L20 19 L29 10"/>
      <path d="M22 3 L29 10 L22 17"/>
      <path d="M5 27 L11 27 M14 27 L19 27 M22 27 L28 27"/>
    </svg>
  ),
  Camera: (p) => (
    <svg viewBox="0 0 32 32" width={p.size||28} height={p.size||28} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="4" y="9" width="20" height="16" rx="2"/>
      <path d="M24 14 L29 11 L29 23 L24 20 Z"/>
      <circle cx="14" cy="17" r="3"/>
    </svg>
  ),
  Backflow: (p) => (
    <svg viewBox="0 0 32 32" width={p.size||28} height={p.size||28} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 16 L12 16"/><path d="M20 16 L28 16"/>
      <rect x="12" y="11" width="8" height="10" rx="1"/>
      <path d="M16 6 L16 11"/><path d="M14 8 L16 6 L18 8"/>
    </svg>
  ),
  Gas: (p) => (
    <svg viewBox="0 0 32 32" width={p.size||28} height={p.size||28} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M16 3 C 20 9 24 12 24 18 a8 8 0 0 1 -16 0 c 0 -4 3 -7 5 -10 c 1 2 2 3 2 5 c 2 -2 3 -5 1 -10 z"/>
    </svg>
  ),
  Wrench: (p) => (
    <svg viewBox="0 0 32 32" width={p.size||28} height={p.size||28} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 4 a6 6 0 0 0 -5 9 L4 26 l2 2 L19 15 a6 6 0 0 0 9 -5 L24 14 L20 10 L22 4 z"/>
    </svg>
  ),
  Pin: (p) => (
    <svg viewBox="0 0 24 24" width={p.size||16} height={p.size||16} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 22s-7-7.58-7-12a7 7 0 0 1 14 0c0 4.42-7 12-7 12z"/>
      <circle cx="12" cy="10" r="2.5"/>
    </svg>
  ),
};
window.Icon = Icon;
