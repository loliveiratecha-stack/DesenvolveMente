import React from 'react';

export const PuzzleHeartLogo: React.FC<{ size?: number }> = ({ size = 64 }) => (
  <svg width={size} height={size} viewBox="0 0 96 96" fill="none" aria-hidden="true">
    {/* Top-left yellow/peach piece */}
    <path
      d="M18 22C18 17.5 21.5 14 26 14H46V26C46 29 49 31 51 29C53 27 56 29 56 32V46H26C21.5 46 18 42.5 18 38V22Z"
      fill="#F7C768"
    />
    {/* Top-right coral/pink piece */}
    <path
      d="M46 14H70C74.5 14 78 17.5 78 22V46H64C61 46 59 49 61 51C63 53 61 56 58 56H46V14Z"
      fill="#F28A8A"
    />
    {/* Bottom-left sky-blue piece */}
    <path
      d="M18 46H46V78H26C21.5 78 18 74.5 18 70V46Z"
      fill="#7EC1EE"
    />
    {/* Bottom-right sage-green & lavender piece */}
    <path
      d="M46 46H78V70C78 74.5 74.5 78 70 78H46V46Z"
      fill="#85CFA0"
    />
    {/* Center heart */}
    <path
      d="M48 61C48 61 34 52 34 42.5C34 38 37.5 34.5 42 34.5C44.8 34.5 47 36 48 38C49 36 51.2 34.5 54 34.5C58.5 34.5 62 38 62 42.5C62 52 48 61 48 61Z"
      fill="#FFFFFF"
    />
  </svg>
);

export const WelcomeChildrenIllustration: React.FC = () => (
  <svg viewBox="0 0 420 220" className="w-full h-auto max-w-md" fill="none" aria-hidden="true">
    {/* Soft grass hill */}
    <path d="M10 190 Q210 155 410 190 L410 220 L10 220 Z" fill="#C7E8B5" />
    {/* Child 1 - Left curly hair blue hoodie */}
    <circle cx="74" cy="122" r="24" fill="#F9CFB7" />
    <path d="M50 118 C48 96 66 86 82 92 C98 92 102 110 96 122 C90 108 62 106 50 118Z" fill="#B86B43" />
    <circle cx="66" cy="124" r="2.6" fill="#272238" />
    <circle cx="82" cy="124" r="2.6" fill="#272238" />
    <path d="M68 134 Q74 139 80 134" stroke="#272238" strokeWidth="2.4" strokeLinecap="round" />
    <rect x="52" y="146" width="44" height="46" rx="18" fill="#77AEE8" />

    {/* Child 2 - Glasses & pink shirt with teddy bear */}
    <circle cx="152" cy="116" r="24" fill="#FCE0CE" />
    <path d="M126 116 C126 92 178 92 178 116 C174 103 130 103 126 116Z" fill="#734E3C" />
    <circle cx="143" cy="118" r="7" stroke="#6C4AB6" strokeWidth="2.4" fill="#FFFFFF" fillOpacity="0.4" />
    <circle cx="161" cy="118" r="7" stroke="#6C4AB6" strokeWidth="2.4" fill="#FFFFFF" fillOpacity="0.4" />
    <line x1="150" y1="118" x2="154" y2="118" stroke="#6C4AB6" strokeWidth="2.2" />
    <circle cx="143" cy="118" r="2.2" fill="#272238" />
    <circle cx="161" cy="118" r="2.2" fill="#272238" />
    <path d="M146 129 Q152 134 158 129" stroke="#272238" strokeWidth="2.3" strokeLinecap="round" />
    <rect x="130" y="140" width="44" height="48" rx="18" fill="#F29EB8" />
    {/* Cute Teddy Bear */}
    <circle cx="176" cy="166" r="14" fill="#D49A6A" />
    <circle cx="166" cy="154" r="5" fill="#D49A6A" />
    <circle cx="186" cy="154" r="5" fill="#D49A6A" />
    <circle cx="176" cy="169" r="5" fill="#F2CFAF" />

    {/* Child 3 - Smiling curly dark hair yellow/green shirt */}
    <circle cx="236" cy="116" r="24" fill="#C68863" />
    <circle cx="222" cy="96" r="11" fill="#3B2922" />
    <circle cx="236" cy="92" r="12" fill="#3B2922" />
    <circle cx="250" cy="96" r="11" fill="#3B2922" />
    <circle cx="228" cy="118" r="2.5" fill="#272238" />
    <circle cx="244" cy="118" r="2.5" fill="#272238" />
    <path d="M229 128 Q236 135 243 128" stroke="#272238" strokeWidth="2.4" strokeLinecap="round" />
    <rect x="214" y="140" width="44" height="48" rx="18" fill="#82CA96" />

    {/* Child 4 - Friendly girl in wheelchair with tablet/book */}
    <circle cx="322" cy="118" r="23" fill="#FAD7C3" />
    <path d="M298 118 C298 94 346 94 346 118 L348 136 L296 136 Z" fill="#5D3E32" />
    <circle cx="322" cy="120" r="20" fill="#FAD7C3" />
    <circle cx="315" cy="120" r="2.4" fill="#272238" />
    <circle cx="329" cy="120" r="2.4" fill="#272238" />
    <path d="M316 130 Q322 135 328 130" stroke="#272238" strokeWidth="2.3" strokeLinecap="round" />
    <rect x="303" y="141" width="38" height="36" rx="14" fill="#B596EA" />
    {/* Wheelchair wheel */}
    <circle cx="326" cy="176" r="24" stroke="#6C4AB6" strokeWidth="5" fill="#FFFFFF" fillOpacity="0.45" />
    <circle cx="326" cy="176" r="6" fill="#6C4AB6" />
  </svg>
);

