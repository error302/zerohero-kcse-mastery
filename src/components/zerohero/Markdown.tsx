// Minimal markdown renderer — supports **bold**, *italic*, `code`, line breaks,
// bullet lists (• or - or 1.), and code blocks. No external deps.
import React from "react";

export function Markdown({ text, className = "" }: { text: string; className?: string }) {
  const lines = text.split("\n");
  const blocks: React.ReactNode[] = [];
  let i = 0;
  let key = 0;

  while (i < lines.length) {
    const line = lines[i];

    // Code block
    if (line.startsWith("```")) {
      const buf: string[] = [];
      i++;
      while (i < lines.length && !lines[i].startsWith("```")) {
        buf.push(lines[i]);
        i++;
      }
      i++; // skip closing ```
      blocks.push(
        <pre key={key++} className="my-2 overflow-x-auto rounded-md bg-slate-900 text-slate-50 p-3 text-sm">
          <code>{buf.join("\n")}</code>
        </pre>
      );
      continue;
    }

    // Bulleted list block
    if (/^[•\-*]\s+/.test(line)) {
      const items: string[] = [];
      while (i < lines.length && /^[•\-*]\s+/.test(lines[i])) {
        items.push(lines[i].replace(/^[•\-*]\s+/, ""));
        i++;
      }
      blocks.push(
        <ul key={key++} className="my-2 list-disc pl-6 space-y-1">
          {items.map((it, idx) => (
            <li key={idx}><InlineMd text={it} /></li>
          ))}
        </ul>
      );
      continue;
    }

    // Numbered list block
    if (/^\d+\.\s+/.test(line)) {
      const items: string[] = [];
      while (i < lines.length && /^\d+\.\s+/.test(lines[i])) {
        items.push(lines[i].replace(/^\d+\.\s+/, ""));
        i++;
      }
      blocks.push(
        <ol key={key++} className="my-2 list-decimal pl-6 space-y-1">
          {items.map((it, idx) => (
            <li key={idx}><InlineMd text={it} /></li>
          ))}
        </ol>
      );
      continue;
    }

    // Empty line — paragraph break
    if (line.trim() === "") {
      i++;
      continue;
    }

    // Plain paragraph (collect consecutive non-empty, non-list, non-code lines)
    const para: string[] = [];
    while (
      i < lines.length &&
      lines[i].trim() !== "" &&
      !lines[i].startsWith("```") &&
      !/^[•\-*]\s+/.test(lines[i]) &&
      !/^\d+\.\s+/.test(lines[i])
    ) {
      para.push(lines[i]);
      i++;
    }
    blocks.push(
      <p key={key++} className="my-2 leading-relaxed">
        <InlineMd text={para.join(" ")} />
      </p>
    );
  }

  return <div className={className}>{blocks}</div>;
}

function InlineMd({ text }: { text: string }) {
  // Tokenise for **bold**, *italic*, `code`
  const parts: React.ReactNode[] = [];
  const regex = /(\*\*[^*]+\*\*|\*[^*]+\*|`[^`]+`)/g;
  let lastIdx = 0;
  let match: RegExpExecArray | null;
  let k = 0;
  while ((match = regex.exec(text)) !== null) {
    if (match.index > lastIdx) parts.push(text.slice(lastIdx, match.index));
    const tok = match[0];
    if (tok.startsWith("**")) {
      parts.push(<strong key={k++}>{tok.slice(2, -2)}</strong>);
    } else if (tok.startsWith("`")) {
      parts.push(
        <code key={k++} className="rounded bg-slate-100 px-1 py-0.5 text-sm">
          {tok.slice(1, -1)}
        </code>
      );
    } else {
      parts.push(<em key={k++}>{tok.slice(1, -1)}</em>);
    }
    lastIdx = match.index + tok.length;
  }
  if (lastIdx < text.length) parts.push(text.slice(lastIdx));
  return <>{parts}</>;
}
