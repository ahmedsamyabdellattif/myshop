<<<<<<< HEAD
import type { Config } from 'tailwindcss'
export default {
content: ["./src/app/**/*.{ts,tsx}", "./src/components/**/*.{ts,tsx}"],
theme: {
extend: {
colors: {
primary: {
DEFAULT: '#0f766e',
},
petrol: '#0d3b66'
}
}
},
plugins: [],
} as Config
=======
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#006666", // أزرق بترولي
        secondary: "#00A86B", // أخضر
        accent: "#F5F5F5",   // فاتح (خلفية)
      },
    },
  },
  plugins: [],
};
>>>>>>> a9c00fe (first commit)
