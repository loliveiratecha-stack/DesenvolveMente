import React from 'react';
import { HyperfocusThemeId } from '../types/app';
import { DinoStarMascot } from './MascotIllustrations';

/* -------------------------------------------------------------------------- */
/* 1. Header Logos by Theme                                                   */
/* -------------------------------------------------------------------------- */
export const ThemeHeaderLogo: React.FC<{ themeId: HyperfocusThemeId }> = ({ themeId }) => {
  switch (themeId) {
    case 'dinossauros':
      // Jurassic Footprint
      return (
        <svg width="32" height="32" viewBox="0 0 40 40" fill="none" aria-hidden="true">
          <rect width="40" height="40" rx="11" fill="#E0F3E5" />
          <ellipse cx="20" cy="24" rx="7" ry="6.5" fill="#498A5F" />
          <ellipse cx="12" cy="14" rx="3" ry="4.5" transform="rotate(-18 12 14)" fill="#498A5F" />
          <ellipse cx="20" cy="11.5" rx="3.2" ry="4.8" fill="#498A5F" />
          <ellipse cx="28" cy="14" rx="3" ry="4.5" transform="rotate(18 28 14)" fill="#498A5F" />
        </svg>
      );
    case 'numeros':
      // 1 2 3 Pastel Blocks
      return (
        <svg width="38" height="32" viewBox="0 0 48 40" fill="none" aria-hidden="true">
          <rect x="2" y="10" width="13" height="20" rx="4" fill="#77B3E8" />
          <text x="8.5" y="24" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="800">1</text>
          <rect x="17.5" y="6" width="13" height="24" rx="4" fill="#F2C85B" />
          <text x="24" y="22" textAnchor="middle" fill="#4A3506" fontSize="11" fontWeight="800">2</text>
          <rect x="33" y="10" width="13" height="20" rx="4" fill="#E88D7F" />
          <text x="39.5" y="24" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="800">3</text>
        </svg>
      );
    case 'animais':
      // Golden Paw
      return (
        <svg width="32" height="32" viewBox="0 0 40 40" fill="none" aria-hidden="true">
          <rect width="40" height="40" rx="11" fill="#FFF3CE" />
          <ellipse cx="20" cy="24.5" rx="7" ry="5.5" fill="#E0A52B" />
          <circle cx="11.5" cy="16" r="2.8" fill="#E0A52B" />
          <circle cx="17" cy="12" r="2.8" fill="#E0A52B" />
          <circle cx="23" cy="12" r="2.8" fill="#E0A52B" />
          <circle cx="28.5" cy="16" r="2.8" fill="#E0A52B" />
        </svg>
      );
    case 'trem':
      // Miniature Locomotive
      return (
        <svg width="32" height="32" viewBox="0 0 40 40" fill="none" aria-hidden="true">
          <rect width="40" height="40" rx="11" fill="#DCE4F7" />
          <rect x="9" y="16" width="21" height="11" rx="3" fill="#4361AA" />
          <rect x="22" y="11" width="8" height="7" rx="2" fill="#E88D7F" />
          <rect x="11" y="11" width="4" height="5" rx="1.5" fill="#6C4AB6" />
          <circle cx="14" cy="28" r="3" fill="#272238" />
          <circle cx="25" cy="28" r="3" fill="#272238" />
        </svg>
      );
    case 'espaco':
      // Miniature Rocket Emblem
      return (
        <svg width="32" height="32" viewBox="0 0 40 40" fill="none" aria-hidden="true">
          <rect width="40" height="40" rx="11" fill="#E6EEFF" />
          <path d="M20 7C24 12 26 18 24 25H16C14 18 16 12 20 7Z" fill="#6C4AB6" />
          <path d="M16 21L11 26L16 25Z" fill="#E88D7F" />
          <path d="M24 21L29 26L24 25Z" fill="#E88D7F" />
          <circle cx="20" cy="17" r="2.8" fill="#DFEEFF" />
          <path d="M17.5 26L20 32L22.5 26Z" fill="#F2C85B" />
        </svg>
      );
    case 'floresta':
      // Emerald Tree & Amber Emblem
      return (
        <svg width="32" height="32" viewBox="0 0 40 40" fill="none" aria-hidden="true">
          <rect width="40" height="40" rx="11" fill="#E4F5EC" />
          <rect x="18" y="24" width="4" height="9" rx="1.5" fill="#A67449" />
          <circle cx="20" cy="17" r="7.5" fill="#2F8E5B" />
          <circle cx="14.5" cy="20" r="5" fill="#46A873" />
          <circle cx="25.5" cy="20" r="5" fill="#F2B938" opacity="0.85" />
        </svg>
      );
    case 'planetas':
      // Indigo-Sky Gradient Emblem with Gold Ringed Planet
      return (
        <svg width="32" height="32" viewBox="0 0 40 40" fill="none" aria-hidden="true">
          <defs>
            <linearGradient id="planetLogoGrad" x1="0" y1="0" x2="40" y2="40">
              <stop offset="0%" stopColor="#6C4AB6" />
              <stop offset="100%" stopColor="#5AA9E6" />
            </linearGradient>
          </defs>
          <rect width="40" height="40" rx="11" fill="url(#planetLogoGrad)" />
          <circle cx="20" cy="20" r="7" fill="#FAD475" />
          <ellipse cx="20" cy="20.5" rx="13" ry="3.8" stroke="#FFFFFF" strokeWidth="2" transform="rotate(-18 20 20.5)" />
        </svg>
      );
    case 'carros':
      // Cute Pastel Car Emblem
      return (
        <svg width="32" height="32" viewBox="0 0 40 40" fill="none" aria-hidden="true">
          <rect width="40" height="40" rx="11" fill="#FDE5DC" />
          <path d="M8 23C8 19 11 17 15 17L17.5 13H24.5L27 17C30 17.5 32 19.5 32 23V26H8V23Z" fill="#D9735B" />
          <circle cx="14" cy="26.5" r="3" fill="#272238" />
          <circle cx="26" cy="26.5" r="3" fill="#272238" />
        </svg>
      );
    case 'musicas':
      // Lavender/Pink Staff & Treble Notes
      return (
        <svg width="32" height="32" viewBox="0 0 40 40" fill="none" aria-hidden="true">
          <rect width="40" height="40" rx="11" fill="#FBE7F3" />
          <path d="M8 15H32M8 20H32M8 25H32" stroke="#D2B6E8" strokeWidth="1.5" />
          <path d="M18 26V13L27 11V23" stroke="#9C57B8" strokeWidth="2.4" strokeLinecap="round" />
          <circle cx="15.5" cy="26.5" r="3" fill="#D86B94" />
          <circle cx="24.5" cy="23.5" r="3" fill="#9C57B8" />
        </svg>
      );
    case 'plantas':
      // Emerald Leaf with Amber Veins
      return (
        <svg width="32" height="32" viewBox="0 0 40 40" fill="none" aria-hidden="true">
          <rect width="40" height="40" rx="11" fill="#E3F5EB" />
          <path d="M12 29C12 17 20 10 30 10C30 20 24 29 12 29Z" fill="#2F8E5B" />
          <path d="M12 29C17 23 22 18 27 13" stroke="#F7C948" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      );
    case 'flores':
      // Soft Pink Blossom with Golden Center
      return (
        <svg width="32" height="32" viewBox="0 0 40 40" fill="none" aria-hidden="true">
          <rect width="40" height="40" rx="11" fill="#FCE4EC" />
          <circle cx="20" cy="13" r="4.5" fill="#EA84A6" />
          <circle cx="26.5" cy="18" r="4.5" fill="#EA84A6" />
          <circle cx="24" cy="25.5" r="4.5" fill="#EA84A6" />
          <circle cx="16" cy="25.5" r="4.5" fill="#EA84A6" />
          <circle cx="13.5" cy="18" r="4.5" fill="#EA84A6" />
          <circle cx="20" cy="20" r="4" fill="#F7CC5B" />
        </svg>
      );
    default:
      return (
        <svg width="32" height="32" viewBox="0 0 40 40" fill="none" aria-hidden="true">
          <rect width="40" height="40" rx="11" fill="#EDE7FA" />
          <path d="M20 9L23 16L31 17L25 22L26.5 30L20 26L13.5 30L15 22L9 17L17 16L20 9Z" fill="#6C4AB6" />
        </svg>
      );
  }
};