export const AnamnesisBoyIllustration: React.FC = () => (
  <svg viewBox="0 0 240 240" className="w-full h-auto max-w-[230px]" fill="none" aria-hidden="true">
    <circle cx="120" cy="130" r="88" fill="#EDE7FA" />
    {/* Question marks */}
    <text x="34" y="88" fontSize="34" fontWeight="800" fill="#F28A8A" fontFamily="Outfit, sans-serif">?</text>
    <text x="184" y="84" fontSize="30" fontWeight="800" fill="#6C4AB6" fontFamily="Outfit, sans-serif">?</text>
    <text x="192" y="146" fontSize="26" fontWeight="800" fill="#F0B949" fontFamily="Outfit, sans-serif">?</text>
    {/* Character */}
    <rect x="78" y="158" width="84" height="58" rx="28" fill="#77AEE8" />
    <circle cx="120" cy="112" r="42" fill="#FAD9C4" />
    <path
      d="M78 106 C76 74 106 60 130 66 C155 68 164 88 160 110 C150 92 92 90 78 106Z"
      fill="#7A4C34"
    />
    <circle cx="105" cy="114" r="4" fill="#272238" />
    <circle cx="135" cy="114" r="4" fill="#272238" />
    <circle cx="94" cy="124" r="5" fill="#F5A8B8" opacity="0.6" />
    <circle cx="146" cy="124" r="5" fill="#F5A8B8" opacity="0.6" />
    <path d="M112 132 Q120 136 128 132" stroke="#272238" strokeWidth="3" strokeLinecap="round" />
    {/* Hand on chin */}
    <circle cx="118" cy="154" r="11" fill="#FAD9C4" />
  </svg>
);

