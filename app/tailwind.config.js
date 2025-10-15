/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './about.html',
    './projects.html',
    './skills.html',
    './contact.html',
    './src/**/*.{js,ts}',
  ],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        display: ['Inter', 'Poppins', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        body: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      colors: {
        base: {
          light: '#ffffff',
          dark: '#000000',
        },
      },
    },
  },
  plugins: [],
}

