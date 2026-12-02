import html from "eslint-plugin-html";
import globals from "globals";

export default [
  {
    files: ["**/*.html"],
    plugins: { html },
    languageOptions: {
      ecmaVersion: 2022,
      sourceType: "script",
      globals: {
        ...globals.browser,
        pendo: "readonly",
        claude: "readonly",
      },
    },
    rules: {
      "no-undef": "error",
      "no-unused-vars": ["warn", { caughtErrors: "none" }],
      "no-redeclare": "warn",
      "no-dupe-keys": "error",
      "no-unreachable": "error",
      "no-cond-assign": "error",
    },
  },
];
