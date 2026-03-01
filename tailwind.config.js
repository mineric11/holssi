/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        holssi: {
          pink: "#f8a8c9",
          soft: "#ffe9f1",
          beige: "#f7f0ea",
          gray: "#f5f5f7",
          text: "#3b3134"
        }
      },
      boxShadow: {
        soft: "0 10px 30px rgba(248, 168, 201, 0.18)"
      },
      fontFamily: {
        sans: ["Pretendard Variable", "system-ui", "sans-serif"]
      },
      borderRadius: {
        xl: "1rem",
        "2xl": "1.25rem"
      }
    }
  },
  plugins: []
};

