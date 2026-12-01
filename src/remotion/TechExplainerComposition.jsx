import React from 'react';
import {
  AbsoluteFill,
  Audio,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { evolvePath } from '@remotion/paths';
import { Rect, Circle } from '@remotion/shapes';
import ProfesorFunkoVector from '../components/ProfesorFunkoVector';

export default function TechExplainerComposition({ item, words = [] }) {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const timeSec = frame / Math.max(fps, 1);

  const accent = item?.accentColor || '#38BDF8';
  const nodes = item?.diagramNodes || ['Entrada', 'Proceso', 'Salida'];

  const activeWordIndex = words.findIndex(
    (w) => timeSec >= w.start && timeSec <= w.end + 0.08
  );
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
  const circuitPath = 'M 140 120 L 340 120 L 390 75 L 590 75 L 640 120 L 820 120';
  const evolved = evolvePath(pathProgress, circuitPath);

  const captionStart = Math.max(0, (activeWordIndex === -1 ? 0 : activeWordIndex) - 3);
  const visibleWords = words.slice(captionStart, captionStart + 7);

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
          <pattern id="techGrid" width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#1E293B" strokeWidth="1" opacity="0.6" />
          </pattern>
        </defs>
        <rect width="1280" height="720" fill="url(#techGrid)" />
        <line x1="0" y1="112" x2="1280" y2="112" stroke="#1E293B" strokeWidth="1.5" />
      </svg>

      {/* Top header inside composition */}
      <div
        style={{
          position: 'absolute',
          top: 32,
          left: 56,
          right: 56,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          transform: `translateY(${(1 - introPop) * 14}px)`,
        }}
      >
        <div>
          <div style={{ fontFamily: 'monospace', fontSize: 16, letterSpacing: 3, color: accent, fontWeight: 700 }}>
            TECH LAB · CÓDIGO + VOZ
          </div>
          <div style={{ fontSize: 48, fontWeight: 900, letterSpacing: -0.5, color: '#FFFFFF', lineHeight: 1.05 }}>
            {item?.name}
          </div>
        </div>
        <div
          style={{
            padding: '10px 18px',
            border: `1px solid ${accent}88`,
            backgroundColor: '#121722',
            fontFamily: 'monospace',
            fontSize: 16,
            color: '#E2E8F0',
          }}
        >
          {item?.tagline}
        </div>
      </div>

      {/* Center animated @remotion/shapes + @remotion/paths flow */}
      <div style={{ position: 'absolute', top: 145, left: 56, width: 880, height: 210 }}>
        <svg width="880" height="210" viewBox="0 0 880 210">
          <path
            d={circuitPath}
            fill="none"
            stroke={accent}
            strokeWidth="3.5"
            strokeDasharray={evolved.strokeDasharray}
            strokeDashoffset={evolved.strokeDashoffset}
          />
          {nodes.slice(0, 3).map((label, idx) => {
            const xPositions = [40, 355, 650];
            const yPositions = [78, 35, 78];
            const nodeX = xPositions[idx];
            const nodeY = yPositions[idx];
            const isHighlighted = idx === activePhase;
            return (
              <g key={label} transform={`translate(${nodeX}, ${nodeY})`}>
                <Rect
                  width={210}
                  height={82}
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
                  fontFamily="monospace"
                  fontWeight="700"
                >
                  {`PASO 0${idx + 1}`}
                </text>
                <text x="18" y="62" fill="#FFFFFF" fontSize="20" fontWeight="800">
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
          top: 375,
          left: 56,
          width: 820,
          padding: '22px 26px',
          backgroundColor: 'rgba(18, 23, 34, 0.92)',
          borderLeft: `4px solid ${accent}`,
          borderTop: '1px solid #1E293B',
          borderRight: '1px solid #1E293B',
          borderBottom: '1px solid #1E293B',
        }}
      >
        <div style={{ fontFamily: 'monospace', fontSize: 15, color: accent, fontWeight: 700, letterSpacing: 2 }}>
          {`0${activePhase + 1} / ${phaseTitles[activePhase]}`}
        </div>
        <div style={{ fontSize: 25, lineHeight: 1.4, color: '#F1F5F9', marginTop: 8, fontWeight: 500 }}>
          {phaseBodies[activePhase]}
        </div>
      </div>

      {/* Profesor Funko Pop animated presenter */}
      <div style={{ position: 'absolute', right: 34, bottom: 88, width: 255, height: 385 }}>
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
          left: 56,
          right: 56,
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
          <span style={{ fontSize: 20, color: '#94A3B8', fontFamily: 'monospace' }}>
            {item?.tagline}
          </span>
        )}
      </div>
    </AbsoluteFill>
  );
}
