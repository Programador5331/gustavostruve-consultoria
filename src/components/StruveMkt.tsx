"use client";

import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Globe,
  Megaphone,
  MessageCircle,
  Users,
  Workflow,
  LayoutDashboard,
  ShieldCheck,
} from "lucide-react";
import { site, struvemkt } from "@/lib/content";
import { Reveal, RevealGroup, revealItem } from "@/components/ui/Reveal";

const icons = [Globe, Megaphone, MessageCircle, Users, Workflow, LayoutDashboard];

export function StruveMkt() {
  return (
    <section id="struvemkt" className="py-28 lg:py-36 border-t border-border scroll-mt-20">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid lg:grid-cols-12 gap-14 items-start">
          <Reveal className="lg:col-span-5 lg:sticky lg:top-28">
            <p className="text-sm font-semibold tracking-[0.14em] uppercase text-violet mb-4">
              {struvemkt.eyebrow}
            </p>
            <h2 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-balance">
              {struvemkt.headline}
            </h2>
            <p className="mt-6 text-text-secondary leading-relaxed">{struvemkt.text}</p>

            <ul className="mt-8 space-y-3">
              {struvemkt.guarantees.map((g) => (
                <li key={g} className="flex items-start gap-2.5 text-sm text-text-secondary">
                  <ShieldCheck size={16} className="mt-0.5 text-violet shrink-0" />
                  {g}
                </li>
              ))}
            </ul>

            <div className="mt-10 flex flex-wrap items-center gap-4">
              <a
                href={site.struvemktUrl}
                target="_blank"
                rel="noopener"
                className="group inline-flex items-center gap-2 rounded-full bg-violet px-7 py-4 text-sm font-semibold text-[#0b0720] hover:bg-white active:scale-[0.97] transition-[background-color,transform] duration-150"
              >
                {struvemkt.cta}
                <ArrowUpRight
                  size={16}
                  className="duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </a>
              <a
                href={site.meetingUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-border-strong px-7 py-4 text-sm font-semibold text-text-primary hover:bg-surface active:scale-[0.97] transition-[background-color,transform] duration-150"
              >
                {struvemkt.ctaSecondary}
              </a>
            </div>
            <p className="mt-5 text-xs text-text-tertiary">{struvemkt.note}</p>
          </Reveal>

          <RevealGroup className="lg:col-span-7 grid sm:grid-cols-2 gap-4">
            {struvemkt.pieces.map((piece, i) => {
              const Icon = icons[i];
              return (
                <motion.div
                  key={piece.name}
                  variants={revealItem}
                  className="rounded-2xl border border-border bg-bg-elevated p-6"
                >
                  <div className="flex items-center justify-between">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-violet/10 text-violet">
                      <Icon size={20} />
                    </span>
                    <span className="text-xs font-mono text-text-tertiary">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <h3 className="mt-5 text-lg font-bold tracking-tight">{piece.name}</h3>
                  <p className="mt-2 text-sm text-text-secondary leading-relaxed">{piece.text}</p>
                </motion.div>
              );
            })}
          </RevealGroup>
        </div>
      </div>
    </section>
  );
}
