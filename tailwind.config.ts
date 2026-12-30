import type { Config } from "tailwindcss";

// Mesmas cores e fontes do site institucional (gestify.app.br).
const cores = {
  ink: "#10231b",
  "ink-2": "#43584e",
  paper: "#f6f7f2",
  verde: "#0a7a4b",
  lima: "#d9f99d",
  "lima-2": "#ecfccb",
  linha: "#dde5da",
};

const TITULO = 'var(--font-titulo), "Public Sans", sans-serif';
const NUMERO = "var(--font-numero), ui-monospace, monospace";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx,mdx}",
    "./components/**/*.{ts,tsx}",
    "./content/**/*.mdx",
  ],
  theme: {
    extend: {
      // Largura em que o menu inteiro cabe no cabeçalho, igual à do site.
      screens: { menu: "1061px" },
      colors: cores,
      fontFamily: {
        sans: ["var(--font-texto)", "system-ui", "sans-serif"],
        titulo: ["var(--font-titulo)", "sans-serif"],
        numero: ["var(--font-numero)", "ui-monospace", "monospace"],
      },
      borderRadius: {
        card: "18px",
      },
      typography: () => ({
        DEFAULT: {
          css: {
            "--tw-prose-body": cores.ink,
            "--tw-prose-headings": cores.ink,
            "--tw-prose-links": cores.verde,
            "--tw-prose-bold": cores.ink,
            "--tw-prose-bullets": cores.verde,
            "--tw-prose-counters": cores.verde,
            "--tw-prose-hr": cores.linha,
            "--tw-prose-quotes": cores.ink,
            "--tw-prose-quote-borders": cores.verde,
            "--tw-prose-captions": cores["ink-2"],
            "--tw-prose-code": cores.ink,
            "--tw-prose-pre-bg": cores.ink,
            "--tw-prose-pre-code": "#eef5ee",
            "--tw-prose-th-borders": cores.linha,
            "--tw-prose-td-borders": cores.linha,
            maxWidth: "none",
            fontSize: "1.0625rem",
            lineHeight: "1.65",
            overflowWrap: "break-word",
            "h1, h2, h3, h4": {
              fontFamily: TITULO,
              fontWeight: "700",
              letterSpacing: "-0.02em",
              lineHeight: "1.25",
            },
            h2: { fontSize: "1.75rem" },
            h3: { fontSize: "1.5rem", marginTop: "2.25em", marginBottom: "0.6em" },
            "> :first-child": { marginTop: "0" },
            "> :last-child": { marginBottom: "0" },
            strong: { fontWeight: "700" },
            a: {
              fontWeight: "600",
              textUnderlineOffset: "3px",
              "&:hover": { color: cores.ink },
            },
            "ol > li::marker": { fontFamily: NUMERO, fontWeight: "600" },
            blockquote: { fontStyle: "normal", fontWeight: "500" },
            img: {
              borderRadius: "18px",
              border: `1px solid ${cores.linha}`,
            },
            code: {
              fontFamily: NUMERO,
              fontWeight: "500",
              fontSize: "0.88em",
              padding: "0.15em 0.4em",
              borderRadius: "6px",
              backgroundColor: "#e6ece2",
              overflowWrap: "anywhere",
            },
            "code::before": { content: "none" },
            "code::after": { content: "none" },
            pre: {
              fontSize: "0.875rem",
              lineHeight: "1.7",
              padding: "1.1rem 1.25rem",
              borderRadius: "14px",
            },
            "pre code": { overflowWrap: "normal" },
            table: {
              fontSize: "0.95rem",
              lineHeight: "1.5",
              marginTop: "0",
              marginBottom: "0",
            },
            thead: { backgroundColor: "#eef3ea" },
            "thead th, thead th:first-child, thead th:last-child": {
              padding: "0.75rem 1rem",
              fontWeight: "700",
              verticalAlign: "bottom",
            },
            "tbody td, tbody td:first-child, tbody td:last-child": {
              padding: "0.75rem 1rem",
              verticalAlign: "top",
            },
          },
        },
      }),
    },
  },
  plugins: [require("@tailwindcss/typography")],
};

export default config;
