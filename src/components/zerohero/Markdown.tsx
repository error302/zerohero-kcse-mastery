// Minimal markdown renderer — supports **bold**, *italic*, `code`, line breaks,
// bullet lists (• or - or 1.), code blocks, and inline visual tokens:
//   ::diagram:atom::                  → inline SVG diagram
//   ::video:YouTubeID:Title::         → embedded YouTube thumbnail + link
// No external deps.
import React from "react";
import { getDiagram } from "./diagrams";

// Wrapper component. Takes the already-resolved diagram component as a prop,
// so we don't create a component during render (eslint rule).
function DiagramBlock({
  Diagram,
  numericOpts,
  fallbackId,
}: {
  Diagram: React.FC<any> | null;
  numericOpts: Record<string, unknown>;
  fallbackId: string;
}) {
  if (!Diagram) {
    return <div className="my-2 text-xs text-amber-600">⚠️ Unknown diagram: {fallbackId}</div>;
  }
  return (
    <div className="my-4 rounded-lg border border-slate-200 bg-gradient-to-br from-slate-50 to-white p-4">
      <div className="text-[10px] uppercase tracking-wider text-slate-500 mb-2">📊 Diagram</div>
      <Diagram {...numericOpts} />
    </div>
  );
}

function VideoBlock({ videoId, title }: { videoId: string; title: string }) {
  return (
    <div className="my-4 rounded-lg overflow-hidden border border-slate-200 bg-slate-50">
      <a
        href={`https://www.youtube.com/watch?v=${videoId}`}
        target="_blank"
        rel="noopener noreferrer"
        className="block group"
      >
        <div className="relative">
          <img
            src={`https://img.youtube.com/vi/${videoId}/hqdefault.jpg`}
            alt={title}
            className="w-full h-44 object-cover"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-black/30 group-hover:bg-black/40 transition flex items-center justify-center">
            <div className="size-14 rounded-full bg-red-600 grid place-items-center text-white text-2xl shadow-lg">
              ▶
            </div>
          </div>
        </div>
        <div className="p-3">
          <div className="text-[10px] uppercase tracking-wider text-slate-500 mb-0.5">🎥 Watch on YouTube</div>
          <div className="text-sm font-medium text-slate-800">{title}</div>
          <div className="text-[11px] text-slate-500 mt-1">
            Opens in new tab · uses her data when online
          </div>
        </div>
      </a>
    </div>
  );
}

export function Markdown({ text, className = "" }: { text: string; className?: string }) {
  const lines = text.split("\n");
  const blocks: React.ReactNode[] = [];
  let i = 0;
  let key = 0;

  while (i < lines.length) {
    const line = lines[i];

    // Visual token: ::diagram:id opts::
    const diagramMatch = line.trim().match(/^::diagram:([a-z-]+):?([a-z0-9\s,.-]*)::$/i);
    if (diagramMatch) {
      const id = diagramMatch[1];
      const optsStr = diagramMatch[2] || "";
      const opts: Record<string, string> = {};
      optsStr.split(/\s+/).filter(Boolean).forEach((kv) => {
        const [k, v] = kv.split("=");
        if (k && v !== undefined) opts[k] = v;
      });
      // Resolve the diagram component OUTSIDE the DiagramBlock render
      const Diagram = getDiagram(id);
      const numericOpts: Record<string, unknown> = {};
      if (opts.protons) numericOpts.protons = parseInt(opts.protons, 10);
      if (opts.neutrons) numericOpts.neutrons = parseInt(opts.neutrons, 10);
      if (opts.shells) numericOpts.shells = opts.shells.split(",").map((s) => parseInt(s, 10));
      if (opts.label) numericOpts.label = opts.label.replace(/_/g, " ");
      if (opts.electrolyte) numericOpts.electrolyte = opts.electrolyte.replace(/_/g, " ");
      blocks.push(
        <DiagramBlock key={key++} Diagram={Diagram} numericOpts={numericOpts} fallbackId={id} />
      );
      i++;
      continue;
    }

    // Visual token: ::video:YouTubeID:Title::
    const videoMatch = line.trim().match(/^::video:([A-Za-z0-9_-]{6,}):(.+):?::$/);
    if (videoMatch) {
      blocks.push(
        <VideoBlock key={key++} videoId={videoMatch[1]} title={videoMatch[2].trim()} />
      );
      i++;
      continue;
    }

    // Code block
    if (line.startsWith("```")) {
      const buf: string[] = [];
      i++;
      while (i < lines.length && !lines[i].startsWith("```")) {
        buf.push(lines[i]);
        i++;
      }
      i++;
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

    // Plain paragraph
    const para: string[] = [];
    while (
      i < lines.length &&
      lines[i].trim() !== "" &&
      !lines[i].startsWith("```") &&
      !/^[•\-*]\s+/.test(lines[i]) &&
      !/^\d+\.\s+/.test(lines[i]) &&
      !/^::(diagram|video):/.test(lines[i].trim())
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
