"use strict";

async function detectarNavegador() {
  const agente = navigator.userAgent;
  const marcas = navigator.userAgentData?.brands?.map(({ brand }) => brand) ?? [];
  if (location.protocol === "moz-extension:" || agente.includes("Firefox/")) return "firefox";
  if (marcas.includes("Microsoft Edge") || agente.includes("Edg/")) return "edge";
  if (marcas.includes("Brave")) return "brave";
  try {
    if (await navigator.brave?.isBrave?.()) return "brave";
  } catch {
    return null;
  }
  return marcas.includes("Google Chrome") ? "chrome" : null;
}
