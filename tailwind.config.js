/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/components/**/*.{ts,tsx}", "./src/content/**/*.{ts,tsx}", "./src/app/**/*.{ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        serif: ["Times", "Times New Roman", "serif"],
      },
      colors: {
        link: "#0000ee",
        grey: "#666666",
      },
    },
  },
}
