"use client";

import { createElement } from "react";

// Widget oficial de ElevenLabs (custom element). El script se carga desde la página /tutor.
export function TutorWidget({ agentId }: { agentId: string }) {
  return createElement("elevenlabs-convai", { "agent-id": agentId });
}

// Abre el widget desde nuestros propios botones: prefiere el botón de llamada de voz
// y, si no existe, usa el primer botón. Si el widget cambia su estructura interna,
// no hace nada y la persona usa el botón del propio widget (esquina inferior derecha).
export function openTutorWidget() {
  const host = document.querySelector("elevenlabs-convai");
  const buttons = Array.from(host?.shadowRoot?.querySelectorAll<HTMLElement>("button") ?? []);
  const call = buttons.find((b) => /llamada|call/i.test(b.textContent ?? ""));
  (call ?? buttons[0])?.click();
}
