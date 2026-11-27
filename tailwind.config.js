/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        forest: {
          DEFAULT: '#174C35',
          dark: '#0f3323',
          light: '#236e4f',
        },
        leaf: {
          DEFAULT: '#5B9B59',
          dark: '#487c47',
          light: '#72b670',
        },
        sage: {
          DEFAULT: '#E6F1E5',
          light: '#f2f8f1',
          dark: '#cce2cb',
        },
        cream: {
          DEFAULT: '#FAF9F3',
          dark: '#eceae0',
        },
        bark: {
          DEFAULT: '#26352C',
          muted: '#52665b',
        }
      },
      fontFamily: {
        sans: ['Plus Jakarta Sans', 'Inter', 'system-ui', 'sans-serif'],
        serif: ['Lora', 'Georgia', 'serif'],
      },
      boxShadow: {
        'soft': '0 4px 20px -2px rgba(23, 76, 53, 0.06), 0 2px 6px -1px rgba(23, 76, 53, 0.04)',
        'soft-lg': '0 10px 30px -4px rgba(23, 76, 53, 0.1), 0 4px 10px -2px rgba(23, 76, 53, 0.05)',
      }
    },
  },
  plugins: [],
}
