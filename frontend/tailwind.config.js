// /** @type {import('tailwindcss').Config} */
// export default {
//   content: [
//     "./index.html",
//     "./src/**/*.{js,jsx}"
//   ],
//   theme: {
//     extend: {},
//   },
//   plugins: [],
// }











/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        /* ===== Core Foundation ===== */
        base: "#060B1A",        // main background
        surface: "#0E1628",     // cards
        surfaceLight: "#141C2F",

        /* ===== Primary Brand ===== */
        primary: "#00E5FF",     // electric cyan
        primarySoft: "#22D3EE",

        /* ===== Intelligence Accent ===== */
        secondary: "#4F46E5",   // indigo
        violet: "#A78BFA",

        /* ===== Text ===== */
        textPrimary: "#E5E7EB",
        textMuted: "#94A3B8",

        /* ===== Status ===== */
        success: "#10B981",
        warning: "#F59E0B",
        danger: "#EF4444",
      },

      backgroundImage: {
        'gradient-ai': "linear-gradient(to right, #00E5FF, #4F46E5)",
      },

      boxShadow: {
        glow: "0 0 40px rgba(0,229,255,0.15)",
      },
    },
  },
  plugins: [],
};

