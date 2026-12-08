// A tiny syntax highlighter for the code windows (TS/JS, Python, JSON, bash, SQL).
// Good enough for short snippets; no dependency.

export type TokenType = "keyword" | "string" | "number" | "comment" | "prop" | "punct" | "fn" | "plain";
export type Token = { t: TokenType; v: string };

const KEYWORDS = new Set(
  (
    "const let var function return if else for while of in new class extends import from export default async await type interface " +
    "true false null undefined def lambda None True False and or not with as yield try except finally raise pass elif is " +
    "SELECT FROM WHERE JOIN ON GROUP BY ORDER LIMIT DESC ASC AS SUM COUNT AND OR INSERT INTO VALUES UPDATE SET " +
    "echo cd npm npx git pip python export"
  ).split(" "),
);

const RE =
  /(\/\/[^\n]*|#(?![{\w-]*:)[^\n]*|--[^\n]*)|("(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|`(?:\\.|[^`\\])*`)|(\b\d+(?:\.\d+)?\b)|([A-Za-z_$][\w$]*)(?=\s*:(?!:))|([A-Za-z_$][\w$]*)(?=\s*\()|([A-Za-z_$][\w$]*)|([{}[\]();,.=<>+\-*/:|&!?])|(\s+)|(.)/g;

export function tokenize(code: string, lang = "ts"): Token[] {
  const out: Token[] = [];
  const hashComments = lang === "py" || lang === "python" || lang === "bash" || lang === "sh";
  const dashComments = lang === "sql";
  let m: RegExpExecArray | null;
  RE.lastIndex = 0;
  while ((m = RE.exec(code))) {
    const [all, comment, str, num, prop, fn, word, punct] = m;
    if (comment) {
      const isHash = comment.startsWith("#");
      const isDash = comment.startsWith("--");
      if ((isHash && !hashComments) || (isDash && !dashComments)) {
        // not a comment in this language: re-scan as plain characters
        out.push({ t: isHash || isDash ? "punct" : "plain", v: comment[0] });
        RE.lastIndex = m.index + 1;
        continue;
      }
      out.push({ t: "comment", v: comment });
    } else if (str) out.push({ t: lang === "json" && /^\s*:/.test(code.slice(m.index + str.length)) ? "prop" : "string", v: str });
    else if (num) out.push({ t: "number", v: num });
    else if (prop) out.push({ t: KEYWORDS.has(prop) ? "keyword" : "prop", v: prop });
    else if (fn) out.push({ t: KEYWORDS.has(fn) ? "keyword" : "fn", v: fn });
    else if (word) out.push({ t: KEYWORDS.has(word) ? "keyword" : "plain", v: word });
    else if (punct) out.push({ t: "punct", v: punct });
    else out.push({ t: "plain", v: all });
  }
  return out;
}

export const tokenClass: Record<TokenType, string> = {
  keyword: "text-syn-keyword",
  string: "text-syn-string",
  number: "text-syn-number",
  comment: "text-syn-comment italic",
  prop: "text-syn-prop",
  fn: "text-syn-prop",
  punct: "text-syn-punct",
  plain: "text-text",
};
