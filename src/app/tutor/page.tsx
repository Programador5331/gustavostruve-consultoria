import type { Metadata } from "next";
import Script from "next/script";
import { Nav } from "@/components/Nav";
import { Tutor } from "@/components/Tutor";
import { TutorWidget } from "@/components/TutorWidget";
import { Footer } from "@/components/Footer";
import { tutor } from "@/lib/content";

export const metadata: Metadata = {
  title: "Mateo, tutor virtual de Economía y Finanzas en Salud | Gustavo Struve",
  description:
    "Tutor virtual con IA para estudiantes del módulo de Economía y Finanzas en Salud: resuelve dudas por voz o texto con ejemplos reales de gestión de salud.",
  alternates: {
    canonical: "/tutor",
  },
};

export default function TutorPage() {
  return (
    <>
      <Nav />
      <main className="flex-1">
        <Tutor />
      </main>
      <Footer />
      {/* El widget flotante de ElevenLabs ocupa la esquina inferior derecha, por eso aquí no va el botón de WhatsApp. */}
      <TutorWidget agentId={tutor.agentId} />
      <Script
        src="https://unpkg.com/@elevenlabs/convai-widget-embed"
        strategy="afterInteractive"
      />
    </>
  );
}
