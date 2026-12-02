import { useEffect, useMemo, useState } from 'react';
import {
  FaCheck,
  FaCopy,
  FaEnvelope,
  FaGithub,
  FaLinkedin,
  FaBriefcase,
  FaPhoneAlt,
  FaWhatsapp,
  FaTerminal,
} from 'react-icons/fa';
import ChapterSection from '../components/ChapterSection';

const TOPICS = [
  {
    id: 'fullstack',
    label: 'Web Full Stack',
    subject: 'Consulta proyecto Web Full Stack',
    opener: 'Hola Byron, vi tu portafolio y me interesa conversar sobre una aplicación web Full Stack.',
  },
  {
    id: 'ai',
    label: 'IA Gemini & Automatización',
    subject: 'Consulta integración con Gemini IA',
    opener: 'Hola Byron, me interesa explorar una solución con IA Gemini y automatización conectada a API.',
  },
  {
    id: 'video',
    label: 'Videos en Código (Remotion)',
    subject: 'Consulta videos programáticos con Remotion',
    opener: 'Hola Byron, me llamó la atención cómo creas videos con código en Remotion, FFmpeg y Edge-TTS.',
  },
  {
    id: 'odoo',
    label: 'Odoo ERP / SQL',
    subject: 'Consulta sistema empresarial / bases de datos',
    opener: 'Hola Byron, quiero conversar sobre módulos ERP, inventario o arquitectura de base de datos SQL.',
  },
];

function getGuatemalaClock() {
  try {
    return new Intl.DateTimeFormat('es-GT', {
      timeZone: 'America/Guatemala',
      hour: '2-digit',
      minute: '2-digit',
    }).format(new Date());
  } catch {
    return 'UTC-6';
  }
}

