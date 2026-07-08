import PDFDocument from "pdfkit";
import { marked } from "marked";
import fs from "fs";
import path from "path";

const DIR = "docs/investor";
const files = [
  ["EXECUTIVE_SUMMARY.md", "Secret-Bible-Executive-Summary.pdf"],
  ["FINANCIAL_PROJECTIONS.md", "Secret-Bible-Financial-Projections.pdf"],
  ["TERM_SHEET.md", "Secret-Bible-Term-Sheet.pdf"],
  ["PENDING_LITIGATION.md", "Secret-Bible-Pending-Litigation.pdf"],
];

const M = 54; // margin

function clean(t) {
  return t
    .replace(/\*\*(.*?)\*\*/g, "$1")
    .replace(/\*(.*?)\*/g, "$1")
    .replace(/`(.*?)`/g, "$1")
    .replace(/\[(.*?)\]\((.*?)\)/g, "$1")
    .replace(/&nbsp;/g, " ")
    .replace(/[✅❌♾️💬🔍📖💡📝—]/g, (c) => (c === "—" ? "-" : c === "✅" ? "yes" : c === "❌" ? "no" : ""))
    .trim();
}

function drawTable(doc, rows) {
  const cols = rows[0].length;
  const pageW = doc.page.width - M * 2;
  const colW = pageW / cols;
  const fontSize = cols > 6 ? 6.5 : cols > 4 ? 7.5 : 9;
  rows.forEach((row, ri) => {
    doc.font(ri === 0 ? "Helvetica-Bold" : "Helvetica").fontSize(fontSize);
    const heights = row.map((cell) => doc.heightOfString(clean(cell), { width: colW - 8 }));
    const rowH = Math.max(...heights) + 8;
    if (doc.y + rowH > doc.page.height - M) doc.addPage();
    const y = doc.y;
    row.forEach((cell, ci) => {
      const x = M + ci * colW;
      doc.rect(x, y, colW, rowH).strokeColor("#cccccc").lineWidth(0.5).stroke();
      if (ri === 0) doc.rect(x, y, colW, rowH).fillOpacity(0.06).fill("#000000").fillOpacity(1).fillColor("#000000");
      doc.fillColor("#1a1a1a").text(clean(cell), x + 4, y + 4, { width: colW - 8 });
    });
    doc.x = M;
    doc.y = y + rowH;
  });
  doc.moveDown(0.6);
}

for (const [src, out] of files) {
  const md = fs.readFileSync(path.join(DIR, src), "utf8");
  const tokens = marked.lexer(md);
  const doc = new PDFDocument({ size: "LETTER", margins: { top: M, bottom: M, left: M, right: M } });
  doc.pipe(fs.createWriteStream(path.join(DIR, out)));

  for (const t of tokens) {
    if (doc.y > doc.page.height - M - 40 && t.type !== "space") doc.moveDown(0);
    switch (t.type) {
      case "heading": {
        const sizes = { 1: 19, 2: 14.5, 3: 12, 4: 11 };
        if (doc.y > doc.page.height - 140) doc.addPage();
        doc.moveDown(t.depth === 1 ? 0 : 0.6);
        doc.font("Helvetica-Bold").fontSize(sizes[t.depth] || 11).fillColor("#0f2740").text(clean(t.text));
        doc.moveDown(0.35);
        break;
      }
      case "paragraph":
        doc.font("Helvetica").fontSize(9.5).fillColor("#1a1a1a").text(clean(t.text), { lineGap: 2 });
        doc.moveDown(0.5);
        break;
      case "list":
        for (const item of t.items) {
          doc.font("Helvetica").fontSize(9.5).fillColor("#1a1a1a").text("•  " + clean(item.text), { indent: 10, lineGap: 2 });
        }
        doc.moveDown(0.5);
        break;
      case "table": {
        const rows = [t.header.map((h) => h.text), ...t.rows.map((r) => r.map((c) => c.text))];
        drawTable(doc, rows);
        break;
      }
      case "hr":
        doc.moveDown(0.2);
        doc.moveTo(M, doc.y).lineTo(doc.page.width - M, doc.y).strokeColor("#bbbbbb").lineWidth(0.7).stroke();
        doc.moveDown(0.5);
        break;
      case "blockquote":
        doc.font("Helvetica-Oblique").fontSize(9.5).fillColor("#444444").text(clean(t.text), { indent: 14, lineGap: 2 });
        doc.moveDown(0.5);
        break;
      default:
        break;
    }
  }
  doc.end();
  console.log("Wrote", path.join(DIR, out));
}
