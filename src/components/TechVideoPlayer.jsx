import { Component, Suspense, lazy } from 'react';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

const LazyRemotionStage = lazy(() => import('./RemotionTechStage'));

class PlayerErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, slug: props.slug };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  static getDerivedStateFromProps(props, state) {
    if (props.slug !== state.slug) {
      return { hasError: false, slug: props.slug };
    }
    return null;
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

export default function TechVideoPlayer({ item, timestampEntry }) {
  const prefersReducedMotion = usePrefersReducedMotion();
  const durationInFrames = timestampEntry?.durationInFrames || 360;
  const words = timestampEntry?.words || [];
  const durationSec = timestampEntry?.duration || 12;

  const fallbackAudioView = (
    <div className="p-6 space-y-4">
      <p className="text-sm text-studio-text leading-relaxed">{item.spokenScript}</p>
      <audio controls src={item.audioSrc} className="w-full" />
    </div>
  );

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
        fallbackAudioView
      ) : (
        <PlayerErrorBoundary slug={item.slug} fallback={fallbackAudioView}>
          <div className="w-full aspect-video bg-studio-bg">
            <Suspense
              fallback={
                <div className="w-full h-full flex items-center justify-center font-mono text-xs text-studio-muted">
                  Cargando reproductor interactivo de {item.name}...
                </div>
              }
            >
              <LazyRemotionStage
                key={item.slug}
                item={item}
                words={words}
                durationInFrames={durationInFrames}
              />
            </Suspense>
          </div>
        </PlayerErrorBoundary>
      )}
    </div>
  );
}
