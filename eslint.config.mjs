import { readdirSync } from "node:fs";
import { fileURLToPath } from "node:url";

import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const TS_FILES = ["**/*.ts", "**/*.tsx"];

// One folder per page section under components/modules. Read from disk so a new module is
// covered by the "no importing another module" rule without touching this file.
const MODULES = readdirSync(fileURLToPath(new URL("./src/components/modules", import.meta.url)), {
  withFileTypes: true,
})
  .filter((entry) => entry.isDirectory())
  .map((entry) => entry.name);

// A later `no-restricted-imports` block REPLACES an earlier one for the files it matches (flat
// config does not merge rule options), so every layer block below must repeat this pattern.
const NO_PARENT_IMPORTS = {
  group: ["../*"],
  message: "Import through the @/ alias, not a parent-relative path. Same-folder ./ imports are fine.",
};

/** Restrict imports for a set of files. The parent-relative ban always applies. */
const restrictImports = (files, patterns = []) => ({
  files,
  rules: { "no-restricted-imports": ["error", { patterns: [NO_PARENT_IMPORTS, ...patterns] }] },
});

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  {
    files: TS_FILES,
    rules: {
      // No `any`, and no eslint-disable to get around it. Use `unknown` and narrow, generics,
      // or a type inferred from the data.
      "@typescript-eslint/no-explicit-any": "error",
      "@typescript-eslint/consistent-type-imports": [
        "error",
        { prefer: "type-imports", fixStyle: "separate-type-imports" },
      ],
      // "never" bans `as Type` and `<Type>value`; `as const` stays allowed. Narrow with type guards.
      "@typescript-eslint/consistent-type-assertions": ["error", { assertionStyle: "never" }],
      "@typescript-eslint/no-non-null-assertion": "error",
      // `const { as, ...rest } = props` is how a prop is kept off a DOM element.
      "@typescript-eslint/no-unused-vars": ["warn", { ignoreRestSiblings: true }],

      // builtin, then packages, then the @/ alias, then ./ siblings, alphabetized, with a blank line
      // between groups. An `import type` sits next to the other imports from the same module.
      // Fix with `make lint-fix`.
      "import/order": [
        "error",
        {
          groups: ["builtin", "external", "internal", ["parent", "sibling", "index"]],
          pathGroups: [{ pattern: "@/**", group: "internal" }],
          pathGroupsExcludedImportTypes: ["builtin"],
          "newlines-between": "always",
          alphabetize: { order: "asc", caseInsensitive: true },
        },
      ],
    },
  },

  // Layer boundaries. See "Component layers" in CLAUDE.md.
  restrictImports(TS_FILES),
  restrictImports(
    ["src/components/ui/**/*.{ts,tsx}"],
    [
      {
        group: ["@/components/shared/**", "@/components/modules/**"],
        message: "ui/ primitives import nothing from shared/ or modules/.",
      },
      { group: ["@/content/**"], message: "ui/ primitives take all content through props." },
      { group: ["@/hooks/**"], message: "ui/ primitives do not depend on app hooks." },
    ],
  ),
  restrictImports(
    ["src/components/shared/**/*.{ts,tsx}"],
    [
      {
        group: ["@/components/modules/**"],
        message: "shared/ cannot import a module. Move the shared piece out of the module instead.",
      },
      {
        group: ["@/content/**", "!@/content/site", "!@/content/sections"],
        message: "shared/ takes content through props. Only content/site and content/sections are allowed.",
      },
    ],
  ),
  ...MODULES.map((name) =>
    restrictImports(
      [`src/components/modules/${name}/**/*.{ts,tsx}`],
      [
        {
          group: [
            "@/components/modules/**",
            `!@/components/modules/${name}`,
            `!@/components/modules/${name}/**`,
          ],
          message: `modules/${name} cannot import another module. If two modules need it, move it to components/shared/.`,
        },
      ],
    ),
  ),
  restrictImports(
    [
      "src/lib/**/*.{ts,tsx}",
      "src/hooks/**/*.{ts,tsx}",
      "src/content/**/*.{ts,tsx}",
      "src/types/**/*.{ts,tsx}",
    ],
    [{ group: ["@/components/**"], message: "lib, hooks, content and types never import components." }],
  ),

  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
  ]),
]);

export default eslintConfig;
