const security = require("eslint-plugin-security");

module.exports = [
  {
    files: ["**/*.js"],
    plugins: {
      security,
    },
    rules: {
      "security/detect-eval-with-expression": "error",
      "security/detect-non-literal-fs-filename": "warn",
      "security/detect-object-injection": "warn",
      "security/detect-possible-timing-attacks": "warn"
    }
  }
];