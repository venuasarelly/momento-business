const colors = require("./styles/theme/colors");

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx,ts,tsx}",
    "./components/**/*.{js,jsx,ts,tsx}",
    "./styles/**/*.{js,jsx,ts,tsx}",
  ],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors,
      fontFamily: {
        assistantBold: ["Assistant-Bold", "Ariel"],
        assistantExtraBold: ["Assistant-ExtraBold", "Ariel"],
        assistantExtraLight: ["Assistant-ExtraLight", "Ariel"],
        assistantLight: ["Assistant-Light", "Ariel"],
        assistantMedium: ["Assistant-Medium", "Ariel"],
        assistant: ["Assistant-Regular", "Ariel"],
        assistantSemiBold: ["Assistant-SemiBold", "Ariel"],
      },
      fontSize: {
        xs: "12px",
        sm: "14px",
        base: "16px",
        lg: "18px",
        xl: "20px",
        "2xl": "24px",
        xxxl: "40px",
      },
    },
  },
  plugins: [],
};
