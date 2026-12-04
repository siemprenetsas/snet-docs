import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  {
    // Las páginas se piden solo al hacer clic: ningún enlace precarga guías.
    // Todo enlace interno pasa por components/no-prefetch-link.tsx.
    rules: {
      "no-restricted-imports": ["error", {
        paths: [{
          name: "next/link",
          message: "Use '@/components/no-prefetch-link': next/link precarga páginas y multiplica las peticiones.",
        }],
      }],
    },
  },
  {
    files: ["components/no-prefetch-link.tsx"],
    rules: { "no-restricted-imports": "off" },
  },
  globalIgnores([
    ".next/**",
    ".source/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
  ]),
]);

export default eslintConfig;

