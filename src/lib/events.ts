"use client";
// Global UI events, so any component can open the palette or the chat without importing them.
export const openPalette = (q?: string) => window.dispatchEvent(new CustomEvent("palette:open", { detail: { q } }));
export const openChat = (q?: string) => window.dispatchEvent(new CustomEvent("chat:open", { detail: { q } }));
