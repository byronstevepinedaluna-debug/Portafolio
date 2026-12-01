import React, { Suspense, lazy } from 'react';
import TechExplainerComposition from '../remotion/TechExplainerComposition';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

const LazyRemotionPlayer = lazy(() =>
  import('@remotion/player').then((mod) => ({ default: mod.Player }))
);

export default function TechVideoPlayer({ item, timestampEntry }) {
  const prefersReducedMotion = usePrefersReducedMotion();
  const durationInFrames = timestampEntry?.durationInFrames || 360;
  const words = timestampEntry?.words || [];
  const durationSec = timestampEntry?.duration || 12;

  return (
    <div className="w-full border border-studio-border bg-studio-surface">
      <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-2.5 border-b border-studio-border bg-studio-bg/80 font-mono text-xs">
        <span className="text-telemetry font-semibold uppercase tracking-wider">
          REPRODUCTOR REMOTION EN VIVO · {item.name}
        </span>
        <span className="text-studio-muted">
          Voz neuronal ES-MX · {durationSec.toFixed(1)}s
        </span>
      </div>

      {prefersReducedMotion ? (
        <div className="p-6 space-y-4">
          <p className="text-sm text-studio-text leading-relaxed">{item.spokenScript}</p>
          <audio controls src={item.audioSrc} className="w-full" />
        </div>
      ) : (
        <div className="w-full aspect-video bg-studio-bg">
          <Suspense
            fallback={
              <div className="w-full h-full flex items-center justify-center font-mono text-xs text-studio-muted">
                Cargando reproductor interactivo de {item.name}...
              </div>
            }
          >
            <LazyRemotionPlayer
              component={TechExplainerComposition}
              inputProps={{ item, words }}
              durationInFrames={durationInFrames}
              compositionWidth={1280}
              compositionHeight={720}
              fps={30}
              controls
              showVolumeControls
              loop={false}
              acknowledgeRemotionLicense
              style={{ width: '100%', height: '100%' }}
            />
          </Suspense>
        </div>
      )}
    </div>
  );
}
