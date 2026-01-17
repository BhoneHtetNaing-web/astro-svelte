// tailwind.config.cjs
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx,astro,svelte,vue}",
  ],
  theme: {
    extend: {
      colors: {
        'primary': '#ff4500', // Example custom color
      },
    },
  },
  plugins: [],
};
