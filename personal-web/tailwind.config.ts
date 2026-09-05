import type { Config } from "tailwindcss";

const config: Config = {
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#F8F9FA", // BrightSnow
          100: "#E9ECEF", // Platinum
          200: "#DEE2E6", // AlabasterGrey
          300: "#CED4DA", // PaleSlate
          400: "#ADB5BD", // PaleSlate (darker)
          500: "#6C757D", // SlateGrey
          600: "#495057", // IronGrey
          700: "#343A40", // Gunmetal
          800: "#212529", // CarbonBlack
        },
      },
    },
  },
};

export default config;
