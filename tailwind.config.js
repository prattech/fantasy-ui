/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        beige: "#F5F5DC",       // Secondary Background
        lightGreen: "#DFF6E3",  // Primary Background
        turquoise: "#40E0D0",   // Primary Accent
        warmGolden: "#FFC107",  // Highlight CTA Button
        navy: "#001F3F"         // Text Color
      },
    },
  },
  plugins: [],
}
