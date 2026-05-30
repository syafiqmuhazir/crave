/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}", // <-- Bagian ini bertugas mendeteksi class Tailwind di komponen Anda
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}