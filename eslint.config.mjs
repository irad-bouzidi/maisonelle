import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

/**
 * Hardcoded-domain guard: absolute http(s) URLs may only appear in src/config.
 * Third-party hosts the app legitimately links to are allow-listed.
 */
const ALLOWED_HOSTS = [
  "wa\\.me",
  "api\\.whatsapp\\.com",
  "schema\\.org",
  "(www\\.)?instagram\\.com",
  "(www\\.)?facebook\\.com",
  "(www\\.)?tiktok\\.com",
  "www\\.w3\\.org",
].join("|");
const FORBIDDEN_URL = `/^https?:\\/\\/(?!(${ALLOWED_HOSTS})([/:?#]|$))/`;
const domainMessage =
  "Do not hardcode absolute URLs. Use absoluteUrl()/siteConfig from src/config (NEXT_PUBLIC_SITE_URL).";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  {
    files: ["src/**/*.{ts,tsx}"],
    ignores: ["src/config/**", "src/**/*.test.ts"],
    rules: {
      "no-restricted-syntax": [
        "error",
        { selector: `Literal[value=${FORBIDDEN_URL}]`, message: domainMessage },
        { selector: `TemplateElement[value.raw=${FORBIDDEN_URL}]`, message: domainMessage },
      ],
    },
  },
  globalIgnores([".next/**", "out/**", "build/**", "next-env.d.ts"]),
]);

export default eslintConfig;
