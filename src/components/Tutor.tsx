"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, Check, Mic, X } from "lucide-react";
import { about, site, tutor } from "@/lib/content";
import { Reveal, RevealGroup, revealItem } from "@/components/ui/Reveal";
import { openTutorWidget } from "@/components/TutorWidget";

function Orb({ size = 40 }: { size?: number }) {
  return (
    <span
      aria-hidden="true"
      className="inline-block shrink-0 rounded-full"
      style={{
        width: size,
        height: size,
        background:
          "radial-gradient(circle at 30% 28%, #9ce6e6 0%, #5db8e8 45%, #2792dc 100%)",
        boxShadow: "0 0 32px rgba(39,146,220,0.45)",
      }}
    />
  );
}

function TalkButton({ className = "" }: { className?: string }) {
  return (
    <button
      type="button"
      onClick={openTutorWidget}
      className={`group inline-flex items-center gap-2.5 rounded-full bg-teal px-7 py-4 text-sm font-semibold text-[#04140f] hover:bg-white active:scale-[0.97] transition-[background-color,transform] duration-150 ${className}`}
    >
      <Mic size={16} />
      Hablar con {tutor.name}
      <ArrowRight
        size={16}
        className="duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-1"
      />
    </button>
  );
}

function ChatPreview() {
  return (
    <div className="rounded-3xl border border-border bg-bg-elevated p-5 sm:p-6 shadow-[0_30px_80px_rgba(0,0,0,0.45)]">
      <div className="flex items-center gap-3 pb-4 border-b border-border">
        <Orb size={36} />
        <div>
          <div className="text-sm font-semibold">{tutor.name}</div>
          <div className="text-xs text-text-tertiary">Tutor virtual · {tutor.module}</div>
        </div>
      </div>
      <div className="mt-5 space-y-4">
        <div className="ml-auto max-w-[85%] rounded-2xl rounded-br-md bg-surface-hover px-4 py-3 text-sm text-text-primary">
          {tutor.exampleQuestion}
        </div>
        <div className="max-w-[92%] rounded-2xl rounded-bl-md border border-border bg-surface px-4 py-3 text-sm text-text-secondary leading-relaxed">
          {tutor.exampleAnswer}
        </div>
      </div>
      <p className="mt-5 text-[11px] uppercase tracking-[0.14em] text-text-tertiary">
        Ejemplo ilustrativo de una conversación
      </p>
    </div>
  );
}