export const DinoStarMascot: React.FC = () => (
  <svg viewBox="0 0 210 210" className="w-40 h-40 sm:w-48 sm:h-48" fill="none" aria-hidden="true">
    {/* Spikes */}
    <circle cx="138" cy="48" r="8" fill="#69B387" />
    <circle cx="155" cy="68" r="8" fill="#69B387" />
    <circle cx="164" cy="92" r="8" fill="#69B387" />
    {/* Tail & Body */}
    <path
      d="M150 165 C178 165 186 142 170 132 C164 110 156 80 144 58 C134 40 105 38 92 54 C80 68 86 92 92 106 C78 118 76 150 92 168 C108 182 134 178 150 165Z"
      fill="#9ED9B3"
    />
    {/* Belly */}
    <ellipse cx="108" cy="144" rx="22" ry="28" fill="#FBF1CF" />
    {/* Spots */}
    <circle cx="144" cy="120" r="6" fill="#7AC295" />
    <circle cx="152" cy="138" r="4.5" fill="#7AC295" />
    {/* Face */}
    <circle cx="104" cy="70" r="4" fill="#272238" />
    <circle cx="126" cy="70" r="4" fill="#272238" />
    <circle cx="96" cy="78" r="4.5" fill="#F2A4B5" opacity="0.65" />
    <path d="M107 82 Q115 89 123 82" stroke="#272238" strokeWidth="3" strokeLinecap="round" />
    {/* Feet */}
    <ellipse cx="96" cy="176" rx="14" ry="8" fill="#7AC295" />
    <ellipse cx="136" cy="176" rx="14" ry="8" fill="#7AC295" />
    {/* Held Golden Star */}
    <path
      d="M66 94 L73 111 L91 113 L77 125 L81 143 L66 134 L51 143 L55 125 L41 113 L59 111 Z"
      fill="#F7CC5B"
      stroke="#E2AA2F"
      strokeWidth="2.5"
      strokeLinejoin="round"
    />
    <circle cx="88" cy="126" r="9" fill="#9ED9B3" />
  </svg>
);

export const HeadphonesIllustration: React.FC = () => (
  <svg viewBox="0 0 260 200" className="w-56 h-auto" fill="none" aria-hidden="true">
    {/* Floating musical notes */}
    <path d="M36 92 V62 L52 57 V86" stroke="#F0AE42" strokeWidth="4" strokeLinecap="round" />
    <circle cx="31" cy="94" r="6" fill="#F0AE42" />
    <circle cx="47" cy="89" r="6" fill="#F0AE42" />

    <path d="M214 78 V48 L228 44" stroke="#E57FA0" strokeWidth="4" strokeLinecap="round" />
    <circle cx="209" cy="80" r="6" fill="#E57FA0" />

    <path d="M44 148 V126 L56 122" stroke="#64A8E0" strokeWidth="3.5" strokeLinecap="round" />
    <circle cx="40" cy="150" r="5.5" fill="#64A8E0" />

    <path d="M212 138 V112 L226 108 V132" stroke="#75C28E" strokeWidth="3.5" strokeLinecap="round" />
    <circle cx="207" cy="140" r="5.5" fill="#75C28E" />

    {/* Headband */}
    <path
      d="M68 118 C68 62 192 62 192 118"
      stroke="#8565C9"
      strokeWidth="16"
      strokeLinecap="round"
    />
    <path
      d="M72 116 C74 68 186 68 188 116"
      stroke="#A88BE6"
      strokeWidth="6"
      strokeLinecap="round"
    />

    {/* Left Earcup */}
    <rect x="52" y="102" width="32" height="58" rx="16" fill="#6AA8E2" />
    <rect x="76" y="108" width="14" height="46" rx="7" fill="#E89CC2" />

    {/* Right Earcup */}
    <rect x="176" y="102" width="32" height="58" rx="16" fill="#6AA8E2" />
    <rect x="170" y="108" width="14" height="46" rx="7" fill="#E89CC2" />
  </svg>
);

