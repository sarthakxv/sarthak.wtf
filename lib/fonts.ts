import localFont from "next/font/local";

// All fonts are self-hosted: next/font/google fetches at build time and flakes when
// Google returns extensionless /l/font?kit= URLs (vercel/next.js#99114).
// Files are the latin subset from fonts.gstatic.com.

// Departure Mono: pixel/terminal display face for the "machine voice":
// dates, timestamps, numeric readouts and small meta labels. Not for code.
export const departureMono = localFont({
  src: "../public/assets/DepartureMono-Regular.woff2",
  weight: "400",
  variable: "--font-departure-mono",
  display: "swap",
});

// Variable font: one file covers 400–600.
export const caveat = localFont({
  src: "../public/assets/Caveat-Variable.woff2",
  weight: "400 600",
  variable: "--font-caveat",
  display: "swap",
  fallback: ["cursive"],
});

export const pacifico = localFont({
  src: "../public/assets/Pacifico-Regular.woff2",
  weight: "400",
  variable: "--font-pacifico",
  display: "swap",
  fallback: ["cursive"],
});

// Variable font: one file covers 400–500.
export const jetbrains = localFont({
  src: "../public/assets/JetBrainsMono-Variable.woff2",
  weight: "400 500",
  variable: "--font-jetbrains",
  display: "swap",
  fallback: ["monospace"],
  adjustFontFallback: false,
});

// Reading serif for long-form essays (app/writing/**).
export const spectral = localFont({
  src: [
    { path: "../public/assets/Spectral-Regular.woff2", weight: "400", style: "normal" },
    { path: "../public/assets/Spectral-Medium.woff2", weight: "500", style: "normal" },
    { path: "../public/assets/Spectral-SemiBold.woff2", weight: "600", style: "normal" },
    { path: "../public/assets/Spectral-Italic.woff2", weight: "400", style: "italic" },
    { path: "../public/assets/Spectral-MediumItalic.woff2", weight: "500", style: "italic" },
    { path: "../public/assets/Spectral-SemiBoldItalic.woff2", weight: "600", style: "italic" },
  ],
  variable: "--font-spectral",
  display: "swap",
  fallback: ["serif"],
  adjustFontFallback: "Times New Roman",
});
