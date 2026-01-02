/** @type {import('"'"'tailwindcss'"'"').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        surface: "var(--color-surface)",
        "surface-2": "var(--color-surface-2)",
        accent: "var(--color-accent)",
        muted: "var(--color-muted)",
        text: "var(--color-text)",
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "-apple-system", "sans-serif"],
      },
    },
  },
  plugins: [],
};
