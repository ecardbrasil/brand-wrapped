// Everything brand-specific that is not slide copy. Edit this first.
export const brand = {
  name: "Acme Coffee",
  year: 2026,
  site: "acmecoffee.com",
  // Used by Intl for number grouping: "en-US" -> 22,000, "pt-BR" -> 22.000.
  locale: "en-US",
  // Put transparent PNGs in public/brand/ and set `logo: true`:
  //   wordmark-white.png (for dark slides), wordmark-black.png (for the field).
  // With `logo: false` the brand name is typeset as text.
  logo: false,
  // Optional square photo for the share card: file name inside public/.
  photo: null as string | null,
  // Interface strings of the story chrome and share card.
  ui: {
    next: "Next",
    share: "Share",
    wrapped: "WRAPPED",
    remaining: "remaining",
  },
};
