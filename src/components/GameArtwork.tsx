import type { GameId } from '../data/games';

interface GameArtworkProps {
  gameId: GameId;
  compact?: boolean;
}

export function GameArtwork({ gameId, compact = false }: GameArtworkProps) {
  const heightClass = compact ? 'h-44 sm:h-48' : 'h-52 sm:h-56';

  if (gameId === 'chill-block-blast') {
    return (
      <div
        className={`relative ${heightClass} w-full overflow-hidden rounded-[20px] border border-white/10 bg-[#0d1414]`}
        aria-hidden="true"
      >
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 22% 24%, rgba(110, 157, 145, 0.36), transparent 52%), radial-gradient(circle at 80% 70%, rgba(196, 154, 194, 0.28), transparent 54%), radial-gradient(circle at 52% 92%, rgba(239, 189, 143, 0.22), transparent 50%), linear-gradient(155deg, #101717 0%, #0b0f12 100%)',
          }}
        />
        <svg
          viewBox="0 0 600 320"
          className="relative h-full w-full transition-transform duration-500 ease-out group-hover:scale-[1.03]"
          preserveAspectRatio="xMidYMid slice"
        >
          <defs>
            <linearGradient id="cb-glass" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="rgba(255,255,255,0.14)" />
              <stop offset="100%" stopColor="rgba(255,255,255,0.03)" />
            </linearGradient>
            <filter id="cb-shadow" x="-20%" y="-20%" width="140%" height="140%">
              <feDropShadow dx="0" dy="8" stdDeviation="8" floodColor="#000000" floodOpacity="0.45" />
            </filter>
          </defs>

          {/* Main frosted game board */}
          <rect
            x="170"
            y="26"
            width="260"
            height="268"
            rx="24"
            fill="url(#cb-glass)"
            stroke="rgba(255,255,255,0.18)"
            strokeWidth="1.2"
            filter="url(#cb-shadow)"
          />

          {/* Subtle board grid slots */}
          {Array.from({ length: 5 }).map((_, row) =>
            Array.from({ length: 5 }).map((__, col) => (
              <rect
                key={`${row}-${col}`}
                x={194 + col * 44}
                y={50 + row * 44}
                width="36"
                height="36"
                rx="9"
                fill="rgba(255,255,255,0.045)"
                stroke="rgba(255,255,255,0.06)"
                strokeWidth="0.8"
              />
            ))
          )}

          {/* Pastel calm blocks with specular top rim */}
          <g>
            {/* Sage cluster */}
            <rect x="194" y="50" width="36" height="36" rx="9" fill="#6e9d91" />
            <rect x="238" y="50" width="36" height="36" rx="9" fill="#7cad9f" />
            <rect x="194" y="94" width="36" height="36" rx="9" fill="#5e8d82" />
            <rect x="198" y="53" width="28" height="4" rx="2" fill="rgba(255,255,255,0.34)" />
            <rect x="242" y="53" width="28" height="4" rx="2" fill="rgba(255,255,255,0.34)" />

            {/* Peach cluster */}
            <rect x="326" y="50" width="36" height="36" rx="9" fill="#efbd8f" />
            <rect x="370" y="50" width="36" height="36" rx="9" fill="#e8ae7d" />
            <rect x="370" y="94" width="36" height="36" rx="9" fill="#efbd8f" />
            <rect x="330" y="53" width="28" height="4" rx="2" fill="rgba(255,255,255,0.45)" />
            <rect x="374" y="53" width="28" height="4" rx="2" fill="rgba(255,255,255,0.45)" />

            {/* Mauve center bar */}
            <rect x="238" y="138" width="36" height="36" rx="9" fill="#c49ac2" />
            <rect x="282" y="138" width="36" height="36" rx="9" fill="#cfa7ce" />
            <rect x="326" y="138" width="36" height="36" rx="9" fill="#b78ab6" />
            <rect x="242" y="141" width="28" height="4" rx="2" fill="rgba(255,255,255,0.38)" />
            <rect x="286" y="141" width="28" height="4" rx="2" fill="rgba(255,255,255,0.38)" />

            {/* Coral L-shape */}
            <rect x="238" y="226" width="36" height="36" rx="9" fill="#e6a08d" />
            <rect x="282" y="226" width="36" height="36" rx="9" fill="#ecae9d" />
            <rect x="282" y="182" width="36" height="36" rx="9" fill="#e6a08d" />
            <rect x="286" y="185" width="28" height="4" rx="2" fill="rgba(255,255,255,0.4)" />
          </g>

          {/* Floating next-piece tray chips */}
          <g transform="translate(56, 114)" opacity="0.9">
            <rect x="0" y="0" width="84" height="84" rx="18" fill="rgba(255,255,255,0.06)" stroke="rgba(255,255,255,0.14)" />
            <rect x="18" y="18" width="20" height="20" rx="5" fill="#7cad9f" />
            <rect x="44" y="18" width="20" height="20" rx="5" fill="#7cad9f" />
            <rect x="18" y="44" width="20" height="20" rx="5" fill="#6e9d91" />
          </g>

          <g transform="translate(460, 146)" opacity="0.86">
            <rect x="0" y="0" width="84" height="84" rx="18" fill="rgba(255,255,255,0.06)" stroke="rgba(255,255,255,0.14)" />
            <rect x="18" y="32" width="20" height="20" rx="5" fill="#efbd8f" />
            <rect x="44" y="32" width="20" height="20" rx="5" fill="#c49ac2" />
          </g>
        </svg>
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080b0e]/60 via-transparent to-transparent" />
      </div>
    );
  }

  if (gameId === 'pools') {
    return (
      <div
        className={`relative ${heightClass} w-full overflow-hidden rounded-[20px] border border-white/10 bg-[#0a1315]`}
        aria-hidden="true"
      >
        <svg
          viewBox="0 0 460 320"
          className="h-full w-full transition-transform duration-500 ease-out group-hover:scale-[1.03]"
          preserveAspectRatio="xMidYMid slice"
        >
          <defs>
            <linearGradient id="pool-bg" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#1b3438" />
              <stop offset="48%" stopColor="#12272b" />
              <stop offset="100%" stopColor="#0a1618" />
            </linearGradient>
            <linearGradient id="pool-light" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#b8e3e1" stopOpacity="0.85" />
              <stop offset="65%" stopColor="#5c9b9b" stopOpacity="0.28" />
              <stop offset="100%" stopColor="#1a3e42" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="pool-water" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#65a8a7" stopOpacity="0.52" />
              <stop offset="50%" stopColor="#265a5e" stopOpacity="0.65" />
              <stop offset="100%" stopColor="#0d2226" stopOpacity="0.92" />
            </linearGradient>
          </defs>

          <rect width="460" height="320" fill="url(#pool-bg)" />

          {/* Perspective room lines */}
          <polygon points="0,0 130,86 130,206 0,320" fill="#132528" stroke="rgba(184,227,225,0.14)" strokeWidth="1" />
          <polygon points="460,0 330,86 330,206 460,320" fill="#102023" stroke="rgba(184,227,225,0.14)" strokeWidth="1" />
          <polygon points="0,0 460,0 330,86 130,86" fill="#1d3539" stroke="rgba(184,227,225,0.14)" strokeWidth="1" />

          {/* Ceramic wall tile grid left */}
          {Array.from({ length: 5 }).map((_, i) => (
            <line
              key={`lt-${i}`}
              x1={0}
              y1={42 + i * 54}
              x2={130}
              y2={100 + i * 24}
              stroke="rgba(184,227,225,0.09)"
              strokeWidth="1"
            />
          ))}
          {Array.from({ length: 5 }).map((_, i) => (
            <line
              key={`rt-${i}`}
              x1={460}
              y1={42 + i * 54}
              x2={330}
              y2={100 + i * 24}
              stroke="rgba(184,227,225,0.09)"
              strokeWidth="1"
            />
          ))}

          {/* Skylight reflection shaft */}
          <polygon points="168,26 292,26 308,86 152,86" fill="#cceeee" fillOpacity="0.45" />
          <polygon points="152,86 308,86 340,260 120,260" fill="url(#pool-light)" />

          {/* Far archway */}
          <rect x="130" y="86" width="200" height="120" fill="#183236" stroke="rgba(184,227,225,0.18)" />
          <path d="M180,206 L180,144 A50,50 0 0 1 280,144 L280,206 Z" fill="#0d1e21" stroke="rgba(184,227,225,0.22)" />
          <path d="M204,206 L204,158 A26,26 0 0 1 256,158 L256,206 Z" fill="#82c2c0" fillOpacity="0.28" />

          {/* Calm shimmering pool water */}
          <polygon points="0,320 130,206 330,206 460,320" fill="url(#pool-water)" />
          <line x1="88" y1="242" x2="372" y2="242" stroke="rgba(196,238,236,0.24)" strokeWidth="1" />
          <line x1="56" y1="268" x2="404" y2="268" stroke="rgba(196,238,236,0.17)" strokeWidth="1" />
          <line x1="28" y1="294" x2="432" y2="294" stroke="rgba(196,238,236,0.12)" strokeWidth="1" />
          <ellipse cx="230" cy="240" rx="54" ry="8" fill="#bfe8e6" fillOpacity="0.2" />
          <ellipse cx="230" cy="268" rx="84" ry="10" fill="#8ec9c7" fillOpacity="0.14" />
        </svg>
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080b0e]/65 via-transparent to-transparent" />
      </div>
    );
  }

  if (gameId === 'chill-drive') {
    return (
      <div
        className={`relative ${heightClass} w-full overflow-hidden rounded-[20px] border border-white/10 bg-[#121614]`}
        aria-hidden="true"
      >
        <svg
          viewBox="0 0 460 320"
          className="h-full w-full transition-transform duration-500 ease-out group-hover:scale-[1.03]"
          preserveAspectRatio="xMidYMid slice"
        >
          <defs>
            <linearGradient id="cd-sky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#1d2729" />
              <stop offset="44%" stopColor="#464d47" />
              <stop offset="70%" stopColor="#b97b64" stopOpacity="0.82" />
              <stop offset="100%" stopColor="#28312c" />
            </linearGradient>
            <linearGradient id="cd-road" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#2f3533" />
              <stop offset="100%" stopColor="#0f1413" />
            </linearGradient>
          </defs>

          <rect width="460" height="320" fill="url(#cd-sky)" />

          {/* Low dusk sun */}
          <circle cx="230" cy="146" r="46" fill="#f0c7a0" fillOpacity="0.42" />
          <circle cx="230" cy="146" r="24" fill="#f8dec2" fillOpacity="0.68" />

          {/* Layered atmospheric ridges */}
          <path d="M0,180 Q110,118 220,162 T460,148 L460,320 L0,320 Z" fill="#293833" opacity="0.82" />
          <path d="M0,206 Q92,162 195,190 T460,178 L460,320 L0,320 Z" fill="#1d2925" opacity="0.94" />

          {/* Pine silhouette accents */}
          <path d="M44,218 L56,174 L68,218 Z M72,222 L82,184 L92,222 Z M372,216 L384,168 L396,216 Z M400,224 L412,180 L424,224 Z" fill="#131c19" />

          {/* Endless winding road */}
          <path d="M214,186 L246,186 L360,320 L100,320 Z" fill="url(#cd-road)" />
          <path d="M229,188 L231,188 L235,318 L225,318 Z" fill="rgba(240,204,168,0.22)" />
          <line x1="230" y1="202" x2="230" y2="218" stroke="#f0cca8" strokeOpacity="0.48" strokeWidth="2" strokeLinecap="round" />
          <line x1="230" y1="236" x2="230" y2="258" stroke="#f0cca8" strokeOpacity="0.52" strokeWidth="2.5" strokeLinecap="round" />
          <line x1="230" y1="280" x2="230" y2="306" stroke="#f0cca8" strokeOpacity="0.58" strokeWidth="3" strokeLinecap="round" />

          {/* Minimalist cruiser silhouette & warm taillights */}
          <g transform="translate(198, 232)">
            <rect x="6" y="0" width="52" height="18" rx="9" fill="#232928" stroke="rgba(255,255,255,0.16)" strokeWidth="1" />
            <rect x="0" y="13" width="64" height="20" rx="8" fill="#171b1a" stroke="rgba(255,255,255,0.14)" strokeWidth="1" />
            <rect x="8" y="20" width="12" height="4" rx="2" fill="#e67e66" />
            <rect x="44" y="20" width="12" height="4" rx="2" fill="#e67e66" />
            <ellipse cx="14" cy="22" rx="14" ry="8" fill="#e67e66" fillOpacity="0.22" />
            <ellipse cx="50" cy="22" rx="14" ry="8" fill="#e67e66" fillOpacity="0.22" />
          </g>
        </svg>
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080b0e]/65 via-transparent to-transparent" />
      </div>
    );
  }

  // Quiet Rail — 1st AC Indian Railways coupe window at twilight
  return (
    <div
      className={`relative ${heightClass} w-full overflow-hidden rounded-[20px] border border-white/10 bg-[#120e0d]`}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 600 320"
        className="h-full w-full transition-transform duration-500 ease-out group-hover:scale-[1.03]"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <linearGradient id="qr-wall" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#1b1411" />
            <stop offset="50%" stopColor="#261b16" />
            <stop offset="100%" stopColor="#17110e" />
          </linearGradient>
          <linearGradient id="qr-sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#141821" />
            <stop offset="54%" stopColor="#2f2730" />
            <stop offset="82%" stopColor="#8d5c46" />
            <stop offset="100%" stopColor="#221917" />
          </linearGradient>
          <linearGradient id="qr-curtain" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#4f1a1f" />
            <stop offset="50%" stopColor="#6e262b" />
            <stop offset="100%" stopColor="#3c1317" />
          </linearGradient>
          <radialGradient id="qr-sconce" cx="0.5" cy="0.5" r="0.5">
            <stop offset="0%" stopColor="#f2c98a" stopOpacity="0.6" />
            <stop offset="50%" stopColor="#d5a96b" stopOpacity="0.16" />
            <stop offset="100%" stopColor="#d5a96b" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Teak coupe wall */}
        <rect width="600" height="320" fill="url(#qr-wall)" />

        {/* Brass trim rail */}
        <rect x="0" y="256" width="600" height="3" fill="#d5a96b" fillOpacity="0.52" />

        {/* Wide coupe picture window */}
        <rect x="128" y="42" width="344" height="196" rx="18" fill="url(#qr-sky)" stroke="#d5a96b" strokeOpacity="0.48" strokeWidth="2.5" />

        {/* Moon & subtle starlight */}
        <circle cx="386" cy="94" r="18" fill="#f3e6cf" fillOpacity="0.72" />
        <circle cx="204" cy="84" r="1.5" fill="#f3e6cf" fillOpacity="0.6" />
        <circle cx="268" cy="70" r="1.2" fill="#f3e6cf" fillOpacity="0.5" />
        <circle cx="332" cy="106" r="1.4" fill="#f3e6cf" fillOpacity="0.45" />

        {/* Shifting Deccan plateau silhouettes */}
        <path d="M130,192 L180,152 L248,152 L278,176 L354,146 L422,162 L470,180 L470,236 L130,236 Z" fill="#1b1820" />
        <path d="M130,214 Q236,192 340,208 T470,196 L470,236 L130,236 Z" fill="#141114" />

        {/* Subtle passing window sheen */}
        <polygon points="184,44 252,44 202,236 146,236" fill="rgba(255,255,255,0.045)" />

        {/* Deep burgundy curtains framing glass */}
        <path d="M126,38 L184,38 Q166,136 172,240 L126,240 Z" fill="url(#qr-curtain)" opacity="0.96" />
        <path d="M474,38 L416,38 Q434,136 428,240 L474,240 Z" fill="url(#qr-curtain)" opacity="0.96" />

        {/* Brass window handle & ledge */}
        <rect x="116" y="238" width="368" height="12" rx="4" fill="#3a281d" stroke="#d5a96b" strokeOpacity="0.34" />

        {/* Warm brass reading sconces */}
        <circle cx="72" cy="116" r="56" fill="url(#qr-sconce)" />
        <rect x="64" y="102" width="16" height="24" rx="4" fill="#f3d49b" fillOpacity="0.88" />
        <rect x="61" y="126" width="22" height="5" rx="2" fill="#d5a96b" />

        <circle cx="528" cy="116" r="56" fill="url(#qr-sconce)" />
        <rect x="520" y="102" width="16" height="24" rx="4" fill="#f3d49b" fillOpacity="0.88" />
        <rect x="517" y="126" width="22" height="5" rx="2" fill="#d5a96b" />
      </svg>
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080b0e]/65 via-transparent to-transparent" />
    </div>
  );
}