/* -------------------------------------------------------------------------- */
/* 2. Greeting Icon beside "Olá, Família!"                                    */
/* -------------------------------------------------------------------------- */
export const ThemeGreetingIcon: React.FC<{ themeId: HyperfocusThemeId }> = ({ themeId }) => {
  switch (themeId) {
    case 'trem':
      // Coral Train Station
      return (
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#FDE5DC]">
          <svg width="28" height="28" viewBox="0 0 32 32" fill="none" aria-hidden="true">
            <path d="M4 14L16 6L28 14" stroke="#C95843" strokeWidth="2.5" strokeLinecap="round" />
            <rect x="7" y="14" width="18" height="12" rx="2" fill="#F29B87" />
            <circle cx="16" cy="19" r="3" fill="#FFFDF9" />
            <path d="M16 17.5V19L17.2 20" stroke="#C95843" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
        </div>
      );
    case 'espaco':
      // Coral & Amber Space Base
      return (
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#FDE5DC]">
          <svg width="28" height="28" viewBox="0 0 32 32" fill="none" aria-hidden="true">
            <path d="M8 25C8 17 11.5 11 16 11C20.5 11 24 17 24 25H8Z" fill="#E8866F" />
            <circle cx="16" cy="17" r="3.5" fill="#F7C948" />
            <path d="M16 6V11" stroke="#D96E57" strokeWidth="2.5" strokeLinecap="round" />
          </svg>
        </div>
      );
    case 'floresta':
      // Cozy Forest Cabin
      return (
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#E4F5EC]">
          <svg width="28" height="28" viewBox="0 0 32 32" fill="none" aria-hidden="true">
            <path d="M5 15L16 7L27 15" stroke="#37784C" strokeWidth="2.6" strokeLinecap="round" />
            <rect x="8" y="15" width="16" height="11" rx="2" fill="#C99265" />
            <rect x="13.5" y="19" width="5" height="7" rx="1.5" fill="#FFF3CE" />
          </svg>
        </div>
      );
    case 'planetas':
      // Coral & Amber Globe
      return (
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#FDE5DC]">
          <svg width="28" height="28" viewBox="0 0 32 32" fill="none" aria-hidden="true">
            <circle cx="16" cy="16" r="9.5" fill="#F29578" />
            <ellipse cx="16" cy="16" rx="13" ry="4" stroke="#F4B942" strokeWidth="2.2" transform="rotate(-18 16 16)" />
          </svg>
        </div>
      );
    case 'musicas':
      // Musical Stage House
      return (
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#FBE7F3]">
          <svg width="28" height="28" viewBox="0 0 32 32" fill="none" aria-hidden="true">
            <path d="M5 15L16 7L27 15V26H5V15Z" fill="#EAB0D0" />
            <circle cx="14" cy="21" r="2.2" fill="#5D2B6E" />
            <path d="M16 21V13L21 12" stroke="#5D2B6E" strokeWidth="2" strokeLinecap="round" />
          </svg>
        </div>
      );
    case 'plantas':
      // Coral & Amber Greenhouse
      return (
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#FDE5DC]">
          <svg width="28" height="28" viewBox="0 0 32 32" fill="none" aria-hidden="true">
            <path d="M6 14C6 9 10 6 16 6C22 6 26 9 26 14V26H6V14Z" fill="#FAD4C4" stroke="#D46B50" strokeWidth="2" />
            <path d="M16 22V14M16 18C12 18 11 14 14 13M16 16C20 16 21 12 18 11" stroke="#37784C" strokeWidth="2" strokeLinecap="round" />
          </svg>
        </div>
      );
    case 'flores':
      // Floral Home
      return (
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#FCE4EC]">
          <svg width="28" height="28" viewBox="0 0 32 32" fill="none" aria-hidden="true">
            <circle cx="16" cy="10" r="4" fill="#EA84A6" />
            <circle cx="22" cy="15" r="4" fill="#EA84A6" />
            <circle cx="19.5" cy="21.5" r="4" fill="#EA84A6" />
            <circle cx="12.5" cy="21.5" r="4" fill="#EA84A6" />
            <circle cx="10" cy="15" r="4" fill="#EA84A6" />
            <circle cx="16" cy="16" r="3.8" fill="#F7CC5B" />
          </svg>
        </div>
      );
    case 'numeros':
      return (
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#DFEEFF]">
          <svg width="28" height="28" viewBox="0 0 32 32" fill="none" aria-hidden="true">
            <rect x="5" y="7" width="10" height="10" rx="3" fill="#77B3E8" />
            <rect x="17" y="7" width="10" height="10" rx="3" fill="#F2C85B" />
            <rect x="11" y="18" width="10" height="10" rx="3" fill="#78C291" />
          </svg>
        </div>
      );
    case 'carros':
      return (
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#FDE5DC]">
          <svg width="28" height="28" viewBox="0 0 32 32" fill="none" aria-hidden="true">
            <path d="M5 19C5 16 7.5 14 11 14L13.5 10H20L22.5 14C25 14.5 27 16 27 19V22H5V19Z" fill="#D9735B" />
            <circle cx="10.5" cy="22.5" r="2.8" fill="#272238" />
            <circle cx="21.5" cy="22.5" r="2.8" fill="#272238" />
          </svg>
        </div>
      );
    case 'animais':
      // Cozy Den / Toca
      return (
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#FBE6D4]">
          <svg width="28" height="28" viewBox="0 0 32 32" fill="none" aria-hidden="true">
            <path d="M5 16L16 7L27 16V26H5V16Z" fill="#E89E68" />
            <path d="M12 26V19C12 16.8 20 16.8 20 19V26H12Z" fill="#FFF7EE" />
            <circle cx="16" cy="21" r="1.5" fill="#B86234" />
          </svg>
        </div>
      );
    default:
      // Dinosaurs Nest House
      return (
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#E0F3E5]">
          <svg width="28" height="28" viewBox="0 0 32 32" fill="none" aria-hidden="true">
            <path d="M5 15L16 7L27 15V26H5V15Z" fill="#77B88B" />
            <rect x="13" y="18" width="6" height="8" rx="2" fill="#FFF3CE" />
          </svg>
        </div>
      );
  }
};

