import { useId } from 'react';
import {
  AbsoluteFill,
  Audio,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { evolvePath } from '@remotion/paths';
import { Rect, Circle, Polygon } from '@remotion/shapes';
import ProfesorFunkoVector from '../components/ProfesorFunkoVector';

const MONO_FONT = '"JetBrains Mono", ui-monospace, SFMono-Regular, monospace';

function getPresetFamily(preset = '') {
  if (['auth-tokens', 'relational-grid', 'erp-modules'].includes(preset)) return 'ring';
  if (['oop-layers', 'component-tree', 'dom-cascade', 'mvc-enterprise', 'desktop-mvc', 'document-store', 'container-stack'].includes(preset)) {
    return 'layers';
  }
  if (['frame-timeline', 'event-loop', 'spatial-motion'].includes(preset)) return 'timeline';
  return 'bus';
}

export default function TechExplainerComposition({ item, words = [] }) {
  const uid = useId().replace(/:/g, '');
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const timeSec = frame / Math.max(fps, 1);

  const accent = item?.accentColor || '#38BDF8';
  const nodes = item?.diagramNodes || ['Entrada', 'Proceso', 'Salida'];
  const family = getPresetFamily(item?.diagramPreset);

  let activeWordIndex = -1;
  for (let i = words.length - 1; i >= 0; i -= 1) {
    if (timeSec >= words[i].start && timeSec <= words[i].end) {
      activeWordIndex = i;
      break;
    }
  }

  const isSpeaking = activeWordIndex !== -1;
  const mouthOpen = isSpeaking ? 0.35 + Math.abs(Math.sin(frame * 0.72)) * 0.55 : 0.04;
  const blink = frame % 110 >= 106;
  const breathing = Math.sin(frame * 0.08) * 0.45;

  const progressRatio = frame / Math.max(durationInFrames, 1);
  const activePhase = progressRatio < 0.36 ? 0 : progressRatio < 0.7 ? 1 : 2;
  const phaseTitles = ['PARA QUÉ SIRVE', 'CUÁNDO USARLO', 'EN PROYECTOS DE BYRON'];
  const phaseBodies = [
    item?.whatItIsFor || '',
    item?.whenToUse || '',
    item?.whatIKnow?.[0] || '',
  ];

  const introPop = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });
  const pathProgress = interpolate(frame, [8, Math.max(24, durationInFrames * 0.35)], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const circuitPath =
    family === 'timeline'
      ? 'M 140 138 Q 310 42 465 110 T 790 85'
      : family === 'layers'
        ? 'M 140 155 L 330 155 L 330 98 L 590 98 L 590 42 L 790 42'
        : 'M 140 120 L 340 120 L 390 75 L 590 75 L 640 120 L 820 120';

  const evolved = evolvePath(pathProgress, circuitPath);

  const captionStart = Math.max(0, (activeWordIndex === -1 ? 0 : activeWordIndex) - 3);
  const visibleWords = words.slice(captionStart, captionStart + 7);

  const coordinatesByFamily = {
    ring: [
      { x: 40, y: 88 },
      { x: 345, y: 24 },
      { x: 645, y: 88 },
    ],
    layers: [
      { x: 25, y: 122 },
      { x: 335, y: 74 },
      { x: 645, y: 24 },
    ],
    timeline: [
      { x: 35, y: 98 },
      { x: 340, y: 66 },
      { x: 645, y: 36 },
    ],
    bus: [
      { x: 30, y: 82 },
      { x: 340, y: 36 },
      { x: 645, y: 82 },
    ],
  }[family];

  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#0B0E14',
        backgroundImage: `radial-gradient(circle at 75% 22%, ${accent}22 0%, transparent 52%)`,
        color: '#F1F5F9',
        fontFamily: 'Archivo, system-ui, sans-serif',
        overflow: 'hidden',
      }}
    >
      {item?.audioSrc && <Audio src={item.audioSrc} />}

      {/* Blueprint architectural grid */}
      <svg width="1280" height="720" style={{ position: 'absolute', inset: 0 }}>
        <defs>
          <pattern id={`techGrid-${uid}`} width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#1E293B" strokeWidth="1" opacity="0.6" />
          </pattern>
        </defs>
        <rect width="1280" height="720" fill={`url(#techGrid-${uid})`} />
        <line x1="0" y1="112" x2="1280" y2="112" stroke="#1E293B" strokeWidth="1.5" />
      </svg>

      {/* Top header inside composition */}
      <div
        style={{
          position: 'absolute',
          top: 30,
          left: 52,
          right: 52,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          transform: `translateY(${(1 - introPop) * 14}px)`,
        }}
      >
        <div>
          <div style={{ fontFamily: MONO_FONT, fontSize: 15, letterSpacing: 2.5, color: accent, fontWeight: 700 }}>
            TECH LAB · CÓDIGO + VOZ
          </div>
          <div style={{ fontSize: 46, fontWeight: 900, letterSpacing: -0.5, color: '#FFFFFF', lineHeight: 1.05 }}>
            {item?.name}
          </div>
        </div>
        <div
          style={{
            padding: '10px 18px',
            border: `1px solid ${accent}88`,
            backgroundColor: '#121722',
            fontFamily: MONO_FONT,
            fontSize: 15,
            color: '#E2E8F0',
          }}
        >
          {item?.tagline}
        </div>
      </div>

      {/* Category-preset animated @remotion/shapes + @remotion/paths flow */}
      <div style={{ position: 'absolute', top: 142, left: 48, width: 910, height: 222 }}>
        <svg width="910" height="222" viewBox="0 0 910 222">
          {family === 'ring' && (
            <g transform="translate(465, 118)" opacity={0.32}>
              <Circle radius={88} fill="none" stroke={accent} strokeWidth={2} strokeDasharray="8 6" />
            </g>
          )}
          {family === 'timeline' && (
            <g transform="translate(835, 148)" opacity={0.5}>
              <Polygon points={6} radius={16} fill="none" stroke={accent} strokeWidth={2} />
            </g>
          )}
          <path
            d={circuitPath}
            fill="none"
            stroke={accent}
            strokeWidth="3.5"
            strokeDasharray={evolved.strokeDasharray}
            strokeDashoffset={evolved.strokeDashoffset}
          />
          {nodes.slice(0, 3).map((label, idx) => {
            const { x: nodeX, y: nodeY } = coordinatesByFamily[idx];
            const isHighlighted = idx === activePhase;
            const nodeFontSize = label.length > 14 ? 16 : 19;
            return (
              <g key={label} transform={`translate(${nodeX}, ${nodeY})`}>
                <Rect
                  width={244}
                  height={86}
                  cornerRadius={8}
                  fill={isHighlighted ? '#162235' : '#121722'}
                  stroke={isHighlighted ? accent : '#334155'}
                  strokeWidth={isHighlighted ? 3 : 1.5}
                />
                <g transform="translate(18, 22)">
                  <Circle radius={6} fill={isHighlighted ? accent : '#64748B'} />
                </g>
                <text
                  x="38"
                  y="34"
                  fill={isHighlighted ? accent : '#94A3B8'}
                  fontSize="13"
                  fontFamily={MONO_FONT}
                  fontWeight="700"
                >
                  {`PASO 0${idx + 1}`}
                </text>
                <text x="18" y="64" fill="#FFFFFF" fontSize={nodeFontSize} fontWeight="800">
                  {label}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      {/* Synchronized phase explanation callout */}
      <div
        style={{
          position: 'absolute',
          top: 376,
          left: 52,
          width: 825,
          padding: '22px 26px',
          backgroundColor: 'rgba(18, 23, 34, 0.92)',
          borderLeft: `4px solid ${accent}`,
          borderTop: '1px solid #1E293B',
          borderRight: '1px solid #1E293B',
          borderBottom: '1px solid #1E293B',
        }}
      >
        <div style={{ fontFamily: MONO_FONT, fontSize: 15, color: accent, fontWeight: 700, letterSpacing: 2 }}>
          {`0${activePhase + 1} / ${phaseTitles[activePhase]}`}
        </div>
        <div style={{ fontSize: 24, lineHeight: 1.4, color: '#F1F5F9', marginTop: 8, fontWeight: 500 }}>
          {phaseBodies[activePhase]}
        </div>
      </div>

      {/* Profesor Funko Pop animated presenter */}
      <div style={{ position: 'absolute', right: 32, bottom: 88, width: 255, height: 385 }}>
        <ProfesorFunkoVector
          pose={activePhase === 0 ? 'idea' : activePhase === 1 ? 'pointer' : 'gesture'}
          mouthOpen={mouthOpen}
          blink={blink}
          breathing={breathing}
        />
      </div>

      {/* Word-synced karaoke subtitles */}
      <div
        style={{
          position: 'absolute',
          bottom: 24,
          left: 52,
          right: 52,
          minHeight: 54,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 10,
          flexWrap: 'wrap',
          backgroundColor: 'rgba(11, 14, 20, 0.88)',
          border: '1px solid #1E293B',
          padding: '10px 20px',
        }}
      >
        {visibleWords.length > 0 ? (
          visibleWords.map((w, idx) => {
            const globalIdx = captionStart + idx;
            const current = globalIdx === activeWordIndex;
            return (
              <span
                key={`${w.word}-${globalIdx}`}
                style={{
                  fontSize: 24,
                  fontWeight: current ? 900 : 700,
                  color: current ? '#FACC15' : '#E2E8F0',
                  transform: current ? 'scale(1.06)' : 'scale(1)',
                }}
              >
                {w.word}
              </span>
            );
          })
        ) : (
          <span style={{ fontSize: 20, color: '#94A3B8', fontFamily: MONO_FONT }}>
            {item?.tagline}
          </span>
        )}
      </div>
    </AbsoluteFill>
  );
}
