/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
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
          "1150":"#252422"
        },
        orange:{
          "1050":"#EB5E28"
        },
        white:{
          "1000":"#CCC5B9",
          "1050":"#FFFCF2"
        }

      }
    },
  },
  plugins: [],
}