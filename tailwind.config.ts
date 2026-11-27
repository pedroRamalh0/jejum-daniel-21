import type { Config } from "tailwindcss";

export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        papel: "#F6F0E6",
        "papel-2": "#EDE3D2",
        linha: "#DCCDB4",
        tinta: "#1F2A24",
        "tinta-2": "#5E5648",
        oliva: "#33482F",
        terra: "#B4532A",
        "terra-escuro": "#953F1C",
        trigo: "#E9C77B",
      },
      fontFamily: {
        titulo: ['"Fraunces"', "Georgia", "serif"],
        texto: ['"DM Sans"', "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
} satisfies Config;
