'use client';

/* Mimari görsel — sektöre uygun SVG illüstrasyon */

interface ArchVisualProps {
  variant?: 'modern' | 'villa' | 'office' | 'cultural' | 'blueprint';
  className?: string;
}

export default function ArchVisual({ variant = 'modern', className = '' }: ArchVisualProps) {
  const themes = {
    modern:   { bg: '#1A1A2E', acc: 'rgba(201,169,110,0.28)', sec: 'rgba(255,255,255,0.05)' },
    villa:    { bg: '#16213E', acc: 'rgba(201,169,110,0.22)', sec: 'rgba(255,255,255,0.04)' },
    office:   { bg: '#0F1A2E', acc: 'rgba(201,169,110,0.25)', sec: 'rgba(255,255,255,0.06)' },
    cultural: { bg: '#1A1A1A', acc: 'rgba(201,169,110,0.32)', sec: 'rgba(255,255,255,0.07)' },
    blueprint:{ bg: '#0D1B2A', acc: 'rgba(160,190,220,0.38)', sec: 'rgba(160,190,220,0.07)' },
  };
  const t = themes[variant];

  return (
    <div className={`relative overflow-hidden ${className}`} style={{ backgroundColor: t.bg }}>
      <svg className="absolute inset-0 h-full w-full" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice">
        <defs>
          <pattern id={`g-${variant}`} width="50" height="50" patternUnits="userSpaceOnUse">
            <path d="M50 0L0 0 0 50" fill="none" stroke={t.sec} strokeWidth="0.5" />
          </pattern>
          <pattern id={`d-${variant}`} width="24" height="24" patternUnits="userSpaceOnUse">
            <circle cx="12" cy="12" r="0.7" fill={t.acc} />
          </pattern>
          <linearGradient id={`grad-${variant}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor={t.acc} stopOpacity="0.15" />
            <stop offset="100%" stopColor={t.acc} stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Grid + dots */}
        <rect width="100%" height="100%" fill={`url(#g-${variant})`} />
        <rect width="100%" height="100%" fill={`url(#d-${variant})`} />
        <rect width="100%" height="100%" fill={`url(#grad-${variant})`} />

        {/* Architectural elements by variant */}
        {variant === 'modern' && (
          <>
            {/* Tower blocks */}
            <rect x="18%" y="20%" width="22%" height="55%" fill="none" stroke={t.acc} strokeWidth="1.2" rx="2" />
            <rect x="22%" y="25%" width="14%" height="12%" fill="none" stroke={t.acc} strokeWidth="0.6" />
            <rect x="22%" y="42%" width="14%" height="12%" fill="none" stroke={t.acc} strokeWidth="0.6" />
            <rect x="22%" y="59%" width="14%" height="12%" fill="none" stroke={t.acc} strokeWidth="0.6" />
            <rect x="44%" y="15%" width="28%" height="65%" fill="none" stroke={t.acc} strokeWidth="1" rx="2" />
            <line x1="44%" y1="30%" x2="72%" y2="30%" stroke={t.acc} strokeWidth="0.5" />
            <line x1="44%" y1="45%" x2="72%" y2="45%" stroke={t.acc} strokeWidth="0.5" />
            <line x1="44%" y1="60%" x2="72%" y2="60%" stroke={t.acc} strokeWidth="0.5" />
            {/* Ground line */}
            <line x1="10%" y1="76%" x2="85%" y2="76%" stroke={t.acc} strokeWidth="0.8" />
            {/* Trees */}
            <circle cx="12%" cy="72%" r="6" fill="none" stroke={t.acc} strokeWidth="0.7" />
            <circle cx="82%" cy="70%" r="8" fill="none" stroke={t.acc} strokeWidth="0.7" />
          </>
        )}
        {variant === 'villa' && (
          <>
            {/* House silhouette */}
            <rect x="25%" y="40%" width="50%" height="35%" fill="none" stroke={t.acc} strokeWidth="1.2" rx="2" />
            <polygon points="25%,40% 50%,12% 75%,40%" fill="none" stroke={t.acc} strokeWidth="1.2" />
            <rect x="37%" y="55%" width="10%" height="20%" fill="none" stroke={t.acc} strokeWidth="0.7" />
            <rect x="55%" y="48%" width="12%" height="14%" fill="none" stroke={t.acc} strokeWidth="0.7" />
            {/* Ground */}
            <path d="M5,78 Q30,65 50,72 T95,75" fill="none" stroke={t.acc} strokeWidth="0.7" />
            {/* Trees */}
            <circle cx="16%" cy="68%" r="10" fill="none" stroke={t.acc} strokeWidth="0.6" />
            <circle cx="85%" cy="66%" r="12" fill="none" stroke={t.acc} strokeWidth="0.6" />
            <line x1="16%" y1="68%" x2="16%" y2="78%" stroke={t.acc} strokeWidth="0.6" />
            <line x1="85%" y1="66%" x2="85%" y2="78%" stroke={t.acc} strokeWidth="0.6" />
          </>
        )}
        {variant === 'office' && (
          <>
            {/* Skyscraper */}
            <rect x="30%" y="8%" width="40%" height="72%" fill="none" stroke={t.acc} strokeWidth="1.1" rx="1" />
            {Array.from({ length: 14 }).map((_, i) => (
              <line key={i} x1="30%" y1={`${10 + i * 5}%`} x2="70%" y2={`${10 + i * 5}%`} stroke={t.acc} strokeWidth="0.4" />
            ))}
            {/* Side buildings */}
            <rect x="12%" y="30%" width="16%" height="50%" fill="none" stroke={t.acc} strokeWidth="0.7" />
            <rect x="74%" y="40%" width="14%" height="40%" fill="none" stroke={t.acc} strokeWidth="0.7" />
            {/* Ground */}
            <line x1="5%" y1="81%" x2="95%" y2="81%" stroke={t.acc} strokeWidth="0.7" />
          </>
        )}
        {variant === 'cultural' && (
          <>
            {/* Dome / curved structure */}
            <rect x="22%" y="45%" width="56%" height="32%" fill="none" stroke={t.acc} strokeWidth="1.2" rx="3" />
            <path d="M22,45 Q50,8 78,45" fill="none" stroke={t.acc} strokeWidth="1.2" />
            {/* Columns */}
            {[30, 42, 54, 66].map((x, i) => (
              <line key={i} x1={`${x}%`} y1="45%" x2={`${x}%`} y2="77%" stroke={t.acc} strokeWidth="0.6" />
            ))}
            {/* Steps */}
            <line x1="15%" y1="78%" x2="85%" y2="78%" stroke={t.acc} strokeWidth="0.8" />
            <line x1="18%" y1="82%" x2="82%" y2="82%" stroke={t.acc} strokeWidth="0.6" />
          </>
        )}
        {variant === 'blueprint' && (
          <>
            {/* Technical floor plan */}
            <rect x="8%" y="12%" width="84%" height="76%" fill="none" stroke={t.acc} strokeWidth="0.8" />
            {/* Rooms */}
            <rect x="12%" y="16%" width="30%" height="35%" fill="none" stroke={t.acc} strokeWidth="0.5" strokeDasharray="4,3" />
            <rect x="46%" y="16%" width="42%" height="35%" fill="none" stroke={t.acc} strokeWidth="0.5" strokeDasharray="4,3" />
            <rect x="12%" y="55%" width="30%" height="28%" fill="none" stroke={t.acc} strokeWidth="0.5" strokeDasharray="4,3" />
            <rect x="46%" y="55%" width="42%" height="28%" fill="none" stroke={t.acc} strokeWidth="0.5" strokeDasharray="4,3" />
            {/* Measurements */}
            <line x1="12%" y1="8%" x2="42%" y2="8%" stroke={t.acc} strokeWidth="0.4" />
            <line x1="12%" y1="6%" x2="12%" y2="10%" stroke={t.acc} strokeWidth="0.4" />
            <line x1="42%" y1="6%" x2="42%" y2="10%" stroke={t.acc} strokeWidth="0.4" />
            {/* Compass rose */}
            <circle cx="88%" cy="10%" r="6" fill="none" stroke={t.acc} strokeWidth="0.5" />
            <line x1="88%" y1="4%" x2="88%" y2="16%" stroke={t.acc} strokeWidth="0.4" />
            <line x1="82%" y1="10%" x2="94%" y2="10%" stroke={t.acc} strokeWidth="0.4" />
          </>
        )}
      </svg>

      {/* Gradient overlays */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-br from-white/[0.04] via-transparent to-transparent" />

      {/* Gold corner accent */}
      <div className="absolute top-0 right-0 h-20 w-20 opacity-25">
        <svg width="80" height="80" viewBox="0 0 80 80">
          <line x1="80" y1="0" x2="0" y2="80" stroke="#C9A96E" strokeWidth="1" />
        </svg>
      </div>
    </div>
  );
}
