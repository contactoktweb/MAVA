import localFont from "next/font/local";

export const clear = localFont({
  variable: "--font-clear",
  display: "swap",
  src: [
    { path: "../fonts/clear-sans-latin-300-normal.woff2", weight: "300", style: "normal" },
    { path: "../fonts/clear-sans-latin-400-normal.woff2", weight: "400", style: "normal" },
    { path: "../fonts/clear-sans-latin-500-normal.woff2", weight: "500", style: "normal" },
    { path: "../fonts/clear-sans-latin-700-normal.woff2", weight: "700", style: "normal" },
  ],
});

export const philosopher = localFont({
  variable: "--font-philosopher",
  display: "swap",
  src: [
    { path: "../fonts/philosopher-latin-400-normal.woff2", weight: "400", style: "normal" },
    { path: "../fonts/philosopher-latin-400-italic.woff2", weight: "400", style: "italic" },
    { path: "../fonts/philosopher-latin-700-normal.woff2", weight: "700", style: "normal" },
    { path: "../fonts/philosopher-latin-700-italic.woff2", weight: "700", style: "italic" },
  ],
});
