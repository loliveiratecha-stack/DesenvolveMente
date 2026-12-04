import React from 'react';

interface ThemeIllustrationProps {
  motif: string;
  accentColor?: string;
  size?: number;
  className?: string;
}

export const ThemeIllustration: React.FC<ThemeIllustrationProps> = ({
  motif,
  accentColor = '#6A4FA3',
  size = 56,
  className = '',
}) => {
  const common = {
    width: size,
    height: size,
    viewBox: '0 0 80 80',
    fill: 'none',
    xmlns: 'http://www.w3.org/2000/svg',
    className,
  };

  // Numbers 1..12
  if (motif.startsWith('num_')) {
    const num = motif.replace('num_', '');
    const count = Math.min(Number(num) || 1, 12);
    const cols = count <= 3 ? count : count <= 6 ? 3 : 4;
    return (
      <svg {...common} aria-hidden="true">
        <rect x="8" y="8" width="64" height="64" rx="16" fill="#FFFFFF" fillOpacity="0.65" />
        <text
          x="40"
          y="38"
          textAnchor="middle"
          fill={accentColor}
          fontSize="26"
          fontWeight="700"
          fontFamily="Outfit, sans-serif"
        >
          {num}
        </text>
        {Array.from({ length: count }).map((_, idx) => {
          const row = Math.floor(idx / cols);
          const col = idx % cols;
          const totalW = (cols - 1) * 9;
          const cx = 40 - totalW / 2 + col * 9;
          const cy = 50 + row * 8;
          return <circle key={idx} cx={cx} cy={cy} r="2.6" fill={accentColor} opacity="0.75" />;
        })}
      </svg>
    );
  }

  switch (motif) {
    case 'fox':
      return (
        <svg {...common} aria-hidden="true">
          <path d="M18 22L28 34H52L62 22L58 48C56 58 48 64 40 64C32 64 24 58 22 48L18 22Z" fill="#E8925C" />
          <path d="M22 44C26 55 34 62 40 62C46 62 54 55 58 44L40 50L22 44Z" fill="#FFF7EE" />
          <circle cx="33" cy="41" r="2.8" fill="#2B2830" />
          <circle cx="47" cy="41" r="2.8" fill="#2B2830" />
          <circle cx="40" cy="52" r="3.2" fill="#2B2830" />
        </svg>
      );
    case 'owl':
      return (
        <svg {...common} aria-hidden="true">
          <ellipse cx="40" cy="43" rx="22" ry="23" fill="#9E82CE" />
          <circle cx="31" cy="36" r="8" fill="#FFFDF9" />
          <circle cx="49" cy="36" r="8" fill="#FFFDF9" />
          <circle cx="31" cy="36" r="3.5" fill="#2B2830" />
          <circle cx="49" cy="36" r="3.5" fill="#2B2830" />
          <path d="M36 44L40 50L44 44H36Z" fill="#EBB44C" />
          <path d="M24 23L31 28L25 32Z" fill="#7D62AD" />
          <path d="M56 23L49 28L55 32Z" fill="#7D62AD" />
        </svg>
      );
    case 'turtle':
      return (
        <svg {...common} aria-hidden="true">
          <path d="M18 46C18 32 28 24 41 24C54 24 62 32 62 46H18Z" fill="#6AA87B" />
          <circle cx="65" cy="42" r="7" fill="#95C9A2" />
          <circle cx="67" cy="40" r="1.8" fill="#2B2830" />
          <rect x="23" y="46" width="8" height="11" rx="4" fill="#95C9A2" />
          <rect x="49" y="46" width="8" height="11" rx="4" fill="#95C9A2" />
          <path d="M29 36H49M39 27V44" stroke="#E1EFE4" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      );
    case 'rabbit':
      return (
        <svg {...common} aria-hidden="true">
          <ellipse cx="32" cy="24" rx="5.5" ry="15" fill="#F2CFD9" stroke="#D99EB0" strokeWidth="2" />
          <ellipse cx="48" cy="24" rx="5.5" ry="15" fill="#F2CFD9" stroke="#D99EB0" strokeWidth="2" />
          <circle cx="40" cy="47" r="17" fill="#FFF8F5" stroke="#D99EB0" strokeWidth="2" />
          <circle cx="34" cy="45" r="2.5" fill="#2B2830" />
          <circle cx="46" cy="45" r="2.5" fill="#2B2830" />
          <ellipse cx="40" cy="50" rx="3" ry="2" fill="#E38CA5" />
        </svg>
      );
    case 'whale':
      return (
        <svg {...common} aria-hidden="true">
          <path d="M14 44C14 31 25 24 41 24C55 24 63 32 63 43C63 52 54 57 40 57C24 57 14 52 14 44Z" fill="#77B3DC" />
          <path d="M60 44L70 36V51L60 44Z" fill="#77B3DC" />
          <circle cx="27" cy="39" r="2.6" fill="#2B2830" />
          <path d="M39 24C39 17 34 15 32 17M39 24C39 17 44 15 46 17" stroke="#77B3DC" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      );
    case 'sunflower':
      return (
        <svg {...common} aria-hidden="true">
          <path d="M40 42V68" stroke="#5E996B" strokeWidth="4.5" strokeLinecap="round" />
          <path d="M40 56C47 52 52 54 53 58C48 61 43 60 40 56Z" fill="#79B486" />
          {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((deg) => (
            <ellipse
              key={deg}
              cx="40"
              cy="19"
              rx="4.5"
              ry="10"
              fill="#F3C95B"
              transform={`rotate(${deg} 40 34)`}
            />
          ))}
          <circle cx="40" cy="34" r="10.5" fill="#7C563C" />
        </svg>
      );
    case 'brachiosaurus':
    case 'diplodocus':
      return (
        <svg {...common} aria-hidden="true">
          <path d="M18 53C18 43 27 38 38 38C45 38 49 32 50 21C51 16 56 15 60 18C63 20 62 25 57 26C55 36 53 49 48 54H24L14 58L18 53Z" fill="#77B487" />
          <rect x="26" y="51" width="6" height="12" rx="3" fill="#5D996D" />
          <rect x="41" y="51" width="6" height="12" rx="3" fill="#5D996D" />
          <circle cx="57" cy="20" r="1.8" fill="#2B2830" />
        </svg>
      );
    case 'triceratops':
      return (
        <svg {...common} aria-hidden="true">
          <ellipse cx="34" cy="46" rx="18" ry="13" fill="#E09B6B" />
          <path d="M47 32C54 27 61 32 59 42C57 49 49 50 45 45Z" fill="#D4844E" />
          <path d="M56 34L66 28M57 38L66 36" stroke="#FFF6EB" strokeWidth="3" strokeLinecap="round" />
          <rect x="23" y="54" width="6" height="9" rx="3" fill="#C97944" />
          <rect x="39" y="54" width="6" height="9" rx="3" fill="#C97944" />
          <circle cx="52" cy="39" r="2" fill="#2B2830" />
        </svg>
      );
    case 'stegosaurus':
      return (
        <svg {...common} aria-hidden="true">
          <path d="M27 34L32 23L37 34M37 31L43 20L48 32M48 34L54 25L57 36" fill="#E8B85C" />
          <ellipse cx="41" cy="46" rx="20" ry="12" fill="#73A982" />
          <circle cx="62" cy="45" r="6" fill="#73A982" />
          <circle cx="64" cy="44" r="1.6" fill="#2B2830" />
          <rect x="28" y="54" width="6" height="9" rx="3" fill="#5B8F69" />
          <rect x="46" y="54" width="6" height="9" rx="3" fill="#5B8F69" />
        </svg>
      );
    case 'rocket':
      return (
        <svg {...common} aria-hidden="true">
          <path d="M40 13C49 23 52 36 49 52H31C28 36 31 23 40 13Z" fill="#9A82D0" />
          <path d="M31 44L21 55L31 53Z" fill="#E5897B" />
          <path d="M49 44L59 55L49 53Z" fill="#E5897B" />
          <circle cx="40" cy="33" r="6" fill="#E0EEF8" stroke="#FFFFFF" strokeWidth="2.5" />
          <path d="M35 55L40 66L45 55Z" fill="#F2C65A" />
        </svg>
      );
    case 'saturn':
      return (
        <svg {...common} aria-hidden="true">
          <circle cx="40" cy="40" r="16" fill="#E8BF78" />
          <ellipse cx="40" cy="41" rx="28" ry="8" stroke="#9D83CC" strokeWidth="4" transform="rotate(-18 40 41)" />
        </svg>
      );
    case 'earth':
      return (
        <svg {...common} aria-hidden="true">
          <circle cx="40" cy="40" r="22" fill="#7DBBE5" />
          <path d="M27 31C32 27 38 30 37 36C36 41 30 43 26 39C23 36 24 33 27 31Z" fill="#7BC18F" />
          <path d="M45 36C51 35 56 41 53 48C50 53 43 52 42 46C41 41 42 37 45 36Z" fill="#7BC18F" />
        </svg>
      );
    case 'moon':
      return (
        <svg {...common} aria-hidden="true">
          <path d="M49 18C35 19 25 30 26 43C27 55 38 63 51 61C41 58 36 49 37 39C38 29 43 22 49 18Z" fill="#ECC35D" />
          <circle cx="55" cy="28" r="2.5" fill="#B59AD9" />
          <circle cx="58" cy="44" r="2" fill="#B59AD9" />
        </svg>
      );
    case 'star':
    case 'shape_star':
      return (
        <svg {...common} aria-hidden="true">
          <path
            d="M40 14L47.5 29.5L64.5 32L52.2 44L55.1 61L40 53L24.9 61L27.8 44L15.5 32L32.5 29.5L40 14Z"
            fill="#F2C85B"
            stroke="#D6A431"
            strokeWidth="2"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'tree':
      return (
        <svg {...common} aria-hidden="true">
          <rect x="35" y="45" width="10" height="20" rx="4" fill="#9D7356" />
          <circle cx="40" cy="32" r="16" fill="#7AB88A" />
          <circle cx="29" cy="39" r="11" fill="#8EC89D" />
          <circle cx="51" cy="39" r="11" fill="#8EC89D" />
        </svg>
      );
    case 'mushroom':
      return (
        <svg {...common} aria-hidden="true">
          <rect x="33" y="40" width="14" height="22" rx="6" fill="#F5EDE0" stroke="#D7C8B5" strokeWidth="2" />
          <path d="M17 42C17 26 27 18 40 18C53 18 63 26 63 42H17Z" fill="#DF8175" />
          <circle cx="31" cy="30" r="3.5" fill="#FFF7F2" />
          <circle cx="47" cy="27" r="3" fill="#FFF7F2" />
          <circle cx="42" cy="36" r="2.5" fill="#FFF7F2" />
        </svg>
      );
    case 'butterfly':
      return (
        <svg {...common} aria-hidden="true">
          <ellipse cx="27" cy="33" rx="12" ry="11" fill="#E89CB4" />
          <ellipse cx="53" cy="33" rx="12" ry="11" fill="#E89CB4" />
          <ellipse cx="29" cy="49" rx="9" ry="8" fill="#B59AD9" />
          <ellipse cx="51" cy="49" rx="9" ry="8" fill="#B59AD9" />
          <rect x="38" y="25" width="4" height="32" rx="2" fill="#4A4252" />
        </svg>
      );
    case 'guitar':
    case 'xylophone':
    case 'note':
    case 'piano':
    case 'drum':
      return (
        <svg {...common} aria-hidden="true">
          <rect x="16" y="24" width="48" height="32" rx="10" fill="#F9E2E9" stroke="#C9738F" strokeWidth="2" />
          <rect x="22" y="31" width="6" height="18" rx="3" fill="#E5988B" />
          <rect x="31" y="32" width="6" height="16" rx="3" fill="#F1C76A" />
          <rect x="40" y="33" width="6" height="14" rx="3" fill="#82BC91" />
          <rect x="49" y="34" width="6" height="12" rx="3" fill="#7DB5DF" />
        </svg>
      );
    case 'sprout':
    case 'leaf':
    case 'fern':
    case 'clover':
      return (
        <svg {...common} aria-hidden="true">
          <path d="M40 62V36" stroke="#5A9A6B" strokeWidth="4" strokeLinecap="round" />
          <path d="M40 42C27 42 20 33 22 22C33 22 41 29 40 42Z" fill="#84C293" />
          <path d="M40 37C52 37 59 29 57 18C46 18 39 25 40 37Z" fill="#6AA87B" />
        </svg>
      );
    case 'train':
    case 'wagon':
    case 'station_train':
      return (
        <svg {...common} aria-hidden="true">
          <rect x="16" y="34" width="44" height="22" rx="6" fill="#77AEE8" />
          <rect x="38" y="22" width="22" height="16" rx="4" fill="#E88D7F" />
          <rect x="20" y="22" width="8" height="12" rx="3" fill="#6C4AB6" />
          <circle cx="26" cy="58" r="7" fill="#4B435E" />
          <circle cx="48" cy="58" r="7" fill="#4B435E" />
          <circle cx="26" cy="58" r="2.5" fill="#F7CC5B" />
          <circle cx="48" cy="58" r="2.5" fill="#F7CC5B" />
        </svg>
      );
    case 'rail':
    case 'ticket':
      return (
        <svg {...common} aria-hidden="true">
          <rect x="16" y="26" width="48" height="28" rx="6" fill="#FFF3CE" stroke="#D9A842" strokeWidth="2.5" />
          <path d="M24 36H56M24 44H48" stroke="#6C4AB6" strokeWidth="3" strokeLinecap="round" />
        </svg>
      );
    case 'car':
    case 'helmet':
      return (
        <svg {...common} aria-hidden="true">
          <path d="M16 46C16 38 22 34 30 34L36 25H52L58 34C63 35 66 39 66 46V52H16V46Z" fill="#E98778" />
          <rect x="34" y="28" width="16" height="8" rx="2" fill="#DFEEFF" />
          <circle cx="28" cy="54" r="7" fill="#433B56" />
          <circle cx="54" cy="54" r="7" fill="#433B56" />
          <circle cx="28" cy="54" r="2.8" fill="#F7CC5B" />
          <circle cx="54" cy="54" r="2.8" fill="#F7CC5B" />
        </svg>
      );
    case 'wheel':
      return (
        <svg {...common} aria-hidden="true">
          <circle cx="40" cy="40" r="22" stroke="#4B435E" strokeWidth="7" fill="#E0EEF8" />
          <circle cx="40" cy="40" r="8" fill="#F2C85B" />
        </svg>
      );
    case 'flag_checkered':
      return (
        <svg {...common} aria-hidden="true">
          <path d="M22 18V64" stroke="#5D5473" strokeWidth="4" strokeLinecap="round" />
          <rect x="24" y="18" width="36" height="24" rx="4" fill="#FFFFFF" stroke="#5D5473" strokeWidth="2" />
          <rect x="24" y="18" width="12" height="12" fill="#5D5473" />
          <rect x="48" y="18" width="12" height="12" fill="#5D5473" />
          <rect x="36" y="30" width="12" height="12" fill="#5D5473" />
        </svg>
      );
    case 'cherry_blossom':
    case 'rose':
    case 'tulip':
    case 'daisy':
    case 'lavender':
    case 'hydrangea':
    case 'flower':
    case 'lotus':
      return (
        <svg {...common} aria-hidden="true">
          <path d="M40 42V66" stroke="#6AA87B" strokeWidth="4" strokeLinecap="round" />
          <circle cx="40" cy="23" r="9" fill="#F5A3BD" />
          <circle cx="52" cy="33" r="9" fill="#F5A3BD" />
          <circle cx="46" cy="45" r="9" fill="#F5A3BD" />
          <circle cx="34" cy="45" r="9" fill="#F5A3BD" />
          <circle cx="28" cy="33" r="9" fill="#F5A3BD" />
          <circle cx="40" cy="35" r="7" fill="#F7CC5B" />
        </svg>
      );
    default: {
      // Soft friendly geometric emblem with accentColor
      return (
        <svg {...common} aria-hidden="true">
          <circle cx="40" cy="40" r="24" fill={accentColor} fillOpacity="0.16" />
          <circle cx="40" cy="40" r="15" fill={accentColor} fillOpacity="0.32" />
          <path
            d="M40 24L44.5 34.5L56 36L47.5 44L49.5 55.5L40 50L30.5 55.5L32.5 44L24 36L35.5 34.5L40 24Z"
            fill={accentColor}
          />
        </svg>
      );
    }
  }
};

interface EmotionFaceProps {
  emotion: 'alegre' | 'triste' | 'bravo' | 'sono' | 'ansioso' | 'orgulho' | 'alivio' | 'frustracao';
  size?: number;
}

export const EmotionFaceSVG: React.FC<EmotionFaceProps> = ({ emotion, size = 72 }) => {
  const palette: Record<string, { bg: string; stroke: string }> = {
    alegre: { bg: '#FBF1CF', stroke: '#8E6A14' },
    triste: { bg: '#E0EEF8', stroke: '#2F6E9C' },
    bravo: { bg: '#F9DFDC', stroke: '#B84F47' },
    sono: { bg: '#ECE5F8', stroke: '#6A4FA3' },
    ansioso: { bg: '#FBE6D4', stroke: '#B86234' },
    orgulho: { bg: '#E1EFE4', stroke: '#37784C' },
    alivio: { bg: '#E1EFE4', stroke: '#2F6E9C' },
    frustracao: { bg: '#F9E2E9', stroke: '#A84867' },
  };
  const colors = palette[emotion] || palette.alegre;

  return (
    <svg width={size} height={size} viewBox="0 0 80 80" fill="none" aria-hidden="true">
      <circle cx="40" cy="40" r="32" fill={colors.bg} stroke={colors.stroke} strokeWidth="2.5" />
      {emotion === 'sono' ? (
        <>
          <path d="M25 36C27 39 31 39 33 36" stroke={colors.stroke} strokeWidth="2.5" strokeLinecap="round" />
          <path d="M47 36C49 39 53 39 55 36" stroke={colors.stroke} strokeWidth="2.5" strokeLinecap="round" />
          <circle cx="40" cy="52" r="4" fill={colors.stroke} opacity="0.7" />
        </>
      ) : (
        <>
          <circle cx="29" cy="35" r="3.2" fill={colors.stroke} />
          <circle cx="51" cy="35" r="3.2" fill={colors.stroke} />
          {emotion === 'bravo' && (
            <>
              <path d="M24 27L34 31" stroke={colors.stroke} strokeWidth="2.6" strokeLinecap="round" />
              <path d="M56 27L46 31" stroke={colors.stroke} strokeWidth="2.6" strokeLinecap="round" />
            </>
          )}
          {(emotion === 'alegre' || emotion === 'orgulho' || emotion === 'alivio') && (
            <path d="M28 48C32 56 48 56 52 48" stroke={colors.stroke} strokeWidth="3" strokeLinecap="round" />
          )}
          {(emotion === 'triste' || emotion === 'frustracao') && (
            <path d="M29 54C33 47 47 47 51 54" stroke={colors.stroke} strokeWidth="3" strokeLinecap="round" />
          )}
          {emotion === 'ansioso' && (
            <path d="M28 51C32 48 36 53 40 50C44 47 48 52 52 49" stroke={colors.stroke} strokeWidth="2.8" strokeLinecap="round" />
          )}
          {emotion === 'bravo' && (
            <path d="M30 53C35 49 45 49 50 53" stroke={colors.stroke} strokeWidth="3" strokeLinecap="round" />
          )}
        </>
      )}
    </svg>
  );
};
