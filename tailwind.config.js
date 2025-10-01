/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#006666",
        secondary: "#00A86B",
        accent: "#F5F5F5",
      },
    },
  },
  plugins: [],
};