export default function ContactSection() {
  const [selectedTopicId, setSelectedTopicId] = useState('fullstack');
  const [senderName, setSenderName] = useState('');
  const [senderOrg, setSenderOrg] = useState('');
  const [customNote, setCustomNote] = useState('');
  const [copiedField, setCopiedField] = useState('');
  const [gtClock, setGtClock] = useState(getGuatemalaClock);

  useEffect(() => {
    const timer = window.setInterval(() => setGtClock(getGuatemalaClock()), 30000);
    return () => window.clearInterval(timer);
  }, []);

  const activeTopic = useMemo(
    () => TOPICS.find((t) => t.id === selectedTopicId) || TOPICS[0],
    [selectedTopicId]
  );

  const composedMessage = useMemo(() => {
    const parts = [activeTopic.opener];
    const fromParts = [];
    if (senderName.trim()) fromParts.push(`Soy ${senderName.trim()}`);
    if (senderOrg.trim()) fromParts.push(`de ${senderOrg.trim()}`);
    if (fromParts.length > 0) parts.push(`${fromParts.join(' ')}.`);
    if (customNote.trim()) parts.push(`Detalles: ${customNote.trim()}`);
    return parts.join('\n');
  }, [activeTopic.opener, senderName, senderOrg, customNote]);

  const handleCopy = async (key, text) => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(text);
      }
      setCopiedField(key);
      window.setTimeout(() => {
        setCopiedField((cur) => (cur === key ? '' : cur));
      }, 2200);
    } catch {
      setCopiedField(key);
    }
  };

  const whatsappUrl = `https://wa.me/50236989854?text=${encodeURIComponent(composedMessage)}`;
  const mailtoUrl = `mailto:byronstevepinedaluna@gmail.com?subject=${encodeURIComponent(
    `${activeTopic.subject}${senderName.trim() ? ` — ${senderName.trim()}` : ''}`
  )}&body=${encodeURIComponent(composedMessage)}`;

  return (
    <ChapterSection
      id="contacto"
      index="06"
      kicker="ESTACIÓN DE CONTACTO INTERACTIVA"
      title="CONECTEMOS DIRECTO"
      subtitle="Copia mis datos con un clic o arma tu mensaje personalizado para enviarlo directo por WhatsApp o correo electrónico."
      polarity="dark"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        {/* Left: Direct channels, instant copy actions, live GT telemetry */}
        <div className="lg:col-span-5 space-y-6">
          <div className="border-l-2 border-telemetry pl-4 py-1 flex items-center justify-between gap-4">
            <div>
              <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-telemetry flex items-center gap-2">
                <span className="w-2 h-2 bg-emerald-400 inline-block" aria-hidden="true" />
                ENLACE ACTIVO · GUATEMALA (UTC-6)
              </div>
              <div className="font-mono text-xs text-studio-muted mt-1">
                Hora local: <span className="text-white font-semibold">{gtClock}</span> · LAT 14.63°N · LON 90.51°W
              </div>
            </div>
          </div>

          {/* Direct channels list (hairline dividers) */}
          <div className="border-y border-studio-border divide-y divide-studio-border">
            <div className="py-5 space-y-3">
              <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-studio-muted">
                Correo Electrónico Directo
              </div>
              <div className="text-base sm:text-lg font-mono text-white break-all">
                byronstevepinedaluna@gmail.com
              </div>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => handleCopy('email', 'byronstevepinedaluna@gmail.com')}
                  className="inline-flex items-center gap-2 px-3 py-1.5 border border-studio-border bg-studio-surface hover:border-telemetry text-xs font-mono text-studio-text hover:text-telemetry transition-colors cursor-pointer"
                >
                  {copiedField === 'email' ? (
                    <>
                      <FaCheck className="w-3 h-3 text-emerald-400" /> Correo copiado
                    </>
                  ) : (
                    <>
                      <FaCopy className="w-3 h-3" /> Copiar correo
                    </>
                  )}
                </button>
                <a
                  href="mailto:byronstevepinedaluna@gmail.com"
                  className="inline-flex items-center gap-2 px-3 py-1.5 bg-crimson-bright hover:bg-crimson text-xs font-mono text-white transition-colors"
                >
                  <FaEnvelope className="w-3 h-3" /> Abrir Correo
                </a>
              </div>
            </div>

            <div className="py-5 space-y-3">
              <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-studio-muted">
                WhatsApp y Teléfono
              </div>
              <div className="text-lg font-mono text-white tabular-nums">+502 3698 9854</div>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => handleCopy('phone', '+502 3698 9854')}
                  className="inline-flex items-center gap-2 px-3 py-1.5 border border-studio-border bg-studio-surface hover:border-telemetry text-xs font-mono text-studio-text hover:text-telemetry transition-colors cursor-pointer"
                >
                  {copiedField === 'phone' ? (
                    <>
                      <FaCheck className="w-3 h-3 text-emerald-400" /> Número copiado
                    </>
                  ) : (
                    <>
                      <FaCopy className="w-3 h-3" /> Copiar número
                    </>
                  )}
                </button>
                <a
                  href="https://wa.me/50236989854"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-3 py-1.5 bg-emerald-600 hover:bg-emerald-500 text-xs font-mono text-white transition-colors"
                >
                  <FaWhatsapp className="w-3.5 h-3.5" /> WhatsApp Directo
                </a>
                <a
                  href="tel:+50236989854"
                  className="inline-flex items-center gap-2 px-3 py-1.5 border border-studio-border text-xs font-mono text-studio-muted hover:text-white transition-colors"
                >
                  <FaPhoneAlt className="w-3 h-3" /> Llamar
                </a>
              </div>
            </div>
          </div>

          {/* Code & professional links */}
          <div className="space-y-2.5">
            <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-studio-muted">
              Perfiles y Repositorios
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 gap-2">
              {[
                {
                  name: 'GitHub · @byronstevepinedaluna-debug',
                  href: 'https://github.com/byronstevepinedaluna-debug',
                  Icon: FaGithub,
                },
                {
                  name: 'LinkedIn · Byron Steve Pineda Luna',
                  href: 'https://www.linkedin.com/in/byron-steve-pineda-luna-481508358/',
                  Icon: FaLinkedin,
                },
                {
                  name: 'Computrabajo · Perfil Profesional GT',
                  href: 'https://candidato.gt.computrabajo.com/candidate/home',
                  Icon: FaBriefcase,
                },
              ].map((profile) => (
                <a
                  key={profile.href}
                  href={profile.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between px-4 py-3 border border-studio-border bg-studio-bg hover:border-telemetry text-sm text-studio-text hover:text-white transition-colors"
                >
                  <span className="inline-flex items-center gap-3 font-mono text-xs">
                    <profile.Icon className="w-4 h-4 text-telemetry shrink-0" />
                    {profile.name}
                  </span>
                  <span className="font-mono text-xs text-crimson-bright">↗</span>
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Right: Interactive message & brief builder */}
        <div className="lg:col-span-7 border border-studio-border bg-studio-surface/40 p-5 sm:p-8 space-y-6">
          <div className="flex items-center justify-between gap-4 border-b border-studio-border pb-4">
            <div>
              <div className="font-mono text-xs uppercase tracking-[0.18em] text-crimson-bright font-bold">
                CONSTRUCTOR RÁPIDO DE MENSAJE
              </div>
              <h3 className="mt-1 font-display text-2xl sm:text-3xl font-extrabold uppercase text-white">
                Prepara y envía tu mensaje al instante
              </h3>
            </div>
            <FaTerminal className="w-5 h-5 text-telemetry shrink-0 hidden sm:block" />
          </div>

          {/* Topic selection */}
          <div className="space-y-2">
            <span className="block font-mono text-xs uppercase tracking-[0.14em] text-studio-muted">
              1. Elige el tema
            </span>
            <div className="flex flex-wrap gap-2">
              {TOPICS.map((topic) => {
                const isSelected = topic.id === selectedTopicId;
                return (
                  <button
                    key={topic.id}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => setSelectedTopicId(topic.id)}
                    className={`px-3.5 py-2 font-mono text-xs border transition-colors cursor-pointer ${
                      isSelected
                        ? 'bg-crimson-bright border-crimson-bright text-white font-bold'
                        : 'bg-studio-bg border-studio-border text-studio-text hover:border-telemetry'
                    }`}
                  >
                    {topic.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Optional personalization fields */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="contact-name"
                className="block font-mono text-[11px] uppercase tracking-[0.14em] text-studio-muted mb-1.5"
              >
                Tu nombre
              </label>
              <input
                id="contact-name"
                type="text"
                value={senderName}
                onChange={(e) => setSenderName(e.target.value)}
                placeholder="Ej. Carlos Méndez"
                className="w-full px-3.5 py-2.5 bg-studio-bg border border-studio-border focus:border-telemetry focus:outline-none text-sm text-white placeholder:text-studio-muted/50"
              />
            </div>

            <div>
              <label
                htmlFor="contact-org"
                className="block font-mono text-[11px] uppercase tracking-[0.14em] text-studio-muted mb-1.5"
              >
                Empresa o equipo (opcional)
              </label>
              <input
                id="contact-org"
                type="text"
                value={senderOrg}
                onChange={(e) => setSenderOrg(e.target.value)}
                placeholder="Ej. Estudio Digital GT"
                className="w-full px-3.5 py-2.5 bg-studio-bg border border-studio-border focus:border-telemetry focus:outline-none text-sm text-white placeholder:text-studio-muted/50"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="contact-note"
              className="block font-mono text-[11px] uppercase tracking-[0.14em] text-studio-muted mb-1.5"
            >
              Idea o detalle adicional (opcional)
            </label>
            <textarea
              id="contact-note"
              rows={2}
              value={customNote}
              onChange={(e) => setCustomNote(e.target.value)}
              placeholder="Ej. Necesitamos API REST + panel administrativo en React y PostgreSQL..."
              className="w-full px-3.5 py-2.5 bg-studio-bg border border-studio-border focus:border-telemetry focus:outline-none text-sm text-white placeholder:text-studio-muted/50 resize-none"
            />
          </div>

          {/* Live message preview console */}
          <div className="bg-studio-bg border border-studio-border p-4 space-y-2">
            <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-telemetry">
              VISTA PREVIA DEL MENSAJE LISTO
            </div>
            <pre
              data-testid="contact-preview"
              className="font-mono text-xs sm:text-sm text-studio-text whitespace-pre-wrap leading-relaxed m-0"
            >
              {composedMessage}
            </pre>
          </div>

          {/* Real direct dispatch actions */}
          <div className="flex flex-wrap items-center gap-3 pt-1">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 bg-emerald-600 hover:bg-emerald-500 text-white font-mono text-xs font-bold uppercase tracking-wider transition-colors"
            >
              <FaWhatsapp className="w-4 h-4" /> Enviar por WhatsApp ↗
            </a>

            <a
              href={mailtoUrl}
              className="inline-flex items-center gap-2 px-5 py-3 bg-crimson-bright hover:bg-crimson text-white font-mono text-xs font-bold uppercase tracking-wider transition-colors"
            >
              <FaEnvelope className="w-3.5 h-3.5" /> Enviar por Correo ↗
            </a>

            <button
              type="button"
              onClick={() => handleCopy('message', composedMessage)}
              className="inline-flex items-center gap-2 px-4 py-3 border border-studio-border bg-studio-bg hover:border-telemetry text-studio-text hover:text-telemetry font-mono text-xs uppercase tracking-wider transition-colors cursor-pointer"
            >
              {copiedField === 'message' ? (
                <>
                  <FaCheck className="w-3.5 h-3.5 text-emerald-400" /> ¡Mensaje copiado!
                </>
              ) : (
                <>
                  <FaCopy className="w-3.5 h-3.5" /> Copiar texto
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </ChapterSection>
  );
}
