import { memo } from 'react';

const Background = memo(() => {
  return (
    <div className="bg-environment">
      <div className="bg-sky" />

      {/* Animated sparkle stars */}
      {Array.from({ length: 12 }).map((_, i) => (
        <div
          key={`star-${i}`}
          className="sparkle"
          style={{
            left: `${8 + Math.random() * 84}%`,
            top: `${5 + Math.random() * 40}%`,
            animationDelay: `${Math.random() * 4}s`,
            animationDuration: `${2 + Math.random() * 3}s`,
          }}
        >
          <svg width="16" height="16" viewBox="0 0 16 16">
            <path d="M8 0 L9.5 6.5 L16 8 L9.5 9.5 L8 16 L6.5 9.5 L0 8 L6.5 6.5 Z" fill="white" opacity="0.6" />
          </svg>
        </div>
      ))}

      {/* Clouds - varied sizes and positions */}
      <div className="cloud cloud-1" style={{ transform: 'scale(1.2)' }}>
        <svg width="180" height="70" viewBox="0 0 180 70">
          <ellipse cx="60" cy="45" rx="55" ry="24" fill="white" opacity="0.95" />
          <ellipse cx="95" cy="35" rx="45" ry="28" fill="white" opacity="0.97" />
          <ellipse cx="130" cy="45" rx="40" ry="22" fill="white" opacity="0.93" />
          <ellipse cx="80" cy="28" rx="30" ry="20" fill="white" />
          <ellipse cx="110" cy="25" rx="25" ry="18" fill="white" opacity="0.96" />
        </svg>
      </div>

      <div className="cloud cloud-2" style={{ transform: 'scale(0.9)' }}>
        <svg width="150" height="60" viewBox="0 0 150 60">
          <ellipse cx="50" cy="38" rx="45" ry="20" fill="white" opacity="0.9" />
          <ellipse cx="80" cy="28" rx="40" ry="24" fill="white" opacity="0.95" />
          <ellipse cx="110" cy="38" rx="35" ry="18" fill="white" opacity="0.88" />
          <ellipse cx="75" cy="22" rx="25" ry="16" fill="white" />
        </svg>
      </div>

      <div className="cloud cloud-3" style={{ transform: 'scale(0.7)' }}>
        <svg width="140" height="55" viewBox="0 0 140 55">
          <ellipse cx="45" cy="35" rx="40" ry="18" fill="white" opacity="0.85" />
          <ellipse cx="75" cy="28" rx="35" ry="22" fill="white" opacity="0.9" />
          <ellipse cx="100" cy="35" rx="30" ry="16" fill="white" opacity="0.85" />
          <ellipse cx="70" cy="20" rx="22" ry="14" fill="white" />
        </svg>
      </div>

      <div className="cloud cloud-4" style={{ transform: 'scale(1.0)' }}>
        <svg width="160" height="65" viewBox="0 0 160 65">
          <ellipse cx="55" cy="42" rx="48" ry="22" fill="white" opacity="0.92" />
          <ellipse cx="90" cy="32" rx="42" ry="26" fill="white" opacity="0.96" />
          <ellipse cx="120" cy="42" rx="36" ry="20" fill="white" opacity="0.9" />
          <ellipse cx="85" cy="24" rx="28" ry="18" fill="white" />
        </svg>
      </div>

      <div className="cloud cloud-5" style={{ transform: 'scale(0.6)' }}>
        <svg width="120" height="50" viewBox="0 0 120 50">
          <ellipse cx="40" cy="32" rx="35" ry="16" fill="white" opacity="0.8" />
          <ellipse cx="65" cy="25" rx="30" ry="20" fill="white" opacity="0.85" />
          <ellipse cx="85" cy="32" rx="28" ry="14" fill="white" opacity="0.8" />
        </svg>
      </div>

      {/* Extra small clouds for depth */}
      <div className="cloud" style={{ top: '35%', animation: 'cloudDrift 70s linear infinite', animationDelay: '-30s', transform: 'scale(0.4)', opacity: 0.5 }}>
        <svg width="100" height="40" viewBox="0 0 100 40">
          <ellipse cx="30" cy="25" rx="28" ry="14" fill="white" />
          <ellipse cx="55" cy="20" rx="22" ry="16" fill="white" />
          <ellipse cx="72" cy="25" rx="20" ry="12" fill="white" />
        </svg>
      </div>

      {/* Hot Air Balloons */}
      <div className="balloon balloon-1">
        <svg width="44" height="66" viewBox="0 0 44 66">
          <ellipse cx="22" cy="22" rx="18" ry="22" fill="#E8695A" />
          <path d="M6 22 C6 22 12 28, 22 28 C32 28, 38 22, 38 22" fill="#C94E3F" opacity="0.3" />
          <ellipse cx="22" cy="10" rx="12" ry="8" fill="#F4C542" opacity="0.35" />
          <path d="M12 38 L16 54 L28 54 L32 38" fill="#D4553A" opacity="0.5" />
          <rect x="15" y="52" width="14" height="10" rx="3" fill="#8B5E3C" />
          <line x1="16" y1="54" x2="12" y2="40" stroke="#8B5E3C" strokeWidth="1" />
          <line x1="28" y1="54" x2="32" y2="40" stroke="#8B5E3C" strokeWidth="1" />
        </svg>
      </div>

      <div className="balloon balloon-2">
        <svg width="44" height="66" viewBox="0 0 44 66">
          <ellipse cx="22" cy="22" rx="18" ry="22" fill="#5BBFB5" />
          <path d="M6 22 C6 22 12 28, 22 28 C32 28, 38 22, 38 22" fill="#419E94" opacity="0.3" />
          <ellipse cx="22" cy="10" rx="12" ry="8" fill="white" opacity="0.2" />
          <path d="M12 38 L16 54 L28 54 L32 38" fill="#419E94" opacity="0.5" />
          <rect x="15" y="52" width="14" height="10" rx="3" fill="#8B5E3C" />
          <line x1="16" y1="54" x2="12" y2="40" stroke="#8B5E3C" strokeWidth="1" />
          <line x1="28" y1="54" x2="32" y2="40" stroke="#8B5E3C" strokeWidth="1" />
        </svg>
      </div>

      <div className="balloon balloon-3">
        <svg width="44" height="66" viewBox="0 0 44 66">
          <ellipse cx="22" cy="22" rx="18" ry="22" fill="#F4C542" />
          <path d="M6 22 C6 22 12 28, 22 28 C32 28, 38 22, 38 22" fill="#D4A832" opacity="0.3" />
          <ellipse cx="22" cy="10" rx="12" ry="8" fill="white" opacity="0.2" />
          <path d="M12 38 L16 54 L28 54 L32 38" fill="#D4A832" opacity="0.5" />
          <rect x="15" y="52" width="14" height="10" rx="3" fill="#8B5E3C" />
          <line x1="16" y1="54" x2="12" y2="40" stroke="#8B5E3C" strokeWidth="1" />
          <line x1="28" y1="54" x2="32" y2="40" stroke="#8B5E3C" strokeWidth="1" />
        </svg>
      </div>

      {/* Extra small balloon far away */}
      <div className="balloon" style={{
        position: 'absolute', left: '5%', top: '28%',
        animation: 'balloonFloat 10s ease-in-out infinite',
        animationDelay: '-7s',
        transform: 'scale(0.35)',
        opacity: 0.5,
      }}>
        <svg width="44" height="66" viewBox="0 0 44 66">
          <ellipse cx="22" cy="22" rx="18" ry="22" fill="#B088D4" />
          <path d="M12 38 L16 54 L28 54 L32 38" fill="#8E6AB5" opacity="0.5" />
          <rect x="15" y="52" width="14" height="10" rx="3" fill="#8B5E3C" />
        </svg>
      </div>

      {/* Flying birds (V-shaped) */}
      <div className="bird bird-1">
        <svg width="24" height="10" viewBox="0 0 24 10">
          <path d="M0 8 Q6 0, 12 5 Q18 0, 24 8" stroke="#8B6E52" strokeWidth="1.5" fill="none" strokeLinecap="round" />
        </svg>
      </div>
      <div className="bird bird-2">
        <svg width="18" height="8" viewBox="0 0 18 8">
          <path d="M0 6 Q4.5 0, 9 4 Q13.5 0, 18 6" stroke="#8B6E52" strokeWidth="1.2" fill="none" strokeLinecap="round" />
        </svg>
      </div>
      <div className="bird bird-3">
        <svg width="20" height="9" viewBox="0 0 20 9">
          <path d="M0 7 Q5 0, 10 4.5 Q15 0, 20 7" stroke="#8B6E52" strokeWidth="1.3" fill="none" strokeLinecap="round" />
        </svg>
      </div>

      {/* Floating particles / dust motes */}
      {Array.from({ length: 8 }).map((_, i) => (
        <div
          key={`particle-${i}`}
          className="float-particle"
          style={{
            left: `${10 + Math.random() * 80}%`,
            top: `${40 + Math.random() * 40}%`,
            animationDelay: `${Math.random() * 6}s`,
            animationDuration: `${4 + Math.random() * 4}s`,
            width: `${3 + Math.random() * 4}px`,
            height: `${3 + Math.random() * 4}px`,
            background: ['#E8695A', '#5BBFB5', '#F4C542', '#B088D4'][Math.floor(Math.random() * 4)],
          }}
        />
      ))}

      {/* Landscape silhouettes — enhanced with more detail */}
      <div className="landscape">
        <svg width="100%" height="100%" viewBox="0 0 1440 300" preserveAspectRatio="none">
          {/* Far distant mountains */}
          <path d="M0 260 Q80 180, 160 220 Q240 150, 360 200 Q430 130, 520 190 Q600 110, 700 180 Q780 130, 860 190 Q940 100, 1040 175 Q1120 130, 1200 195 Q1280 150, 1360 200 Q1400 180, 1440 210 L1440 300 L0 300 Z"
            fill="#C4956A" opacity="0.3" />

          {/* Mesa formations */}
          <path d="M80 280 L110 200 L170 200 L200 280 Z" fill="#B8845A" opacity="0.3" />
          <path d="M320 280 L345 225 L390 225 L415 280 Z" fill="#B8845A" opacity="0.22" />
          <path d="M780 280 L815 188 L905 188 L940 280 Z" fill="#B8845A" opacity="0.25" />
          <path d="M1150 280 L1175 215 L1240 215 L1265 280 Z" fill="#B8845A" opacity="0.28" />

          {/* Small houses / buildings silhouette (western town vibe) */}
          <rect x="50" y="255" width="22" height="25" rx="2" fill="#9B7650" opacity="0.2" />
          <polygon points="50,255 61,242 72,255" fill="#9B7650" opacity="0.2" />
          <rect x="80" y="260" width="18" height="20" rx="2" fill="#9B7650" opacity="0.18" />

          {/* Small building on the right */}
          <rect x="1320" y="260" width="20" height="22" rx="2" fill="#9B7650" opacity="0.18" />
          <polygon points="1320,260 1330,248 1340,260" fill="#9B7650" opacity="0.18" />

          {/* Cacti */}
          <g opacity="0.22">
            <rect x="348" y="248" width="5" height="32" rx="2" fill="#7D6040" />
            <rect x="341" y="256" width="5" height="14" rx="2" fill="#7D6040" transform="rotate(-20 343 256)" />
            <rect x="355" y="252" width="5" height="16" rx="2" fill="#7D6040" transform="rotate(15 357 252)" />
          </g>

          <g opacity="0.2">
            <rect x="1090" y="252" width="4" height="28" rx="2" fill="#7D6040" />
            <rect x="1085" y="258" width="4" height="12" rx="2" fill="#7D6040" transform="rotate(-25 1087 258)" />
            <rect x="1096" y="256" width="4" height="14" rx="2" fill="#7D6040" transform="rotate(18 1098 256)" />
          </g>

          <g opacity="0.18">
            <rect x="620" y="256" width="4" height="24" rx="2" fill="#7D6040" />
            <rect x="626" y="260" width="4" height="10" rx="2" fill="#7D6040" transform="rotate(20 628 260)" />
          </g>

          {/* Tumbleweeds */}
          <circle cx="500" cy="275" r="6" fill="none" stroke="#9B7650" strokeWidth="1" opacity="0.15" />
          <circle cx="1000" cy="278" r="5" fill="none" stroke="#9B7650" strokeWidth="1" opacity="0.12" />

          {/* Ground texture line */}
          <path d="M0 278 Q50 275, 100 278 Q200 282, 300 278 Q400 274, 500 278 Q600 282, 700 278 Q800 274, 900 278 Q1000 282, 1100 278 Q1200 274, 1300 278 Q1400 282, 1440 278"
            stroke="#B8845A" strokeWidth="1" fill="none" opacity="0.15" />
        </svg>
      </div>

      {/* Sun/glow in top-right area */}
      <div className="sun-glow" />
    </div>
  );
});

Background.displayName = 'Background';
export default Background;
