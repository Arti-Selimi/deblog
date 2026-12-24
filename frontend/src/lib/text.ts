import type { Citation } from "./types";

export interface ContentBlock {
  index: number;
  type: "paragraph" | "blockquote" | "heading";
  text: string;
}

export function parseContentBlocks(content: string): ContentBlock[] {
  return content
    .split(/\n\s*\n/)
    .map((raw) => raw.trim())
    .filter(Boolean)
    .map((raw, index) => {
      if (raw.startsWith("## ")) {
        return { index, type: "heading" as const, text: raw.slice(3).trim() };
      }
      if (raw.startsWith("# ")) {
        return { index, type: "heading" as const, text: raw.slice(2).trim() };
      }
      if (raw.startsWith("> ")) {
        return { index, type: "blockquote" as const, text: raw.slice(2).trim() };
      }
      return { index, type: "paragraph" as const, text: raw };
    });
}

export interface TextSegment {
  text: string;
  citationIds: string[];
}

interface CitationRange {
  id: string;
  start: number;
  end: number;
}

export function segmentBlockWithCitations(
  blockText: string,
  blockIndex: number,
  citations: Citation[],
): TextSegment[] {
  const ranges: CitationRange[] = [];

  for (const citation of citations) {
    if (!citation.text) continue;
    if (
      citation.paragraphIndex === blockIndex &&
      citation.startOffset !== null &&
      citation.endOffset !== null &&
      citation.startOffset >= 0 &&
      citation.endOffset > citation.startOffset &&
      citation.endOffset <= blockText.length
    ) {
      ranges.push({
        id: citation.id,
        start: citation.startOffset,
        end: citation.endOffset,
      });
      continue;
    }

    if (citation.paragraphIndex === null || citation.paragraphIndex === blockIndex) {
      const idx = blockText.indexOf(citation.text);
      if (idx !== -1) {
        ranges.push({
          id: citation.id,
          start: idx,
          end: idx + citation.text.length,
        });
      }
    }
  }

  if (ranges.length === 0) {
    return [{ text: blockText, citationIds: [] }];
  }

  const points = new Set<number>([0, blockText.length]);
  for (const r of ranges) {
    points.add(r.start);
    points.add(r.end);
  }
  const sortedPoints = Array.from(points).sort((a, b) => a - b);

  const segments: TextSegment[] = [];
  for (let i = 0; i < sortedPoints.length - 1; i++) {
    const start = sortedPoints[i] ?? 0;
    const end = sortedPoints[i + 1] ?? 0;
    if (end <= start) continue;

    const covering = ranges
      .filter((r) => r.start <= start && r.end >= end)
      .map((r) => r.id);

    segments.push({
      text: blockText.slice(start, end),
      citationIds: Array.from(new Set(covering)),
    });
  }

  return segments;
}

export function formatShortDate(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return "";
  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

export function getInitials(name?: string | null): string {
  if (!name) return "?";
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "?";
  if (parts.length === 1) return (parts[0]?.[0] ?? "?").toUpperCase();
  return `${parts[0]?.[0] ?? ""}${parts[parts.length - 1]?.[0] ?? ""}`.toUpperCase();
}
