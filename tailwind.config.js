// tailwind.config.ts
export default {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: "#1f7a3e",
        secondary: "#f4c430",
      },
      fontFamily: {
        modern: ["Poppins", "sans-serif"],
      },
    },
  },
  plugins: [],
};
