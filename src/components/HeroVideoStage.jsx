import React, { useRef, useState } from 'react';
import { FaPlay, FaPause, FaVolumeUp, FaVolumeMute } from 'react-icons/fa';

export default function HeroVideoStage() {
  const videoRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);

  const togglePlay = async () => {
    const video = videoRef.current;
    if (!video) return;

    if (video.paused) {
      try {
        await video.play();
        setIsPlaying(true);
      } catch {
        setIsPlaying(false);
      }
    } else {
      video.pause();
      setIsPlaying(false);
    }
  };

  const toggleMute = () => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = !video.muted;
    setIsMuted(video.muted);
  };

  return (
    <div className="relative w-full aspect-video bg-studio-surface border border-studio-border overflow-hidden group">
      {/* Blueprint corner reticle markers matching dealt-2 */}
      <span aria-hidden="true" className="pointer-events-none absolute top-0 left-0 w-3.5 h-3.5 border-t-2 border-l-2 border-crimson-bright z-20" />
      <span aria-hidden="true" className="pointer-events-none absolute top-0 right-0 w-3.5 h-3.5 border-t-2 border-r-2 border-crimson-bright z-20" />
      <span aria-hidden="true" className="pointer-events-none absolute bottom-0 left-0 w-3.5 h-3.5 border-b-2 border-l-2 border-crimson-bright z-20" />
      <span aria-hidden="true" className="pointer-events-none absolute bottom-0 right-0 w-3.5 h-3.5 border-b-2 border-r-2 border-crimson-bright z-20" />

      <video
        ref={videoRef}
        poster="/videos/presentacion-poster.png"
        preload="metadata"
        playsInline
        controls={isPlaying}
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
        onEnded={() => setIsPlaying(false)}
        aria-label="Video de presentación en código de Byron Pineda por El Profesor Funko Pop"
        className="w-full h-full object-cover"
      >
        <source src="/videos/presentacion-byron.mp4" type="video/mp4" />
        Tu navegador no soporta video HTML5.
      </video>

      {!isPlaying && (
        <div className="absolute inset-0 flex flex-col justify-between p-3 sm:p-4 bg-gradient-to-t from-studio-bg/75 via-transparent to-studio-bg/35 pointer-events-none">
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-2 px-2.5 py-1 bg-sky-950/90 border border-telemetry/60 font-mono text-[10px] sm:text-xs font-semibold tracking-wider text-sky-100 uppercase">
              <span className="w-1.5 h-1.5 rounded-full bg-telemetry animate-pulse" />
              PRESENTACIÓN · CÓDIGO + VOZ
            </span>
            <span className="font-mono text-[10px] sm:text-xs text-studio-muted bg-studio-bg/85 px-2 py-0.5 border border-studio-border">
              00:40 · ES-MX
            </span>
          </div>

          <div className="flex items-center justify-center pointer-events-auto">
            <button
              type="button"
              onClick={togglePlay}
              aria-label="Reproducir presentación en video"
              className="w-14 h-14 sm:w-16 sm:h-16 flex items-center justify-center bg-studio-bg/90 hover:bg-crimson-bright text-white border border-white/25 hover:border-crimson-bright transition-all duration-200 cursor-pointer shadow-2xl"
              style={{ clipPath: 'polygon(14% 0%, 100% 0%, 100% 86%, 86% 100%, 0% 100%, 0% 14%)' }}
            >
              <FaPlay className="w-5 h-5 ml-1" />
            </button>
          </div>

          <div className="flex items-center justify-between gap-3 pointer-events-auto">
            <button
              type="button"
              onClick={togglePlay}
              className="inline-flex items-center gap-2 font-mono text-xs text-studio-text hover:text-telemetry transition-colors cursor-pointer"
            >
              <FaPlay className="w-3 h-3 text-crimson-bright" />
              <span>Ver reel de Byron en Remotion</span>
            </button>

            <button
              type="button"
              onClick={toggleMute}
              aria-label={isMuted ? 'Activar audio' : 'Silenciar audio'}
              className="p-1.5 text-studio-muted hover:text-white transition-colors cursor-pointer"
            >
              {isMuted ? <FaVolumeMute className="w-3.5 h-3.5" /> : <FaVolumeUp className="w-3.5 h-3.5" />}
            </button>
          </div>
        </div>
      )}

      {isPlaying && (
        <button
          type="button"
          onClick={togglePlay}
          aria-label="Pausar presentación"
          className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:right-3 focus:z-30 px-3 py-1.5 bg-studio-bg text-white font-mono text-xs border border-studio-border"
        >
          <FaPause className="inline w-3 h-3 mr-1.5" /> Pausar
        </button>
      )}
    </div>
  );
}
