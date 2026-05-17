export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        gym: {
          red: '#dc2626', // Tailwind red-600
          darkred: '#991b1b', // Tailwind red-800
          black: '#0a0a0a',
          darkgray: '#171717',
          gray: '#262626',
          white: '#ffffff',
        }
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        heading: ['Oswald', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
