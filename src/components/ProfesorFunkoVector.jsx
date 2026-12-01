import React, { useId } from 'react';

export default function ProfesorFunkoVector({
  pose = 'clasped',
  mouthOpen = 0,
  blink = false,
  headTilt = 0,
  breathing = 0,
  waveAngle = 0,
  showStand = true,
  className = '',
  style = {},
}) {
  const uid = useId().replace(/:/g, '');
  const bobY = breathing * 6;
  const normalizedPose = pose === 'idle' ? 'clasped' : pose === 'welcome' ? 'waving' : pose;

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="75 140 375 570"
      className={className}
      style={{ width: '100%', height: '100%', ...style }}
      aria-hidden="true"
    >
      <defs>
        <radialGradient id={`funkoAcrylic-${uid}`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#EBF2FA" stopOpacity="0.6" />
          <stop offset="85%" stopColor="#D2E1F5" stopOpacity="0.4" />
          <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.8" />
        </radialGradient>
        <linearGradient id={`funkoTie-${uid}`} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#1D4ED8" />
          <stop offset="50%" stopColor="#1D4ED8" />
          <stop offset="51%" stopColor="#1438A0" />
          <stop offset="100%" stopColor="#1438A0" />
        </linearGradient>
        <filter id={`glowBulb-${uid}`} x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="6" result="blur" />
          <feComposite in="SourceGraphic" in2="blur" operator="over" />
        </filter>
      </defs>

      {showStand && (
        <g>
          <ellipse cx="250" cy="692" rx="145" ry="18" fill="rgba(0,0,0,0.14)" />
          <ellipse
            cx="250"
            cy="692"
            rx="135"
            ry="22"
            fill={`url(#funkoAcrylic-${uid})`}
            stroke="#FFFFFF"
            strokeWidth="2.5"
            opacity="0.85"
          />
          <path
            d="M 125 692 A 125 20 0 0 0 375 692"
            fill="none"
            stroke="#D2E1F5"
            strokeWidth="2.5"
            opacity="0.6"
          />
        </g>
      )}

      <g transform={`translate(0, ${bobY})`}>
        <polygon points="196,535 224,535 224,656 200,656" fill="#162238" />
        <line x1="212" y1="542" x2="212" y2="652" stroke="#0F172A" strokeWidth="2" />
        <polygon points="274,535 304,535 300,656 276,656" fill="#162238" />
        <line x1="288" y1="542" x2="288" y2="652" stroke="#0F172A" strokeWidth="2" />
        <path d="M 187 680 C 187 656, 233 656, 233 680 Z" fill="#111111" />
        <path d="M 193 670 C 195 660, 215 660, 217 670" fill="none" stroke="#2D2D34" strokeWidth="2" />
        <path d="M 267 680 C 267 656, 313 656, 313 680 Z" fill="#111111" />
        <path d="M 273 670 C 275 660, 295 660, 297 670" fill="none" stroke="#2D2D34" strokeWidth="2" />
      </g>

      <g transform={`translate(0, ${bobY})`}>
        <polygon points="184,382 316,382 320,535 180,535" fill="#162238" />
        <line x1="184" y1="382" x2="180" y2="535" stroke="#0F172A" strokeWidth="2" />
        <line x1="316" y1="382" x2="320" y2="535" stroke="#0F172A" strokeWidth="2" />
        <polygon points="228,382 272,382 250,454" fill="#FFFFFF" />
        <polygon points="242,386 258,386 255.5,398 244.5,398" fill="#1D4ED8" />
        <polygon points="243,396 257,396 259.5,440 250,450 240.5,440" fill={`url(#funkoTie-${uid})`} />
        <polygon points="226,382 235,382 247,454 232,420" fill="#0F172A" />
        <polygon points="274,382 265,382 253,454 268,420" fill="#0F172A" />
        <line x1="250" y1="454" x2="250" y2="535" stroke="#0F172A" strokeWidth="2.5" />
        <rect x="226" y="368" width="48" height="28" rx="6" fill="#C88A5E" />
      </g>

      <g transform={`translate(0, ${bobY})`}>
        {normalizedPose === 'clasped' && (
          <g>
            <path d="M 192 400 C 168 430, 168 450, 226 477" fill="none" stroke="#0F172A" strokeWidth="29" strokeLinecap="round" />
            <path d="M 192 400 C 168 430, 168 450, 226 477" fill="none" stroke="#162238" strokeWidth="26" strokeLinecap="round" />
            <path d="M 308 400 C 332 430, 332 450, 274 477" fill="none" stroke="#0F172A" strokeWidth="29" strokeLinecap="round" />
            <path d="M 308 400 C 332 430, 332 450, 274 477" fill="none" stroke="#162238" strokeWidth="26" strokeLinecap="round" />
            <rect x="218" y="468" width="14" height="17" rx="3" fill="#FFFFFF" />
            <rect x="266" y="468" width="14" height="17" rx="3" fill="#FFFFFF" />
            <ellipse cx="240" cy="477" rx="17" ry="11" fill="#E2A97E" />
            <ellipse cx="248" cy="477" rx="8" ry="9" fill="#C88A5E" />
            <ellipse cx="257" cy="475" rx="17" ry="11" fill="#E2A97E" />
          </g>
        )}

        {normalizedPose === 'pointer' && (
          <g>
            <path d="M 192 400 C 170 425, 172 450, 185 478" fill="none" stroke="#162238" strokeWidth="26" strokeLinecap="round" />
            <rect x="178" y="468" width="14" height="16" rx="3" fill="#FFFFFF" />
            <ellipse cx="185" cy="478" rx="12" ry="10" fill="#E2A97E" />
            <path d="M 308 400 C 345 405, 370 380, 395 345" fill="none" stroke="#162238" strokeWidth="26" strokeLinecap="round" />
            <rect x="385" y="335" width="16" height="18" rx="3" fill="#FFFFFF" transform="rotate(-35 393 344)" />
            <ellipse cx="400" cy="340" rx="14" ry="12" fill="#E2A97E" />
            <line x1="400" y1="340" x2="455" y2="280" stroke="#C28A52" strokeWidth="7" strokeLinecap="round" />
            <circle cx="455" cy="280" r="8.5" fill="#FACC15" />
          </g>
        )}

        {normalizedPose === 'thinking' && (
          <g>
            <path d="M 192 400 C 170 435, 205 460, 245 460" fill="none" stroke="#162238" strokeWidth="26" strokeLinecap="round" />
            <ellipse cx="245" cy="460" rx="13" ry="11" fill="#E2A97E" />
            <path d="M 308 400 C 345 425, 335 370, 305 330" fill="none" stroke="#162238" strokeWidth="26" strokeLinecap="round" />
            <rect x="296" y="325" width="15" height="16" rx="3" fill="#FFFFFF" />
            <ellipse cx="295" cy="325" rx="15" ry="13" fill="#E2A97E" />
            <ellipse cx="288" cy="315" rx="7" ry="8" fill="#C88A5E" />
          </g>
        )}

        {normalizedPose === 'idea' && (
          <g>
            <path d="M 192 400 C 170 425, 172 450, 185 478" fill="none" stroke="#162238" strokeWidth="26" strokeLinecap="round" />
            <rect x="178" y="468" width="14" height="16" rx="3" fill="#FFFFFF" />
            <ellipse cx="185" cy="478" rx="12" ry="10" fill="#E2A97E" />
            <path d="M 308 400 C 345 410, 365 350, 365 290" fill="none" stroke="#162238" strokeWidth="26" strokeLinecap="round" />
            <rect x="355" y="282" width="18" height="16" rx="3" fill="#FFFFFF" />
            <ellipse cx="365" cy="285" rx="14" ry="12" fill="#E2A97E" />
            <rect x="361" y="250" width="9" height="30" rx="4.5" fill="#E2A97E" />
            <g transform="translate(365, 215)" filter={`url(#glowBulb-${uid})`}>
              <circle cx="0" cy="0" r="16" fill="#FACC15" />
              <polygon points="-6,14 6,14 4,22 -4,22" fill="#D97706" />
              <line x1="0" y1="-22" x2="0" y2="-32" stroke="#FDE047" strokeWidth="4" strokeLinecap="round" />
              <line x1="-18" y1="-14" x2="-26" y2="-22" stroke="#FDE047" strokeWidth="4" strokeLinecap="round" />
              <line x1="18" y1="-14" x2="26" y2="-22" stroke="#FDE047" strokeWidth="4" strokeLinecap="round" />
            </g>
          </g>
        )}

        {normalizedPose === 'gesture' && (
          <g>
            <path d="M 192 400 C 145 415, 120 430, 105 455" fill="none" stroke="#162238" strokeWidth="26" strokeLinecap="round" />
            <rect x="100" y="445" width="16" height="16" rx="3" fill="#FFFFFF" />
            <ellipse cx="102" cy="458" rx="16" ry="14" fill="#E2A97E" />
            <path d="M 308 400 C 355 415, 380 430, 395 455" fill="none" stroke="#162238" strokeWidth="26" strokeLinecap="round" />
            <rect x="384" y="445" width="16" height="16" rx="3" fill="#FFFFFF" />
            <ellipse cx="398" cy="458" rx="16" ry="14" fill="#E2A97E" />
          </g>
        )}

        {normalizedPose === 'warning' && (
          <g>
            <path d="M 192 400 C 170 425, 172 450, 185 478" fill="none" stroke="#162238" strokeWidth="26" strokeLinecap="round" />
            <rect x="178" y="468" width="14" height="16" rx="3" fill="#FFFFFF" />
            <ellipse cx="185" cy="478" rx="12" ry="10" fill="#E2A97E" />
            <path d="M 308 400 C 345 410, 360 375, 365 335" fill="none" stroke="#162238" strokeWidth="26" strokeLinecap="round" />
            <rect x="355" y="325" width="18" height="16" rx="3" fill="#FFFFFF" />
            <ellipse cx="365" cy="328" rx="18" ry="16" fill="#E2A97E" />
            <rect x="354" y="295" width="7" height="24" rx="3.5" fill="#E2A97E" />
            <rect x="363" y="292" width="7" height="26" rx="3.5" fill="#E2A97E" />
            <rect x="372" y="296" width="7" height="22" rx="3.5" fill="#E2A97E" />
          </g>
        )}

        {normalizedPose === 'waving' && (
          <g>
            <path d="M 192 400 C 170 425, 172 450, 185 478" fill="none" stroke="#162238" strokeWidth="26" strokeLinecap="round" />
            <rect x="178" y="468" width="14" height="16" rx="3" fill="#FFFFFF" />
            <ellipse cx="185" cy="478" rx="12" ry="10" fill="#E2A97E" />
            <path d="M 308 400 C 365 410, 395 340, 395 275" fill="none" stroke="#162238" strokeWidth="26" strokeLinecap="round" />
            <rect x="384" y="268" width="22" height="15" rx="3" fill="#FFFFFF" transform="rotate(-10 395 275)" />
            <g transform={`rotate(${waveAngle}, 395, 275)`}>
              <ellipse cx="398" cy="242" rx="20" ry="22" fill="#E2A97E" />
              <rect x="388" y="210" width="22" height="26" rx="9" fill="#E2A97E" />
              <path d="M 388 245 C 375 240, 375 228, 382 224 C 388 222, 392 232, 392 240 Z" fill="#E2A97E" />
            </g>
          </g>
        )}
      </g>

      <g transform={`translate(0, ${bobY * 0.4}) rotate(${headTilt}, 250, 278)`}>
        <path d="M 126 270 C 114 270, 114 296, 126 296 Z" fill="#E2A97E" />
        <path d="M 122 276 C 118 280, 118 288, 122 290" fill="none" stroke="#C88A5E" strokeWidth="2.5" />
        <path d="M 374 270 C 386 270, 386 296, 374 296 Z" fill="#E2A97E" />
        <path d="M 378 276 C 382 280, 382 288, 378 290" fill="none" stroke="#C88A5E" strokeWidth="2.5" />
        <rect x="126" y="174" width="248" height="208" rx="45" fill="#E2A97E" />
        <path
          d="M 126 276 C 128 252, 142 226, 164 226 C 194 226, 210 212, 230 222 C 246 230, 246 252, 260 250 C 256 232, 266 230, 276 230 C 308 230, 338 214, 338 226 C 358 226, 372 252, 374 276 C 376 228, 375 200, 374 195 C 374 168, 340 162, 250 160 C 160 162, 126 168, 126 195 C 125 200, 124 228, 126 276 Z"
          fill="#18181B"
        />
        <path d="M 178 190 C 220 180, 275 184, 320 194" fill="none" stroke="#2C2C32" strokeWidth="4.5" strokeLinecap="round" />
        <path d="M 174 206 C 215 196, 260 200, 318 208" fill="none" stroke="#2C2C32" strokeWidth="4.5" strokeLinecap="round" />
        <path d="M 202 218 C 240 210, 285 216, 322 222" fill="none" stroke="#2C2C32" strokeWidth="4.5" strokeLinecap="round" />
        <path d="M 236 232 C 247 248, 258 250, 258 248" fill="none" stroke="#2C2C32" strokeWidth="3.5" strokeLinecap="round" />
        <path d="M 164 282 C 184 270, 206 276, 206 276" fill="none" stroke="#1A1A1A" strokeWidth="8.5" strokeLinecap="round" />
        <path d="M 294 276 C 294 276, 316 270, 336 282" fill="none" stroke="#1A1A1A" strokeWidth="8.5" strokeLinecap="round" />
        {blink ? (
          <>
            <path d="M 166 300 C 176 312, 200 312, 210 300" fill="none" stroke="#111111" strokeWidth="5" strokeLinecap="round" />
            <path d="M 290 300 C 300 312, 324 312, 334 300" fill="none" stroke="#111111" strokeWidth="5" strokeLinecap="round" />
          </>
        ) : (
          <>
            <circle cx="188" cy="300" r="22" fill="#111111" />
            <circle cx="178" cy="290" r="5.5" fill="#FFFFFF" />
            <circle cx="312" cy="300" r="22" fill="#111111" />
            <circle cx="302" cy="290" r="5.5" fill="#FFFFFF" />
          </>
        )}
        <polygon points="250,296 258.5,320 250,318" fill="#C88A5E" />
        <polygon points="250,296 241.5,320 250,318" fill="#F4C09C" />
        <circle cx="158" cy="324" r="4.5" fill="#3B2314" />
        <circle cx="288" cy="326" r="2.6" fill="#3B2314" />
        {mouthOpen > 0.05 ? (
          <g>
            <ellipse cx="250" cy="346" rx={14 * mouthOpen} ry={10 * mouthOpen} fill="#881824" stroke="#18181B" strokeWidth="1.5" />
            <path d={`M ${250 - 10 * mouthOpen} 343 Q 250 345 ${250 + 10 * mouthOpen} 343`} stroke="#FFFFFF" strokeWidth={2 * mouthOpen} fill="none" />
          </g>
        ) : (
          <path d="M 242 344 C 246 348, 254 348, 258 344" fill="none" stroke="#C88A5E" strokeWidth="2.5" strokeLinecap="round" opacity="0.6" />
        )}
      </g>
    </svg>
  );
}
