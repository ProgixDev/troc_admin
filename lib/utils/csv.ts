/** Quotes a cell only when it needs it — commas, quotes, or newlines. */
function csvCell(value: unknown): string {
  const str = String(value ?? "");
  return /[",\n]/.test(str) ? `"${str.replace(/"/g, '""')}"` : str;
}

/** One CSV block: a heading comment line, a header row, then the data rows. */
export interface CsvSection {
  title: string;
  columns: string[];
  rows: (string | number)[][];
}

/** Joins sections with a blank line between them — Excel/Sheets both open a
 *  multi-table CSV like this fine, each block reads as its own table. */
export function buildCsv(sections: CsvSection[]): string {
  return sections
    .map(
      (section) =>
        `# ${csvCell(section.title)}\n` +
        [section.columns, ...section.rows]
          .map((row) => row.map(csvCell).join(","))
          .join("\n"),
    )
    .join("\n\n");
}

/** Triggers a browser download — UTF-8 BOM so Excel doesn't mangle accents. */
export function downloadCsv(filename: string, csv: string) {
  const blob = new Blob(["﻿" + csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}
