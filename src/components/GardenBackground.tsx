import React from 'react';

export const GardenBackground: React.FC = () => (
  <svg
    viewBox="0 0 1440 900"
    className="pointer-events-none absolute inset-0 h-full w-full"
    preserveAspectRatio="xMidYMid slice"
    aria-hidden="true"
  >
    {/* Soft Sun */}
    <circle cx="150" cy="115" r="64" fill="#FDE89D" opacity="0.92" />
    <circle cx="150" cy="115" r="46" fill="#FAD76B" />

    {/* Soft Clouds */}
    <g fill="#FFFFFF" opacity="0.88">
      <ellipse cx="330" cy="105" rx="60" ry="24" />
      <ellipse cx="366" cy="94" rx="40" ry="22" />
      <ellipse cx="1140" cy="120" rx="68" ry="26" />
      <ellipse cx="1185" cy="108" rx="44" ry="24" />
    </g>

    {/* Pastel Rainbow */}
    <path
      d="M960 290 C1050 85 1330 85 1430 295"
      stroke="#F8D5DF"
      strokeWidth="26"
      fill="none"
      strokeLinecap="round"
      opacity="0.78"
    />
    <path
      d="M982 298 C1064 114 1318 114 1408 302"
      stroke="#FCE9AE"
      strokeWidth="22"
      fill="none"
      strokeLinecap="round"
      opacity="0.78"
    />
    <path
      d="M1004 306 C1078 144 1306 144 1386 308"
      stroke="#CDEBD4"
      strokeWidth="20"
      fill="none"
      strokeLinecap="round"
      opacity="0.78"
    />

    {/* Rolling Meadow Hills */}
    <path d="M0 560 Q360 470 740 550 T1440 520 L1440 900 L0 900 Z" fill="#D5ECCB" />
    <path d="M0 640 Q420 570 840 645 T1440 615 L1440 900 L0 900 Z" fill="#C1E3B3" />
    <path d="M0 725 Q480 675 960 735 T1440 715 L1440 900 L0 900 Z" fill="#AED99E" />

    {/* Left & Right Trees */}
    <g>
      <rect x="64" y="470" width="22" height="125" rx="8" fill="#B58E71" />
      <circle cx="75" cy="445" r="58" fill="#9FD0A5" />
      <circle cx="38" cy="472" r="38" fill="#B1DCAC" />
      <circle cx="112" cy="474" r="40" fill="#B1DCAC" />
    </g>
    <g>
      <rect x="1342" y="460" width="24" height="135" rx="8" fill="#B58E71" />
      <circle cx="1354" cy="432" r="62" fill="#9FD0A5" />
      <circle cx="1310" cy="462" r="42" fill="#B1DCAC" />
      <circle cx="1396" cy="464" r="40" fill="#B1DCAC" />
    </g>

    {/* Garden Bushes */}
    <g className="garden-sway-soft" style={{ animationDelay: '-1.5s' }}>
      <circle cx="205" cy="618" r="46" fill="#96CB9B" />
      <circle cx="252" cy="630" r="36" fill="#A7D7AA" />
    </g>
    <g className="garden-sway-soft" style={{ animationDelay: '-3.4s' }}>
      <circle cx="1225" cy="615" r="46" fill="#96CB9B" />
      <circle cx="1175" cy="630" r="34" fill="#A7D7AA" />
    </g>

    {/* Soft Swaying Grass Tufts (Mato) */}
    {[
      { x: 55, y: 745, scale: 1.05, delay: '0s', color: '#87BF86' },
      { x: 145, y: 865, scale: 1.15, delay: '-1.2s', color: '#7EB87F' },
      { x: 245, y: 760, scale: 0.9, delay: '-2.6s', color: '#8EC68D' },
      { x: 355, y: 868, scale: 1.1, delay: '-0.8s', color: '#7BB57C' },
      { x: 420, y: 750, scale: 0.85, delay: '-3.1s', color: '#94CA92' },
      { x: 550, y: 872, scale: 1.15, delay: '-1.9s', color: '#7EB87F' },
      { x: 695, y: 765, scale: 0.9, delay: '-4.2s', color: '#8DC58C' },
      { x: 775, y: 874, scale: 1.1, delay: '-0.5s', color: '#7BB57C' },
      { x: 925, y: 755, scale: 0.95, delay: '-2.3s', color: '#8CC48B' },
      { x: 985, y: 870, scale: 1.12, delay: '-3.7s', color: '#7EB87F' },
      { x: 1125, y: 762, scale: 0.92, delay: '-1.4s', color: '#8CC48B' },
      { x: 1265, y: 868, scale: 1.18, delay: '-2.9s', color: '#7BB57C' },
      { x: 1385, y: 748, scale: 1.0, delay: '-4.0s', color: '#87BF86' },
    ].map((tuft, idx) => (
      <g key={`tuft-${idx}`} transform={`translate(${tuft.x}, ${tuft.y}) scale(${tuft.scale})`}>
        <g className="garden-sway" style={{ animationDelay: tuft.delay }}>
          <path
            d="M0 0 Q-10 -18 -16 -30 Q-4 -18 2 0 Z"
            fill={tuft.color}
          />
          <path
            d="M2 0 Q0 -24 2 -38 Q7 -22 6 0 Z"
            fill={tuft.color}
          />
          <path
            d="M6 0 Q14 -18 20 -28 Q12 -14 10 0 Z"
            fill={tuft.color}
          />
        </g>
      </g>
    ))}

    {/* Swaying Flowers across the garden */}
    {[
      { x: 95, y: 785, petal: '#F7C95C', center: '#8C6245', delay: '-0.4s' },
      { x: 185, y: 825, petal: '#F5A3BD', center: '#FCE28B', delay: '-2.1s' },
      { x: 295, y: 805, petal: '#FFFFFF', center: '#F6CA58', delay: '-3.6s' },
      { x: 470, y: 842, petal: '#C8B4F2', center: '#FCE28B', delay: '-1.2s' },
      { x: 590, y: 792, petal: '#F5A3BD', center: '#FCE28B', delay: '-2.9s' },
      { x: 640, y: 830, petal: '#F7C95C', center: '#8C6245', delay: '-4.4s' },
      { x: 860, y: 838, petal: '#F5A3BD', center: '#FCE28B', delay: '-0.9s' },
      { x: 955, y: 790, petal: '#C8B4F2', center: '#FCE28B', delay: '-3.1s' },
      { x: 1050, y: 815, petal: '#FFFFFF', center: '#F6CA58', delay: '-1.7s' },
      { x: 1190, y: 835, petal: '#F7C95C', center: '#8C6245', delay: '-2.5s' },
      { x: 1335, y: 795, petal: '#C8B4F2', center: '#FCE28B', delay: '-3.9s' },
    ].map((fl, i) => (
      <g key={i} transform={`translate(${fl.x}, ${fl.y})`}>
        <g className="garden-sway" style={{ animationDelay: fl.delay }}>
          <path d="M0 10 V38" stroke="#6DA874" strokeWidth="4" strokeLinecap="round" />
          <path d="M0 24 Q-10 18 -12 25 Q-6 29 0 27 Z" fill="#77B37E" />
          <path d="M0 28 Q10 22 12 29 Q6 33 0 31 Z" fill="#77B37E" />
          <circle cx="0" cy="-9" r="7" fill={fl.petal} />
          <circle cx="9" cy="-3" r="7" fill={fl.petal} />
          <circle cx="6" cy="7" r="7" fill={fl.petal} />
          <circle cx="-6" cy="7" r="7" fill={fl.petal} />
          <circle cx="-9" cy="-3" r="7" fill={fl.petal} />
          <circle cx="0" cy="0" r="6" fill={fl.center} />
        </g>
      </g>
    ))}

    {/* Gentle Butterflies */}
    <g transform="translate(245, 255) rotate(-12)">
      <g className="garden-float">
        <ellipse cx="-8" cy="-4" rx="9" ry="7" fill="#F4A8C0" />
        <ellipse cx="8" cy="-4" rx="9" ry="7" fill="#F4A8C0" />
        <ellipse cx="-6" cy="5" rx="6" ry="5" fill="#C9B4EE" />
        <ellipse cx="6" cy="5" rx="6" ry="5" fill="#C9B4EE" />
        <rect x="-1.5" y="-8" width="3" height="18" rx="1.5" fill="#4B435E" />
      </g>
    </g>
    <g transform="translate(1165, 315) rotate(10)">
      <g className="garden-float" style={{ animationDelay: '-3.5s' }}>
        <ellipse cx="-8" cy="-4" rx="9" ry="7" fill="#FAD76B" />
        <ellipse cx="8" cy="-4" rx="9" ry="7" fill="#FAD76B" />
        <ellipse cx="-6" cy="5" rx="6" ry="5" fill="#F6B88C" />
        <ellipse cx="6" cy="5" rx="6" ry="5" fill="#F6B88C" />
        <rect x="-1.5" y="-8" width="3" height="18" rx="1.5" fill="#4B435E" />
      </g>
    </g>
  </svg>
);
