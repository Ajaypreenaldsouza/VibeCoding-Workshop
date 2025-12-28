/**
 * Language detection utility based on code patterns
 * Order matters - more specific patterns should be checked first
 */

export function detectLanguage(code: string): string {
  if (!code || code.trim().length === 0) return ""

  const trimmed = code.trim()
  const firstLine = trimmed.split("\n")[0]

  // HTML patterns - check first as it's very specific
  if (/<html|<!DOCTYPE\s+html|<div|<span|<p\s|class=|id=/.test(trimmed)) {
    return "HTML"
  }

  // CSS patterns - check before JavaScript as it has specific syntax
  if (/\{[^}]*:\s*[^}]+;\s*\}|@media|@keyframes|\.\w+\s*\{|#\w+\s*\{/.test(trimmed) && !trimmed.includes("function") && !trimmed.includes("const")) {
    return "CSS"
  }

  // JSON patterns - very specific structure
  if (/^\s*[\{\[]/.test(trimmed) && /[\}\]]\s*$/.test(trimmed) && /"[\w]+"\s*:/.test(trimmed) && !trimmed.includes("function")) {
    return "JSON"
  }

  // SQL patterns - very specific keywords
  if (
    /SELECT\s+.*FROM|INSERT\s+INTO|UPDATE\s+\w+\s+SET|DELETE\s+FROM|CREATE\s+TABLE|ALTER\s+TABLE/i.test(trimmed) ||
    (/WHERE\s+.*=|JOIN\s+\w+|GROUP\s+BY|ORDER\s+BY/i.test(trimmed) && !trimmed.includes("function"))
  ) {
    return "SQL"
  }

  // Bash/Shell patterns - check for shebang first
  if (
    /^#!\/bin\/(bash|sh)/.test(trimmed) ||
    (/\$\{|\$\(|if\s+\[|then\s+|fi\s*$|#!/.test(trimmed) && /echo\s+.*\$|export\s+\w+=/.test(trimmed))
  ) {
    return "Bash"
  }

  // PHP patterns - very specific
  if (/<\?php|<\?=|echo\s+\$|function\s+\w+\s*\(.*\)\s*\{/.test(trimmed)) {
    return "PHP"
  }

  // Python patterns - check before JavaScript (def is very specific)
  if (
    /def\s+\w+\s*\(/.test(trimmed) ||
    /from\s+\w+\s+import|import\s+\w+$/.test(firstLine) ||
    (/print\s*\(|if\s+__name__/.test(trimmed) && !trimmed.includes("function") && !trimmed.includes("{"))
  ) {
    return "Python"
  }

  // Ruby patterns - def without parentheses
  if (/def\s+\w+\s*$|def\s+\w+\s*[^\(]/.test(trimmed) || (/end\s*$|puts\s+|require\s+['"]/.test(trimmed) && !trimmed.includes("function") && !trimmed.includes("("))) {
    return "Ruby"
  }

  // Rust patterns - very specific syntax
  if (
    /fn\s+\w+\s*\(|let\s+(mut\s+)?\w+:|use\s+\w+::|pub\s+fn|struct\s+\w+|impl\s+\w+/.test(trimmed) ||
    /println!\s*\(|vec!\[|Option<|Result<|unwrap\(\)/.test(trimmed)
  ) {
    return "Rust"
  }

  // Go patterns - very specific
  if (
    /package\s+\w+|func\s+\w+\s*\(/.test(trimmed) ||
    /import\s*\(/.test(trimmed) ||
    /fmt\.Print|os\.|http\.|:=/.test(trimmed)
  ) {
    return "Go"
  }

  // Java patterns - very specific
  if (
    /public\s+(static\s+)?(void|int|String|class)\s+|System\.out\.print|import\s+java\./.test(trimmed) ||
    /@Override|@Deprecated|package\s+\w+;/.test(trimmed)
  ) {
    return "Java"
  }

  // C++ patterns - check before C
  if (
    /#include\s*<|#include\s*"/.test(trimmed) &&
    (/std::|using\s+namespace\s+std|cout\s*<<|cin\s*>>|#include\s*<iostream>/.test(trimmed))
  ) {
    return "C++"
  }

  // C patterns
  if (
    /#include\s*<|#include\s*"|int\s+main\s*\(|printf\s*\(|scanf\s*\(/.test(trimmed) &&
    !/std::|using\s+namespace|cout|cin/.test(trimmed)
  ) {
    return "C"
  }

  // Swift patterns
  if (/func\s+\w+|let\s+\w+:\s*\w+|var\s+\w+:\s*\w+|import\s+Swift|import\s+Foundation/.test(trimmed)) {
    return "Swift"
  }

  // Kotlin patterns
  if (/fun\s+\w+|val\s+\w+:\s*\w+|var\s+\w+:\s*\w+|println\s*\(|import\s+kotlin/.test(trimmed)) {
    return "Kotlin"
  }

  // TypeScript patterns - check before JavaScript
  if (
    /:\s*(string|number|boolean|any|void|object|Array<|Promise<|Record<|Map<)/.test(trimmed) ||
    /interface\s+\w+|type\s+\w+\s*=|enum\s+\w+/.test(trimmed) ||
    /as\s+\w+|<[A-Z]\w+>/.test(trimmed)
  ) {
    return "TypeScript"
  }

  // JavaScript patterns - most common, check last
  if (
    /function\s+\w+|const\s+\w+\s*=\s*\(|=>\s*\{|export\s+(default\s+)?(function|const|class)/.test(trimmed) ||
    /require\(|module\.exports|import\s+.*from/.test(trimmed) ||
    /console\.(log|error|warn)/.test(trimmed)
  ) {
    return "JavaScript"
  }

  // Default to empty string if no pattern matches (let user select)
  return ""
}

