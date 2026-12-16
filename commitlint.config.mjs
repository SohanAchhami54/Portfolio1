// Commit message rules, enforced by the husky commit-msg hook.
//
// A message is one line under 100 characters, in Conventional Commits form:
//
//   type(scope): subject        e.g.  refactor(hero): extract rotating line
//
// Everything is lowercase letters and digits, joined by single spaces. The only symbols
// allowed are the colon after the type, plus comma, semicolon and hyphen inside the
// subject (and hyphen inside the scope). The subject ends on a letter or digit. No body or
// footer.
//
// Merge and revert messages written by git itself ("Merge branch ...", 'Revert "..."') are
// skipped by commitlint's default ignores, so `git merge` and `git revert` keep working.

/** type, optional (scope), ": ", then words of [a-z0-9,;-] that start with a letter or digit. */
const HEADER_PATTERN =
  /^[a-z]+(\([a-z0-9]+(-[a-z0-9]+)*\))?: (?=.*[a-z0-9]$)[a-z0-9][a-z0-9,;-]*( [a-z0-9][a-z0-9,;-]*)*$/;

const config = {
  extends: ["@commitlint/config-conventional"],
  plugins: [
    {
      rules: {
        "header-charset": ({ header }) => [
          HEADER_PATTERN.test(header ?? ""),
          "use only lowercase letters, digits and single spaces, plus the colon after the type and " +
            "comma, semicolon or hyphen in the subject, ending on a letter or digit, " +
            'e.g. "fix(contact): correct email link"',
        ],
      },
    },
  ],
  rules: {
    "header-max-length": [2, "always", 99],
    "header-charset": [2, "always"],
    "subject-case": [2, "always", "lower-case"],
    "body-empty": [2, "always"],
    "footer-empty": [2, "always"],
  },
};

export default config;
