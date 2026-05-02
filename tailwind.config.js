/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{js,jsx,ts,tsx}", "./components/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        cura: {
          cream: "#FDFCFB",
          sage: "#7D9D85",
          gray: "#5A5A5A",
          soft: "#E8E6E1",
          accent: "#A3B899",
        },
      },
      fontFamily: {
        outfit: ["Outfit_400Regular"],
        "outfit-medium": ["Outfit_600SemiBold"],
        "outfit-bold": ["Outfit_700Bold"],
      },
    },
  },
  plugins: [],
};