export const SportCardIllustration: React.FC<{ sportId: string }> = ({ sportId }) => {
  switch (sportId) {
    case 'natacao':
      return (
        <svg viewBox="0 0 96 80" className="w-20 h-16" fill="none" aria-hidden="true">
          <path d="M8 58 Q24 50 40 58 T72 58 T92 58 L92 76 L8 76 Z" fill="#82C2ED" />
          <circle cx="48" cy="34" r="16" fill="#FAD7C3" />
          <path d="M32 30 C32 18 64 18 64 30 Z" fill="#5D9BE0" />
          <rect x="36" y="29" width="10" height="7" rx="3" fill="#FFFFFF" stroke="#2E6DA8" strokeWidth="2" />
          <rect x="50" y="29" width="10" height="7" rx="3" fill="#FFFFFF" stroke="#2E6DA8" strokeWidth="2" />
          <path d="M44 41 Q48 44 52 41" stroke="#272238" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case 'karate':
    case 'taekwondo':
    case 'artes_marciais':
      return (
        <svg viewBox="0 0 96 80" className="w-20 h-16" fill="none" aria-hidden="true">
          <circle cx="48" cy="24" r="14" fill="#FAD7C3" />
          <path d="M34 22 C34 10 62 10 62 22 C58 16 38 16 34 22Z" fill="#6D4534" />
          <circle cx="43" cy="24" r="2" fill="#272238" />
          <circle cx="53" cy="24" r="2" fill="#272238" />
          <path d="M32 40 H64 L68 72 H28 Z" fill="#FFFFFF" stroke="#D5CEE2" strokeWidth="2" />
          <rect
            x="30"
            y="54"
            width="36"
            height="6"
            rx="2"
            fill={sportId === 'taekwondo' ? '#3B82B8' : sportId === 'karate' ? '#D9735B' : '#6C4AB6'}
          />
        </svg>
      );
    case 'yoga':
    case 'equilibrio_corpo':
      return (
        <svg viewBox="0 0 96 80" className="w-20 h-16" fill="none" aria-hidden="true">
          <circle cx="48" cy="22" r="13" fill="#FAD7C3" />
          <path d="M35 20 C35 9 61 9 61 20 Z" fill="#4D352B" />
          <circle cx="48" cy="10" r="6" fill="#4D352B" />
          <rect x="36" y="36" width="24" height="24" rx="10" fill="#B695EB" />
          <path d="M22 68 Q48 56 74 68" stroke="#85CFA0" strokeWidth="6" strokeLinecap="round" />
        </svg>
      );
    case 'danca':
      return (
        <svg viewBox="0 0 96 80" className="w-20 h-16" fill="none" aria-hidden="true">
          <circle cx="48" cy="22" r="12" fill="#FAD7C3" />
          <path d="M35 20 C35 8 61 8 61 20 Z" fill="#7D4C38" />
          <path d="M34 36 H62 L69 62 H27 Z" fill="#F29EB8" />
          <path d="M26 42 Q34 35 38 40 M70 36 Q62 34 58 40" stroke="#FAD7C3" strokeWidth="5" strokeLinecap="round" />
          <circle cx="22" cy="24" r="3" fill="#9C57B8" />
          <path d="M24 24V15L30 14" stroke="#9C57B8" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case 'ciclismo':
    case 'individuais_foco':
      return (
        <svg viewBox="0 0 96 80" className="w-20 h-16" fill="none" aria-hidden="true">
          <circle cx="30" cy="54" r="14" stroke="#6C4AB6" strokeWidth="4" fill="#FFFFFF" />
          <circle cx="66" cy="54" r="14" stroke="#6C4AB6" strokeWidth="4" fill="#FFFFFF" />
          <path d="M30 54 L46 36 L60 36 L66 54 M46 36 L52 54" stroke="#F0A570" strokeWidth="4" strokeLinecap="round" />
        </svg>
      );
    case 'basquete':
      return (
        <svg viewBox="0 0 96 80" className="w-20 h-16" fill="none" aria-hidden="true">
          <circle cx="48" cy="40" r="23" fill="#F29B6B" stroke="#B85741" strokeWidth="2.5" />
          <path d="M25 40 H71 M48 17 V63 M32 23 Q48 40 32 57 M64 23 Q48 40 64 57" stroke="#B85741" strokeWidth="2.2" />
        </svg>
      );
    case 'volei':
      return (
        <svg viewBox="0 0 96 80" className="w-20 h-16" fill="none" aria-hidden="true">
          <circle cx="48" cy="40" r="23" fill="#FFFDF9" stroke="#2F6E9C" strokeWidth="2.5" />
          <path d="M27 32 Q48 42 69 32 M31 53 Q48 42 65 53 M48 17 Q54 40 48 63" stroke="#77B3E8" strokeWidth="3" strokeLinecap="round" />
        </svg>
      );
    case 'caminhada':
      return (
        <svg viewBox="0 0 96 80" className="w-20 h-16" fill="none" aria-hidden="true">
          <path d="M12 64 Q48 52 84 64 L84 74 H12 Z" fill="#AED99E" />
          <rect x="66" y="34" width="6" height="24" rx="2" fill="#9D7356" />
          <circle cx="69" cy="28" r="12" fill="#77B88B" />
          <ellipse cx="30" cy="48" rx="9" ry="6" transform="rotate(-12 30 48)" fill="#E8925C" />
          <ellipse cx="48" cy="56" rx="9" ry="6" transform="rotate(8 48 56)" fill="#6C4AB6" />
        </svg>
      );
    case 'atletismo':
      return (
        <svg viewBox="0 0 96 80" className="w-20 h-16" fill="none" aria-hidden="true">
          <circle cx="48" cy="20" r="10" fill="#FAD7C3" />
          <path d="M36 32 L54 30 L50 48 L36 46 Z" fill="#F2C85B" />
          <path d="M36 46 L26 62 M50 48 L64 60" stroke="#4361AA" strokeWidth="6" strokeLinecap="round" />
          <path d="M14 68 H82" stroke="#D9735B" strokeWidth="4" strokeLinecap="round" strokeDasharray="8 6" />
        </svg>
      );
    case 'tenis':
      return (
        <svg viewBox="0 0 96 80" className="w-20 h-16" fill="none" aria-hidden="true">
          <ellipse cx="42" cy="30" rx="16" ry="20" transform="rotate(-25 42 30)" fill="#DFEEFF" stroke="#4361AA" strokeWidth="3.5" />
          <line x1="51" y1="45" x2="66" y2="66" stroke="#6C4AB6" strokeWidth="5" strokeLinecap="round" />
          <circle cx="68" cy="30" r="9" fill="#DDF06A" stroke="#79A336" strokeWidth="2" />
        </svg>
      );
    case 'equoterapia':
      return (
        <svg viewBox="0 0 96 80" className="w-20 h-16" fill="none" aria-hidden="true">
          <ellipse cx="48" cy="54" rx="26" ry="15" fill="#B98359" />
          <path d="M62 46 L72 24 L82 28 L74 52 Z" fill="#B98359" />
          <circle cx="44" cy="26" r="11" fill="#FAD7C3" />
          <path d="M32 22 C32 13 56 13 56 22 Z" fill="#6CA8DF" />
          <rect x="36" y="37" width="16" height="16" rx="6" fill="#82CA96" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 96 80" className="w-20 h-16" fill="none" aria-hidden="true">
          <circle cx="48" cy="40" r="24" fill="#FFFFFF" stroke="#272238" strokeWidth="2.5" />
          <polygon points="48,26 59,34 55,47 41,47 37,34" fill="#272238" />
        </svg>
      );
  }
};

export const FamilyChildIllustration: React.FC<{ className?: string }> = ({
  className = 'w-36 h-28 shrink-0',
}) => (
  <svg viewBox="0 0 180 130" className={className} fill="none" aria-hidden="true">
    <ellipse cx="90" cy="112" rx="72" ry="12" fill="#E3D9FA" opacity="0.65" />
    {/* Parent left */}
    <circle cx="52" cy="42" r="16" fill="#FAD7C3" />
    <path d="M36 42C36 26 68 26 68 42C64 33 40 33 36 42Z" fill="#6D4534" />
    <rect x="34" y="59" width="36" height="48" rx="16" fill="#8DB8E8" />
    {/* Parent right */}
    <circle cx="128" cy="44" r="16" fill="#C98A65" />
    <path d="M112 42C112 24 144 24 144 42C139 32 117 32 112 42Z" fill="#3B2922" />
    <rect x="110" y="61" width="36" height="46" rx="16" fill="#F2A4BE" />
    {/* Smiling Child in center */}
    <circle cx="90" cy="60" r="14" fill="#FCE0CE" />
    <path d="M76 58C76 44 104 44 104 58C99 50 81 50 76 58Z" fill="#8B5A3C" />
    <circle cx="85" cy="60" r="2" fill="#272238" />
    <circle cx="95" cy="60" r="2" fill="#272238" />
    <path d="M86 67Q90 71 94 67" stroke="#272238" strokeWidth="2" strokeLinecap="round" />
    <rect x="76" y="75" width="28" height="34" rx="12" fill="#82CA96" />
    {/* Warm Heart above */}
    <path
      d="M90 36C90 36 80 29 80 22.5C80 19 82.8 16.5 86 16.5C87.9 16.5 89.3 17.5 90 19C90.7 17.5 92.1 16.5 94 16.5C97.2 16.5 100 19 100 22.5C100 29 90 36 90 36Z"
      fill="#F28A8A"
    />
  </svg>
);
