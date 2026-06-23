import { dirname } from "path";
import { fileURLToPath } from "url";
import { FlatCompat } from "@eslint/eslintrc";
import eslintPluginPrettier from "eslint-plugin-prettier/recommended";

const compat = new FlatCompat({
  baseDirectory: dirname(fileURLToPath(import.meta.url)),
});

const eslintConfig = [
  { ignores: [".next", "node_modules"] },
  ...compat.extends("next/core-web-vitals", "next/typescript"),
  eslintPluginPrettier,
];

export default eslintConfig;
