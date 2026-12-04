import React from "react";
import { continueRender, delayRender, staticFile } from "remotion";

export const FPS = 30;
export const W = 1080;
export const H = 1920;

// Archivo variable font (width 62-125, weight 100-900), SIL OFL. Free stand-in
// for the extra-wide display face used by streaming "year in review" stories.
export const fontFamily = "Archivo";
const wait = delayRender("Loading Archivo");
const face = new FontFace(fontFamily, `url(${staticFile("fonts/Archivo.ttf")}) format("truetype")`, {
  weight: "100 900",
  stretch: "62% 125%",
});
face
  .load()
  .then(() => {
    document.fonts.add(face);
    continueRender(wait);
  })
  .catch((e) => {
    console.error(e);
    continueRender(wait);
  });

const font = (wdth: number, wght: number): React.CSSProperties => ({
  fontFamily,
  fontVariationSettings: `'wdth' ${wdth}, 'wght' ${wght}`,
});

// Text styles.
export const type = {
  wide: font(125, 800), // titles and numbers
  wideMedium: font(125, 600), // labels
  condensed: font(62, 800), // lockup word
  body: font(100, 400), // captions
  bodyBold: font(100, 700),
};

// Flat colors. Background stays near-black; the accents carry each slide.
export const color = {
  bg: "#121212",
  card: "#1e1e1e",
  lavender: "#a59ff8",
  salmon: "#f59d8b",
  lime: "#c3e27a",
  blue: "#9fd3f7",
  white: "#ffffff",
  gray: "#b3b3b3",
  line: "rgba(255,255,255,0.22)",
} as const;

// Thermal-field palettes: 9 stops from 0 (background) to 1 (band core).
// Rule: first stop is the background, then a dark tone, a saturated mid tone,
// a light tone, and 4-5 accent stops that make the bands look "heated".
export const palettes = {
  violet: ["#121212", "#24186b", "#4636c9", "#8d89f2", "#b2dcf8", "#5f961c", "#e8f8df", "#f6c463", "#f8b552"],
  salmon: ["#121212", "#3d1410", "#b8332a", "#ef7d62", "#f7c08a", "#3fb3a1", "#4a74d9", "#b9e6ff", "#ffffff"],
  lime: ["#121212", "#1d330b", "#4f8a17", "#a6d651", "#edf8c4", "#7a6be0", "#b4b0ff", "#f2c45f", "#fff1c2"],
  aqua: ["#121212", "#0d2457", "#1f5fd1", "#67b6f2", "#c6ecff", "#8d89f2", "#5f961c", "#e8f8df", "#ffffff"],
};

export type ThemeName = keyof typeof palettes;

// Each theme pairs a palette with the flat color used for its text.
export const themes: Record<ThemeName, { palette: string[]; text: string }> = {
  violet: { palette: palettes.violet, text: color.lavender },
  salmon: { palette: palettes.salmon, text: color.salmon },
  lime: { palette: palettes.lime, text: color.lime },
  aqua: { palette: palettes.aqua, text: color.blue },
};