export function Tutor() {
  return (
    <>
      {/* Hero */}
      <section className="relative isolate overflow-hidden pt-28 pb-20 lg:pt-36 lg:pb-28">
        <div className="absolute inset-0 -z-10">
          <div
            className="absolute -top-32 left-1/3 h-[520px] w-[520px] rounded-full blur-[130px]"
            style={{ background: "radial-gradient(circle, rgba(39,146,220,0.22), transparent 70%)" }}
          />
          <div
            className="absolute top-40 -right-20 h-[420px] w-[420px] rounded-full blur-[120px]"
            style={{ background: "radial-gradient(circle, rgba(25,211,181,0.14), transparent 70%)" }}
          />
          <div className="absolute inset-0 noise-overlay" />
        </div>

        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid lg:grid-cols-12 gap-14 items-center">
            <div className="lg:col-span-7">
              <motion.p
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="text-sm font-semibold tracking-[0.14em] uppercase text-teal mb-6"
              >
                Tutor virtual · {tutor.module}
              </motion.p>
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.1 }}
                className="text-balance text-[10vw] leading-[1.05] tracking-[-0.03em] font-extrabold sm:text-6xl lg:text-[4.4rem]"
              >
                <span className="gradient-text">{tutor.name}</span>, tu tutor de {tutor.module}.
              </motion.h1>
              <motion.p
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.25 }}
                className="mt-7 max-w-xl text-lg text-text-secondary"
              >
                {tutor.subheadline}
              </motion.p>
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.35 }}
                className="mt-10 flex flex-wrap items-center gap-4"
              >
                <TalkButton />
                <a
                  href="#como-funciona"
                  className="inline-flex items-center gap-2 rounded-full border border-border-strong px-7 py-4 text-sm font-semibold text-text-primary hover:bg-surface active:scale-[0.97] transition-[background-color,transform] duration-150"
                >
                  Cómo funciona
                </a>
              </motion.div>
              <p className="mt-6 text-sm text-text-tertiary">
                También puedes usar el botón flotante de {tutor.name} en la esquina inferior derecha.
              </p>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.4 }}
              className="lg:col-span-5"
            >
              <ChatPreview />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Cómo funciona */}
      <section id="como-funciona" className="py-24 lg:py-32 border-t border-border scroll-mt-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <Reveal>
            <p className="text-sm font-semibold tracking-[0.14em] uppercase text-teal mb-4">
              Cómo funciona
            </p>
            <h2 className="text-4xl sm:text-5xl font-extrabold tracking-tight max-w-2xl text-balance">
              Tres pasos y estás conversando.
            </h2>
          </Reveal>
          <RevealGroup className="mt-14 grid md:grid-cols-3 gap-5">
            {tutor.steps.map((s) => (
              <motion.div
                key={s.num}
                variants={revealItem}
                className="rounded-2xl border border-border bg-bg-elevated p-7"
              >
                <div className="text-sm font-bold text-teal tabular-nums">{s.num}</div>
                <h3 className="mt-4 text-xl font-bold tracking-tight">{s.title}</h3>
                <p className="mt-3 text-text-secondary leading-relaxed text-[15px]">{s.text}</p>
              </motion.div>
            ))}
          </RevealGroup>
        </div>
      </section>

      {/* Qué puede y qué no */}
      <section className="py-24 lg:py-32 border-t border-border">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid lg:grid-cols-12 gap-12">
            <Reveal className="lg:col-span-5">
              <p className="text-sm font-semibold tracking-[0.14em] uppercase text-teal mb-4">
                Qué esperar
              </p>
              <h2 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-balance">
                Para tus dudas del módulo.
              </h2>
              <p className="mt-6 text-text-secondary leading-relaxed">
                {tutor.name} está pensado para apoyar tu estudio de {tutor.module.toLowerCase()} en
                la {tutor.program}. Para todo lo demás, el docente sigue siendo tu punto de contacto.
              </p>
            </Reveal>

            <div className="lg:col-span-7 grid sm:grid-cols-2 gap-5">
              <Reveal delay={0.05}>
                <div className="h-full rounded-2xl border border-teal/25 bg-teal/[0.04] p-7">
                  <p className="text-xs font-semibold uppercase tracking-wide text-teal">
                    Puede ayudarte con
                  </p>
                  <ul className="mt-5 space-y-3.5">
                    {tutor.helpsWith.map((t) => (
                      <li key={t} className="flex items-start gap-2.5 text-sm text-text-secondary leading-relaxed">
                        <Check size={16} className="mt-0.5 text-teal shrink-0" />
                        {t}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
              <Reveal delay={0.12}>
                <div className="h-full rounded-2xl border border-border bg-bg-elevated p-7">
                  <p className="text-xs font-semibold uppercase tracking-wide text-text-tertiary">
                    Consúltalo con el docente
                  </p>
                  <ul className="mt-5 space-y-3.5">
                    {tutor.doesNotHelpWith.map((t) => (
                      <li key={t} className="flex items-start gap-2.5 text-sm text-text-secondary leading-relaxed">
                        <X size={16} className="mt-0.5 text-text-tertiary shrink-0" />
                        {t}
                      </li>
                    ))}
                  </ul>
                  <p className="mt-6 text-xs text-text-tertiary leading-relaxed">{tutor.disclaimer}</p>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* Tu docente */}
      <section className="py-24 lg:py-32 border-t border-border">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <Reveal className="lg:col-span-4">
              <div className="relative aspect-[4/5] rounded-3xl overflow-hidden border border-border max-w-sm">
                <div
                  className="absolute inset-0"
                  style={{
                    background:
                      "radial-gradient(circle at 30% 20%, rgba(25,211,181,0.25), transparent 55%), linear-gradient(180deg, #0d1424, #070b14)",
                  }}
                />
                <Image
                  src="/images/gustavo-struve.png"
                  alt="Gustavo Struve, docente del módulo y consultor en gestión de salud"
                  fill
                  sizes="(max-width: 1024px) 80vw, 30vw"
                  className="object-cover object-top"
                />
              </div>
            </Reveal>

            <div className="lg:col-span-8">
              <Reveal>
                <p className="text-sm font-semibold tracking-[0.14em] uppercase text-teal mb-4">
                  Tu docente
                </p>
                <h2 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-balance">
                  Detrás de {tutor.name}, la experiencia de {site.name} en el terreno.
                </h2>
                <p className="mt-6 text-text-secondary leading-relaxed max-w-2xl">
                  {about.bio[0]} {about.bio[1]}
                </p>
              </Reveal>

              <Reveal delay={0.1} className="mt-8 flex flex-wrap gap-3">
                {about.credentials.map((c) => (
                  <span
                    key={c}
                    className="text-xs font-medium border border-border rounded-full px-3.5 py-2 text-text-secondary"
                  >
                    {c}
                  </span>
                ))}
              </Reveal>

              <RevealGroup className="mt-10 grid sm:grid-cols-2 gap-4">
                <motion.div variants={revealItem}>
                  <Link
                    href="/consultoria"
                    className="group block h-full rounded-2xl border border-border bg-bg-elevated p-6 hover:border-border-strong hover:bg-surface transition-colors"
                  >
                    <div className="text-xs font-semibold uppercase tracking-wide text-teal">
                      Consultoría
                    </div>
                    <div className="mt-3 text-lg font-bold tracking-tight">
                      Gestión para clínicas y hospitales
                    </div>
                    <p className="mt-2 text-sm text-text-secondary leading-relaxed">
                      Diagnóstico 360, optimización operativa y sistemas de calidad, con resultados medibles.
                    </p>
                    <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-text-primary">
                      Ver servicios
                      <ArrowRight
                        size={15}
                        className="duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-1"
                      />
                    </span>
                  </Link>
                </motion.div>
                <motion.div variants={revealItem}>
                  <Link
                    href="/kliniq"
                    className="group block h-full rounded-2xl border border-border bg-bg-elevated p-6 hover:border-border-strong hover:bg-surface transition-colors"
                  >
                    <div className="text-xs font-semibold uppercase tracking-wide text-blue">
                      KliniQ 24/7
                    </div>
                    <div className="mt-3 text-lg font-bold tracking-tight">
                      Software de gestión clínica
                    </div>
                    <p className="mt-2 text-sm text-text-secondary leading-relaxed">
                      Agenda, historia clínica, facturación SRI y recordatorios por WhatsApp para tu consultorio.
                    </p>
                    <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-text-primary">
                      Conocer KliniQ
                      <ArrowRight
                        size={15}
                        className="duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-1"
                      />
                    </span>
                  </Link>
                </motion.div>
                <motion.div variants={revealItem} className="sm:col-span-2">
                  <a
                    href={site.struvemktUrl}
                    target="_blank"
                    rel="noopener"
                    className="group block h-full rounded-2xl border border-border bg-bg-elevated p-6 hover:border-border-strong hover:bg-surface transition-colors"
                  >
                    <div className="text-xs font-semibold uppercase tracking-wide text-violet">
                      Struve MKT
                    </div>
                    <div className="mt-3 text-lg font-bold tracking-tight">
                      Agencia de IA para clínicas
                    </div>
                    <p className="mt-2 text-sm text-text-secondary leading-relaxed">
                      Web que convierte, bot de WhatsApp con IA, CRM y automatizaciones que llenan tu agenda, con los datos de tus pacientes protegidos desde el diseño.
                    </p>
                    <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-text-primary">
                      Visitar Struve MKT
                      <ArrowUpRight
                        size={15}
                        className="duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      />
                    </span>
                  </a>
                </motion.div>
              </RevealGroup>
            </div>
          </div>
        </div>
      </section>

      {/* CTA final */}
      <section className="py-24 lg:py-32 border-t border-border">
        <div className="mx-auto max-w-4xl px-6 lg:px-10 text-center">
          <Reveal>
            <div className="flex justify-center">
              <Orb size={56} />
            </div>
            <h2 className="mt-8 text-4xl sm:text-5xl font-extrabold tracking-tight text-balance">
              ¿Una duda antes del examen? Pregúntale a {tutor.name}.
            </h2>
            <p className="mt-5 text-text-secondary max-w-xl mx-auto">
              Y si diriges una institución de salud y quieres aplicar estas ideas en tu operación,
              conversemos 20 minutos.
            </p>
            <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
              <TalkButton />
              <a
                href={site.meetingUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-border-strong px-7 py-4 text-sm font-semibold text-text-primary hover:bg-surface active:scale-[0.97] transition-[background-color,transform] duration-150"
              >
                Agenda una llamada
              </a>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
