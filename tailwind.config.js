/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        mermaid: ["Mermaid", "sans-serif"],
      },
      animation: {
        'fade-in': 'fadeIn 2s ease-in-out',
        'slide-down': 'slideDown 0.25s ease-out',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideDown: {
          '0%': { opacity: '0', transform: 'translateY(-8px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      borderBottom: {
        "1": "1px",
      },
      width: {
        "400": "400px",
        "500": "500px",
        "600": "600px",
      },
      height: {
        "400": "400px",
        "500": "500px",
        "600": "600px",
        "700": "700px",
        "800": "800px",
        "900": "900px",
        "1000": "1000px",
      },
      maxWidth: {
        "400": "400px",
        "500": "500px",
      },
      maxHeight: {
        "400": "400px",
        "500": "500px",
      },
      colors:{
        gray:{
          "750":"#565656",
          "850":"#22333b",
          "1050":"#403D39",
          "1150":"#1a1814",
          "2000":"#0c0b09"
        },
        brown:{

        },
        orange:{
          "1050":"#cda45e"
        },
        white:{
          DEFAULT: '#ffffff',
          "1000":"#CCC5B9",
          "1050":"#FFFCF2"
        }

      }
    },
  },
  plugins: [],
}