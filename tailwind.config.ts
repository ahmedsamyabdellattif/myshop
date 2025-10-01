import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/app/**/*.{ts,tsx}",
    "./src/components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: "#0f766e", // لون أساسي
        },
        petrol: "#0d3b66", // لون إضافي
        secondary: "#00A86B", // أخضر
        accent: "#F5F5F5", // فاتح للخلفية
      },
    },
  },
  plugins: [],
};

export default config;
