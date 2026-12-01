import type { ReactNode } from "react";

/**
 * Renders a small subset of inline markdown: `code`, **bold** and *italic*.
 * Content comes from src/content.ts only, so no HTML is ever injected.
 */
export function RichText({ text }: { text: string }) {
  const out: ReactNode[] = [];
  const re = /(`[^`]+`|\*\*[^*]+\*\*|\*[^*]+\*)/g;
  let last = 0;
  let m: RegExpExecArray | null;
  let i = 0;
  while ((m = re.exec(text))) {
    if (m.index > last) out.push(text.slice(last, m.index));
    const tok = m[0];
    if (tok.startsWith("`")) {
      out.push(
        <code
          key={i++}
          className="rounded-[2px] border border-white/10 bg-white/[0.06] px-1 py-px font-mono text-[0.86em] text-metal-50"
        >
          {tok.slice(1, -1)}
        </code>,
      );
    } else if (tok.startsWith("**")) {
      out.push(
        <strong key={i++} className="font-medium text-metal-50">
          {tok.slice(2, -2)}
        </strong>,
      );
    } else {
      out.push(
        <em key={i++} className="text-metal-50">
          {tok.slice(1, -1)}
        </em>,
      );
    }
    last = m.index + tok.length;
  }
  if (last < text.length) out.push(text.slice(last));
  return <>{out}</>;
}
