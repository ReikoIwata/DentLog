import js from "@eslint/js";
import next from "eslint-config-next";

const config = [
  js.configs.recommended,
  ...next,
  {
    rules: {
      "@next/next/no-html-link-for-pages": "off",
    },
  },
];

export default [
  {
    languageOptions: {
      globals: {
        React: "readonly",
      },
    },
  },
];