/* -------------------------------------------------------------------------- */
/* 3. Custom SVG Hero Illustrations per Theme                                 */
/* -------------------------------------------------------------------------- */
export const ThemeHeroIllustration: React.FC<{ themeId: HyperfocusThemeId }> = ({ themeId }) => {
  switch (themeId) {
    case 'dinossauros':
      return (
        <div className="relative flex items-center justify-center">
          {/* Tropical leaves framing the Dino */}
          <svg
            viewBox="0 0 260 220"
            className="w-52 h-44 sm:w-64 sm:h-52"
            fill="none"
            aria-hidden="true"
          >
            {/* Left & Right Tropical Leaves */}
            <path d="M26 186 C18 140 44 108 74 126 C52 146 44 166 26 186Z" fill="#76BA8B" opacity="0.7" />
            <path d="M234 184 C242 138 214 108 184 126 C206 146 216 166 234 184Z" fill="#88C99B" opacity="0.75" />
            <path d="M40 94 C18 76 28 52 54 64 C50 76 48 84 40 94Z" fill="#A2D69E" opacity="0.8" />
            <g transform="translate(26, 6)">
              <DinoStarMascot />
            </g>
          </svg>
        </div>
      );

    case 'numeros':
      // Smiling 1, 2 and 3 number mascots
      return (
        <svg viewBox="0 0 260 200" className="w-56 h-44 sm:w-64 sm:h-48" fill="none" aria-hidden="true">
          <circle cx="130" cy="105" r="78" fill="#FFFFFF" fillOpacity="0.45" />
          {/* Mascot 1 - Sky Blue */}
          <g transform="translate(24, 52)">
            <rect x="6" y="18" width="46" height="82" rx="18" fill="#74B3E8" />
            <text x="29" y="54" textAnchor="middle" fill="#FFFFFF" fontSize="34" fontWeight="800" fontFamily="Outfit, sans-serif">1</text>
            <circle cx="21" cy="68" r="3" fill="#1E3C5C" />
            <circle cx="37" cy="68" r="3" fill="#1E3C5C" />
            <path d="M23 77 Q29 82 35 77" stroke="#1E3C5C" strokeWidth="2.5" strokeLinecap="round" />
          </g>
          {/* Mascot 2 - Solar Yellow */}
          <g transform="translate(96, 32)">
            <rect x="6" y="12" width="54" height="98" rx="22" fill="#F5CA5C" />
            <text x="33" y="52" textAnchor="middle" fill="#4E3808" fontSize="38" fontWeight="800" fontFamily="Outfit, sans-serif">2</text>
            <circle cx="24" cy="68" r="3.2" fill="#4E3808" />
            <circle cx="42" cy="68" r="3.2" fill="#4E3808" />
            <path d="M26 78 Q33 84 40 78" stroke="#4E3808" strokeWidth="2.6" strokeLinecap="round" />
          </g>
          {/* Mascot 3 - Soft Coral */}
          <g transform="translate(174, 54)">
            <rect x="6" y="16" width="48" height="82" rx="18" fill="#EF8D80" />
            <text x="30" y="52" textAnchor="middle" fill="#FFFFFF" fontSize="34" fontWeight="800" fontFamily="Outfit, sans-serif">3</text>
            <circle cx="22" cy="66" r="3" fill="#5A231C" />
            <circle cx="38" cy="66" r="3" fill="#5A231C" />
            <path d="M24 75 Q30 80 36 75" stroke="#5A231C" strokeWidth="2.5" strokeLinecap="round" />
          </g>
          {/* Floating golden star */}
          <path d="M222 22L226 31L236 32L229 38L231 48L222 43L213 48L215 38L208 32L218 31Z" fill="#F7CC5B" stroke="#E0A52B" strokeWidth="1.5" />
        </svg>
      );

    case 'animais':
      // Smiling little lion, friendly monkey, leaves & golden star
      return (
        <svg viewBox="0 0 260 205" className="w-56 h-44 sm:w-64 sm:h-48" fill="none" aria-hidden="true">
          {/* Savanna leaves */}
          <path d="M20 175 C15 135 45 110 68 128 C48 145 36 162 20 175Z" fill="#77B988" />
          <path d="M242 172 C245 132 215 108 192 128 C212 145 226 160 242 172Z" fill="#88C99B" />
          {/* Little Lion */}
          <g transform="translate(36, 48)">
            <circle cx="48" cy="52" r="36" fill="#E89D4C" />
            <circle cx="48" cy="54" r="25" fill="#FAD07A" />
            <circle cx="31" cy="31" r="8" fill="#FAD07A" />
            <circle cx="65" cy="31" r="8" fill="#FAD07A" />
            <circle cx="40" cy="50" r="3.2" fill="#272238" />
            <circle cx="56" cy="50" r="3.2" fill="#272238" />
            <polygon points="48,55 44,60 52,60" fill="#B86234" />
            <path d="M41 64 Q48 70 55 64" stroke="#272238" strokeWidth="2.5" strokeLinecap="round" />
            <rect x="26" y="84" width="44" height="44" rx="18" fill="#F4BC5C" />
          </g>
          {/* Friendly Monkey */}
          <g transform="translate(142, 62)">
            <circle cx="44" cy="44" r="24" fill="#B87D56" />
            <circle cx="20" cy="40" r="9" fill="#FAD4B4" />
            <circle cx="68" cy="40" r="9" fill="#FAD4B4" />
            <ellipse cx="44" cy="49" rx="18" ry="15" fill="#FAD4B4" />
            <circle cx="37" cy="41" r="3" fill="#272238" />
            <circle cx="51" cy="41" r="3" fill="#272238" />
            <path d="M38 54 Q44 59 50 54" stroke="#272238" strokeWidth="2.4" strokeLinecap="round" />
            <rect x="25" y="66" width="38" height="42" rx="16" fill="#B87D56" />
          </g>
          {/* Golden Star */}
          <path d="M130 22L135 33L147 35L138 43L140 55L130 49L120 55L122 43L113 35L125 33Z" fill="#F7CC5B" stroke="#E0A52B" strokeWidth="2" />
        </svg>
      );

    case 'trem':
      // Smiling Maria-Fumaça pulling wagon with golden star over dotted rails & hills
      return (
        <svg viewBox="0 0 270 200" className="w-60 h-44 sm:w-68 sm:h-48" fill="none" aria-hidden="true">
          {/* Clouds & Hills */}
          <ellipse cx="52" cy="42" rx="26" ry="12" fill="#FFFFFF" opacity="0.85" />
          <ellipse cx="208" cy="36" rx="28" ry="13" fill="#FFFFFF" opacity="0.85" />
          <path d="M10 158 Q80 120 150 158 T265 150 L265 182 L10 182 Z" fill="#C4E6C5" />
          {/* Steam puffs */}
          <circle cx="62" cy="64" r="10" fill="#FFFFFF" opacity="0.9" />
          <circle cx="76" cy="48" r="13" fill="#FFFFFF" opacity="0.82" />
          <circle cx="96" cy="36" r="15" fill="#FFFFFF" opacity="0.72" />
          {/* Dotted rail */}
          <line x1="12" y1="168" x2="258" y2="168" stroke="#6E7C9E" strokeWidth="4" strokeDasharray="8 6" strokeLinecap="round" />
          {/* Wagon with Golden Star */}
          <rect x="164" y="114" width="76" height="36" rx="10" fill="#F5CB64" />
          <path d="M202 82L207 95L221 97L211 106L213 120L202 113L191 120L193 106L183 97L197 95Z" fill="#F7CC5B" stroke="#D99C26" strokeWidth="2" />
          <circle cx="184" cy="154" r="10" fill="#464E6B" />
          <circle cx="220" cy="154" r="10" fill="#464E6B" />
          <circle cx="184" cy="154" r="4" fill="#F7CC5B" />
          <circle cx="220" cy="154" r="4" fill="#F7CC5B" />
          {/* Coupling */}
          <line x1="146" y1="138" x2="164" y2="138" stroke="#464E6B" strokeWidth="5" />
          {/* Smiling Locomotive */}
          <rect x="44" y="96" width="84" height="54" rx="12" fill="#5D84CE" />
          <rect x="92" y="72" width="44" height="78" rx="10" fill="#E88B7C" />
          <rect x="54" y="74" width="16" height="22" rx="4" fill="#6C4AB6" />
          <rect x="102" y="82" width="24" height="18" rx="4" fill="#DFEEFF" />
          {/* Smiling face on front */}
          <circle cx="62" cy="118" r="3" fill="#FFFFFF" />
          <circle cx="78" cy="118" r="3" fill="#FFFFFF" />
          <path d="M64 128 Q70 134 76 128" stroke="#FFFFFF" strokeWidth="2.8" strokeLinecap="round" />
          <circle cx="64" cy="154" r="11" fill="#464E6B" />
          <circle cx="114" cy="154" r="11" fill="#464E6B" />
          <circle cx="64" cy="154" r="4" fill="#F7CC5B" />
          <circle cx="114" cy="154" r="4" fill="#F7CC5B" />
        </svg>
      );

    case 'espaco':
      // Child astronaut floating next to ringed planet reaching for golden star + constellations
      return (
        <svg viewBox="0 0 260 205" className="w-56 h-44 sm:w-64 sm:h-48" fill="none" aria-hidden="true">
          {/* Constellations */}
          <path d="M26 42 L58 28 L88 52" stroke="#FFFFFF" strokeWidth="1.5" strokeDasharray="3 3" opacity="0.8" />
          <circle cx="26" cy="42" r="3" fill="#FFFFFF" />
          <circle cx="58" cy="28" r="3.5" fill="#F7CC5B" />
          <circle cx="88" cy="52" r="3" fill="#FFFFFF" />
          <circle cx="225" cy="38" r="3" fill="#F7CC5B" />
          <circle cx="42" cy="158" r="2.5" fill="#FFFFFF" />
          {/* Ringed Planet */}
          <g transform="translate(158, 92)">
            <circle cx="42" cy="42" r="28" fill="#A990E0" />
            <ellipse cx="42" cy="44" rx="46" ry="12" stroke="#F6C860" strokeWidth="5" transform="rotate(-16 42 44)" />
          </g>
          {/* Smiling Child Astronaut */}
          <g transform="translate(52, 46)">
            <rect x="24" y="64" width="44" height="50" rx="20" fill="#FFFFFF" stroke="#B6C4EC" strokeWidth="2.5" />
            <rect x="35" y="78" width="22" height="14" rx="5" fill="#77B3E8" />
            {/* Helmet */}
            <circle cx="46" cy="40" r="28" fill="#FFFFFF" stroke="#B6C4EC" strokeWidth="2.5" />
            <circle cx="46" cy="40" r="20" fill="#FAD7C3" />
            <circle cx="39" cy="39" r="2.8" fill="#272238" />
            <circle cx="53" cy="39" r="2.8" fill="#272238" />
            <path d="M40 48 Q46 53 52 48" stroke="#272238" strokeWidth="2.4" strokeLinecap="round" />
            {/* Reaching Arm */}
            <path d="M66 76 L92 58" stroke="#FFFFFF" strokeWidth="12" strokeLinecap="round" />
          </g>
          {/* Golden Star */}
          <path d="M158 58L163 70L176 72L166 80L169 93L158 87L147 93L150 80L140 72L153 70Z" fill="#F7CC5B" stroke="#E0A52B" strokeWidth="2" />
        </svg>
      );

    case 'floresta':
      // Smiling little fox + owl on mossy log, mushrooms, trees, fireflies & golden star
      return (
        <svg viewBox="0 0 270 205" className="w-60 h-44 sm:w-68 sm:h-48" fill="none" aria-hidden="true">
          {/* Background trees */}
          <rect x="28" y="88" width="12" height="68" rx="4" fill="#9E7354" />
          <circle cx="34" cy="70" r="28" fill="#7AB88B" />
          <rect x="220" y="78" width="12" height="78" rx="4" fill="#9E7354" />
          <circle cx="226" cy="60" r="30" fill="#6AA87B" />
          {/* Golden Fireflies */}
          <circle cx="72" cy="44" r="4" fill="#FCE279" />
          <circle cx="176" cy="36" r="4.5" fill="#FCE279" />
          <circle cx="204" cy="84" r="3.5" fill="#FCE279" />
          {/* Mossy Log */}
          <rect x="38" y="142" width="188" height="28" rx="14" fill="#9F7454" />
          <path d="M52 142 Q85 133 125 142 Q165 134 208 142 Z" fill="#7AC28C" />
          {/* Little Mushroom */}
          <rect x="200" y="160" width="10" height="16" rx="4" fill="#F8EFE2" />
          <path d="M188 162C188 150 222 150 222 162Z" fill="#DF8175" />
          {/* Smiling Little Fox */}
          <g transform="translate(56, 62)">
            <ellipse cx="38" cy="64" rx="22" ry="20" fill="#E8925C" />
            <path d="M14 26 L26 38 H50 L62 26 L56 54 C54 62 46 66 38 66 C30 66 22 62 20 54 Z" fill="#E8925C" />
            <path d="M21 48 C25 58 32 64 38 64 C44 64 51 58 55 48 L38 54 Z" fill="#FFF7EE" />
            <circle cx="31" cy="43" r="2.8" fill="#272238" />
            <circle cx="45" cy="43" r="2.8" fill="#272238" />
            <path d="M33 52 Q38 56 43 52" stroke="#272238" strokeWidth="2.2" strokeLinecap="round" />
          </g>
          {/* Cute Owl */}
          <g transform="translate(132, 68)">
            <ellipse cx="34" cy="42" rx="22" ry="25" fill="#9B7EC9" />
            <circle cx="26" cy="35" r="7.5" fill="#FFFFFF" />
            <circle cx="42" cy="35" r="7.5" fill="#FFFFFF" />
            <circle cx="26" cy="35" r="3" fill="#272238" />
            <circle cx="42" cy="35" r="3" fill="#272238" />
            <polygon points="31,42 37,42 34,47" fill="#F2B938" />
          </g>
          {/* Golden Star */}
          <path d="M128 24L133 34L144 36L136 43L138 54L128 49L118 54L120 43L112 36L123 34Z" fill="#F7CC5B" stroke="#E0A52B" strokeWidth="1.8" />
        </svg>
      );

    case 'planetas':
      // Smiling Saturn with gold/coral rings, Earth, Moon with craters, mini planets & smiling golden star
      return (
        <svg viewBox="0 0 270 205" className="w-60 h-44 sm:w-68 sm:h-48" fill="none" aria-hidden="true">
          {/* Dashed orbits */}
          <ellipse cx="135" cy="105" rx="115" ry="62" stroke="#FFFFFF" strokeWidth="1.8" strokeDasharray="5 5" opacity="0.8" />
          <ellipse cx="135" cy="105" rx="75" ry="38" stroke="#FFFFFF" strokeWidth="1.5" strokeDasharray="4 4" opacity="0.65" />
          {/* Smiling Saturn */}
          <g transform="translate(20, 42)">
            <circle cx="46" cy="46" r="24" fill="#F2C274" />
            <ellipse cx="46" cy="47" rx="40" ry="11" stroke="#E8897E" strokeWidth="5" transform="rotate(-18 46 47)" />
            <circle cx="39" cy="43" r="2.5" fill="#4E3510" />
            <circle cx="53" cy="43" r="2.5" fill="#4E3510" />
            <path d="M41 52 Q46 56 51 52" stroke="#4E3510" strokeWidth="2.2" strokeLinecap="round" />
          </g>
          {/* Smiling Earth */}
          <g transform="translate(110, 74)">
            <circle cx="42" cy="42" r="30" fill="#77B9E8" />
            <path d="M22 33 C28 28 36 31 35 39 C34 45 26 48 21 43 Z" fill="#78C28F" />
            <path d="M47 39 C54 37 61 45 57 53 C53 59 44 58 43 50 Z" fill="#78C28F" />
            <circle cx="34" cy="40" r="2.8" fill="#1E3C5C" />
            <circle cx="50" cy="40" r="2.8" fill="#1E3C5C" />
            <path d="M36 49 Q42 54 48 49" stroke="#1E3C5C" strokeWidth="2.4" strokeLinecap="round" />
          </g>
          {/* Full Moon with cute craters */}
          <g transform="translate(186, 48)">
            <circle cx="32" cy="32" r="22" fill="#F9E5A0" />
            <circle cx="23" cy="24" r="4" fill="#E3CB7D" />
            <circle cx="40" cy="38" r="5" fill="#E3CB7D" />
            <circle cx="38" cy="22" r="2.5" fill="#E3CB7D" />
          </g>
          {/* Mini orbiting planets */}
          <circle cx="56" cy="154" r="9" fill="#E88D7F" />
          <circle cx="216" cy="148" r="8" fill="#A68FE0" />
          {/* Smiling Golden Star */}
          <g transform="translate(122, 16)">
            <path d="M18 2L23 13L35 15L26 23L28 35L18 29L8 35L10 23L1 15L13 13Z" fill="#F7CC5B" stroke="#D99C26" strokeWidth="1.8" />
            <circle cx="14" cy="19" r="1.5" fill="#4E3510" />
            <circle cx="22" cy="19" r="1.5" fill="#4E3510" />
          </g>
        </svg>
      );

    case 'carros':
      // Smiling race car with checkered flags and golden trophy star
      return (
        <svg viewBox="0 0 270 200" className="w-60 h-44 sm:w-68 sm:h-48" fill="none" aria-hidden="true">
          {/* Winding pastel track */}
          <path d="M12 162 Q135 135 258 162" stroke="#D2CBE0" strokeWidth="26" strokeLinecap="round" />
          <path d="M12 162 Q135 135 258 162" stroke="#FFFFFF" strokeWidth="3" strokeDasharray="10 8" strokeLinecap="round" />
          {/* Checkered Flag */}
          <path d="M214 48V122" stroke="#5D5473" strokeWidth="4" strokeLinecap="round" />
          <rect x="216" y="48" width="32" height="22" rx="4" fill="#FFFFFF" stroke="#5D5473" strokeWidth="2" />
          <rect x="216" y="48" width="10" height="11" fill="#5D5473" />
          <rect x="238" y="48" width="10" height="11" fill="#5D5473" />
          <rect x="226" y="59" width="12" height="11" fill="#5D5473" />
          {/* Smiling Pastel Race Car */}
          <g transform="translate(40, 68)">
            <path d="M16 54C16 40 28 32 46 32L60 12H104L122 32C136 34 144 42 144 54V66H16V54Z" fill="#EA8573" />
            <path d="M64 18H100L112 34H54L64 18Z" fill="#DFEEFF" />
            <circle cx="122" cy="46" r="3" fill="#5A231C" />
            <circle cx="132" cy="46" r="3" fill="#5A231C" />
            <path d="M122 54 Q127 58 132 54" stroke="#5A231C" strokeWidth="2.2" strokeLinecap="round" />
            <circle cx="46" cy="68" r="15" fill="#433B56" />
            <circle cx="114" cy="68" r="15" fill="#433B56" />
            <circle cx="46" cy="68" r="6" fill="#F7CC5B" />
            <circle cx="114" cy="68" r="6" fill="#F7CC5B" />
          </g>
          {/* Golden Star */}
          <path d="M46 32L51 43L63 45L54 53L56 65L46 59L36 65L38 53L29 45L41 43Z" fill="#F7CC5B" stroke="#E0A52B" strokeWidth="1.8" />
        </svg>
      );

    case 'musicas':
      // Pastel guitar + smiling musical keyboard + golden star + staff & floating notes
      return (
        <svg viewBox="0 0 270 200" className="w-60 h-44 sm:w-68 sm:h-48" fill="none" aria-hidden="true">
          {/* Staff lines */}
          <path d="M18 48 Q135 28 252 48" stroke="#D3C2EC" strokeWidth="2" />
          <path d="M18 62 Q135 42 252 62" stroke="#D3C2EC" strokeWidth="2" />
          {/* Pastel Guitar */}
          <g transform="translate(24, 52) rotate(-14 40 70)">
            <ellipse cx="44" cy="96" rx="28" ry="26" fill="#F2B4C8" />
            <ellipse cx="44" cy="64" rx="20" ry="18" fill="#F2B4C8" />
            <circle cx="44" cy="78" r="9" fill="#FFF3CE" />
            <rect x="39" y="14" width="10" height="50" rx="4" fill="#9D7054" />
          </g>
          {/* Smiling Musical Keyboard */}
          <g transform="translate(106, 86)">
            <rect x="0" y="0" width="128" height="72" rx="16" fill="#9A80D4" />
            <rect x="10" y="28" width="108" height="34" rx="6" fill="#FFFFFF" />
            <rect x="24" y="28" width="10" height="20" rx="2" fill="#433B56" />
            <rect x="44" y="28" width="10" height="20" rx="2" fill="#433B56" />
            <rect x="74" y="28" width="10" height="20" rx="2" fill="#433B56" />
            <rect x="94" y="28" width="10" height="20" rx="2" fill="#433B56" />
            <circle cx="48" cy="14" r="3" fill="#FFFFFF" />
            <circle cx="80" cy="14" r="3" fill="#FFFFFF" />
            <path d="M56 18 Q64 24 72 18" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" />
          </g>
          {/* Golden Star */}
          <path d="M214 26L219 37L231 39L222 47L224 59L214 53L204 59L206 47L197 39L209 37Z" fill="#F7CC5B" stroke="#E0A52B" strokeWidth="1.8" />
        </svg>
      );

    case 'plantas':
      // Smiling pot/sprout + friendly sunflower + sunbeams + golden star
      return (
        <svg viewBox="0 0 270 205" className="w-60 h-44 sm:w-68 sm:h-48" fill="none" aria-hidden="true">
          {/* Soft morning sun & sunbeams */}
          <circle cx="216" cy="44" r="24" fill="#FCE797" />
          <path d="M180 62L160 72M194 78L182 94" stroke="#F6D56B" strokeWidth="3" strokeLinecap="round" />
          {/* Friendly Sunflower */}
          <g transform="translate(132, 42)">
            <path d="M44 48V122" stroke="#5D996B" strokeWidth="5.5" strokeLinecap="round" />
            {[0, 36, 72, 108, 144, 180, 216, 252, 288, 324].map((deg) => (
              <ellipse key={deg} cx="44" cy="20" rx="5.5" ry="12" fill="#F5CA5C" transform={`rotate(${deg} 44 38)`} />
            ))}
            <circle cx="44" cy="38" r="13" fill="#7D563B" />
            <circle cx="39" cy="36" r="2" fill="#FFFFFF" />
            <circle cx="49" cy="36" r="2" fill="#FFFFFF" />
            <path d="M40 42 Q44 45 48 42" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" />
          </g>
          {/* Smiling Terracotta Pot with Sprout */}
          <g transform="translate(46, 68)">
            <path d="M42 48V18" stroke="#4D8E5D" strokeWidth="5" strokeLinecap="round" />
            <path d="M42 32C24 32 16 20 20 8C34 8 44 18 42 32Z" fill="#82C493" />
            <path d="M42 26C60 26 68 14 64 2C50 2 40 12 42 26Z" fill="#63A875" />
            <path d="M18 48H66L60 98H24L18 48Z" fill="#E89D7A" />
            <rect x="14" y="42" width="56" height="12" rx="5" fill="#DF8A64" />
            <circle cx="34" cy="68" r="2.8" fill="#4A271B" />
            <circle cx="50" cy="68" r="2.8" fill="#4A271B" />
            <path d="M36 77 Q42 82 48 77" stroke="#4A271B" strokeWidth="2.4" strokeLinecap="round" />
          </g>
          {/* Golden Star */}
          <path d="M46 28L51 38L62 40L54 47L56 58L46 53L36 58L38 47L30 40L41 38Z" fill="#F7CC5B" stroke="#E0A52B" strokeWidth="1.8" />
        </svg>
      );

    case 'flores':
      // Smiling bouquet of flowers (tulip, daisy, cherry blossom) + butterfly + golden star
      return (
        <svg viewBox="0 0 270 205" className="w-60 h-44 sm:w-68 sm:h-48" fill="none" aria-hidden="true">
          {/* Floating petals */}
          <ellipse cx="42" cy="54" rx="6" ry="4" transform="rotate(-24 42 54)" fill="#F7B5CC" />
          <ellipse cx="228" cy="64" rx="6" ry="4" transform="rotate(20 228 64)" fill="#C9B4EE" />
          {/* Butterfly */}
          <g transform="translate(184, 34)">
            <ellipse cx="14" cy="14" rx="10" ry="8" fill="#F5A3BD" />
            <ellipse cx="30" cy="14" rx="10" ry="8" fill="#F5A3BD" />
            <rect x="20.5" y="10" width="3" height="16" rx="1.5" fill="#4B435E" />
          </g>
          {/* Stems */}
          <path d="M76 92V165M134 74V165M194 96V165" stroke="#62A174" strokeWidth="5" strokeLinecap="round" />
          {/* Left Tulip */}
          <g transform="translate(46, 52)">
            <path d="M12 20C12 40 48 40 48 20L42 4L30 16L18 4L12 20Z" fill="#C2A3EC" />
            <circle cx="24" cy="24" r="2.2" fill="#3B245B" />
            <circle cx="36" cy="24" r="2.2" fill="#3B245B" />
            <path d="M26 30 Q30 33 34 30" stroke="#3B245B" strokeWidth="2" strokeLinecap="round" />
          </g>
          {/* Center Smiling Cherry Blossom */}
          <g transform="translate(100, 38)">
            <circle cx="34" cy="14" r="12" fill="#F59AB8" />
            <circle cx="52" cy="28" r="12" fill="#F59AB8" />
            <circle cx="45" cy="48" r="12" fill="#F59AB8" />
            <circle cx="23" cy="48" r="12" fill="#F59AB8" />
            <circle cx="16" cy="28" r="12" fill="#F59AB8" />
            <circle cx="34" cy="34" r="14" fill="#F7CC5B" />
            <circle cx="29" cy="32" r="2.5" fill="#5E4109" />
            <circle cx="39" cy="32" r="2.5" fill="#5E4109" />
            <path d="M30 39 Q34 43 38 39" stroke="#5E4109" strokeWidth="2.2" strokeLinecap="round" />
          </g>
          {/* Right Daisy */}
          <g transform="translate(168, 66)">
            <circle cx="26" cy="12" r="8" fill="#FFFFFF" />
            <circle cx="39" cy="22" r="8" fill="#FFFFFF" />
            <circle cx="34" cy="36" r="8" fill="#FFFFFF" />
            <circle cx="18" cy="36" r="8" fill="#FFFFFF" />
            <circle cx="13" cy="22" r="8" fill="#FFFFFF" />
            <circle cx="26" cy="25" r="9" fill="#FAD25A" />
          </g>
          {/* Golden Star */}
          <path d="M36 122L40 131L50 132L43 139L45 148L36 144L27 148L29 139L22 132L32 131Z" fill="#F7CC5B" stroke="#E0A52B" strokeWidth="1.5" />
        </svg>
      );

    default:
      return <DinoStarMascot />;
  }
};
