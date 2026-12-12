import type { Config } from "tailwindcss";
export default { content: ["./src/**/*.{ts,tsx}"], theme: { extend: { colors: { bg: "var(--bg)", fg: "var(--fg)", muted: "var(--muted)", card: "var(--card)", line: "var(--line)", accent: "var(--accent)" } } }, plugins: [] } satisfies Config;
