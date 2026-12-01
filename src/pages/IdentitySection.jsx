import { useState } from 'react';
import ChapterSection from '../components/ChapterSection';

const GENERAL_FACTS = [
  { label: 'Nombre completo', value: 'Byron Steve Pineda Luna' },
  { label: 'Edad', value: '18 años' },
  { label: 'Formación', value: 'Graduado de Perito en Computación · Fundación Kinal (noviembre de 2026)' },
  { label: 'Teléfono', value: '+502 3698 9854', href: 'tel:+50236989854' },
  { label: 'Correo', value: 'byronstevepinedaluna@gmail.com', href: 'mailto:byronstevepinedaluna@gmail.com' },
  { label: 'Disponibilidad', value: 'Primer empleo Full Stack · Prácticas supervisadas · Freelance' },
];

const SOFT_SKILLS = [
  {
    index: '01',
    name: 'Responsabilidad',
    detail: 'Compromiso real con entregas funcionales, pruebas y código limpio.',
    example: 'Validación ACID en NexusBank y pruebas automatizadas con Vitest.',
  },
  {
    index: '02',
    name: 'Puntualidad',
    detail: 'Cumplimiento estricto de cronogramas técnicos y entregas por fase.',
    example: 'Hitos completos de Quinto y Sexto Perito hasta graduar en noviembre de 2026.',
  },
  {
    index: '03',
    name: 'Trabajo en Equipo',
    detail: 'Integración fluida con Git/GitHub, ramas aisladas y revisiones.',
    example: 'Separación Cliente/Servidor en KinalVR y flujo colaborativo desde SHOESKI.',
  },
  {
    index: '04',
    name: 'Resolución de Problemas',
    detail: 'Depuración metódica desde la base de datos hasta el DOM.',
    example: 'Resolución de entornos Docker Odoo/PostgreSQL en MotoGarage.',
  },
  {
    index: '05',
    name: 'Aprendizaje Rápido',
    detail: 'Adopción ágil de nuevos frameworks como WebXR, Odoo ERP y Remotion.',
    example: 'Implementación de 23 videos técnicos programáticos en código React.',
  },
  {
    index: '06',
    name: 'Proactividad',
    detail: 'Iniciativa para automatizar flujos, documentar y desplegar en la nube.',
    example: 'Despliegues continuos reales en Render y pipelines FFmpeg/Edge-TTS.',
  },
];

export default function IdentitySection() {
  const [activeSkillIndex, setActiveSkillIndex] = useState('01');

  return (
    <ChapterSection
      id="sobre-mi"
      index="02"
      kicker="IDENTIDAD PROFESIONAL"
      title="QUIÉN CONSTRUYE DETRÁS DEL CÓDIGO"
      subtitle="Desarrollo Full Stack con criterio de ingeniería: arquitectura clara en servidor, persistencia transaccional y experiencias web vivas sin relleno."
      polarity="dark"
    >
      {/* Asymmetric open-canvas editorial grid divided strictly by hairlines */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        <div className="lg:col-span-7 space-y-6">
          <p className="text-lg sm:text-xl text-studio-text leading-relaxed font-normal">
            Soy <strong className="text-white font-semibold">Byron Steve Pineda Luna</strong>,{' '}
            <strong className="text-white font-semibold">Graduado de Perito en Computación</strong> en{' '}
            <a
              href="https://www.kinal.org.gt/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-telemetry underline underline-offset-4 hover:text-white transition-colors"
            >
              Fundación Kinal
            </a>{' '}
            (noviembre de 2026) en Guatemala. Disfruto transformar reglas de negocio complejas en software mantenible desde la base de datos hasta la interfaz interactiva.
          </p>

          <p className="text-base text-studio-muted leading-relaxed">
            He diseñado e implementado backends con Java, Node.js/Express y módulos Odoo en Python, bases de datos PostgreSQL, MySQL y MongoDB, seguridad con tokens JWT, contenedores Docker y frontends modernos en React, React Native, Tailwind CSS y WebXR.
          </p>

          {/* Editorial metadata spec list (zero rounded card boxes) */}
          <dl className="pt-4 border-t border-studio-border divide-y divide-studio-border/70">
            {GENERAL_FACTS.map((fact) => (
              <div
                key={fact.label}
                className="py-3.5 grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-4 items-baseline"
              >
                <dt className="sm:col-span-4 font-mono text-xs uppercase tracking-[0.16em] text-studio-muted">
                  {fact.label}
                </dt>
                <dd className="sm:col-span-8 text-sm sm:text-base text-studio-text font-medium">
                  {fact.href ? (
                    <a
                      href={fact.href}
                      className="text-telemetry hover:underline underline-offset-4"
                    >
                      {fact.value}
                    </a>
                  ) : (
                    fact.value
                  )}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Right column: Interactive numbered architectural ledger of 6 soft skills */}
        <div className="lg:col-span-5 lg:border-l lg:border-studio-border lg:pl-10">
          <div className="font-mono text-xs uppercase tracking-[0.2em] text-crimson-bright font-bold mb-6">
            06 PILARES DE TRABAJO · HAZ CLIC PARA EVIDENCIA
          </div>

          <ol className="divide-y divide-studio-border border-y border-studio-border">
            {SOFT_SKILLS.map((skill) => {
              const isExpanded = activeSkillIndex === skill.index;
              return (
                <li key={skill.index}>
                  <button
                    type="button"
                    onClick={() => setActiveSkillIndex(skill.index)}
                    aria-expanded={isExpanded}
                    className="w-full py-4 flex items-baseline gap-4 text-left group cursor-pointer"
                  >
                    <span className="font-mono text-xs text-crimson-bright font-bold tabular-nums shrink-0">
                      {skill.index}
                    </span>
                    <div className="flex-1">
                      <h3
                        className={`font-display text-xl font-bold uppercase tracking-wide transition-colors ${
                          isExpanded ? 'text-telemetry' : 'text-white group-hover:text-telemetry'
                        }`}
                      >
                        {skill.name}
                      </h3>
                      <p className="mt-1 text-sm text-studio-muted leading-snug">
                        {skill.detail}
                      </p>
                      {isExpanded && (
                        <p className="mt-2 font-mono text-xs text-studio-text border-l-2 border-crimson-bright pl-2.5">
                          Evidencia: {skill.example}
                        </p>
                      )}
                    </div>
                  </button>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </ChapterSection>
  );
}
