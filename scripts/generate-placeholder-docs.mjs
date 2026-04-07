import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outputDirectory = join(process.cwd(), "public", "documents");

const documents = [
  {
    filename: "avery-thompson-resume.pdf",
    title: "Avery Thompson Resume",
    lines: [
      "Placeholder resume for a mechatronics engineering and CS student.",
      "Update this file with your real education, experience, and project highlights.",
      "Suggested sections: education, internships, technical skills, projects, leadership.",
      "This PDF exists so the portfolio template includes working document links out of the box.",
    ],
  },
  {
    filename: "technical-portfolio.pdf",
    title: "Technical Portfolio Packet",
    lines: [
      "Sample packet for internship and recruiting conversations.",
      "Use this document for visuals, project summaries, CAD screenshots, and architecture diagrams.",
      "A short portfolio PDF is useful when a recruiter wants more context than a one-page resume can provide.",
      "Replace the placeholder text with your own project images, metrics, and results.",
    ],
  },
  {
    filename: "control-systems-case-study.pdf",
    title: "Controls Case Study",
    lines: [
      "Example case study document for a controls or embedded project.",
      "Recommended structure: problem, constraints, architecture, testing approach, results, and lessons learned.",
      "This file demonstrates local PDF support for project cards and supporting documents.",
      "Swap in your own case study once you have a real project writeup ready.",
    ],
  },
];

function escapePdfText(text) {
  return text
    .replaceAll("\\", "\\\\")
    .replaceAll("(", "\\(")
    .replaceAll(")", "\\)");
}

function buildPdf(title, lines) {
  const commands = [
    "BT",
    "/F1 20 Tf",
    "72 740 Td",
    `(${escapePdfText(title)}) Tj`,
    "/F1 11 Tf",
    "0 -30 Td",
    ...lines.flatMap((line, index) =>
      index === 0
        ? [`(${escapePdfText(line)}) Tj`]
        : ["0 -18 Td", `(${escapePdfText(line)}) Tj`],
    ),
    "ET",
  ].join("\n");

  const objects = [
    "<< /Type /Catalog /Pages 2 0 R >>",
    "<< /Type /Pages /Kids [3 0 R] /Count 1 >>",
    "<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Resources << /Font << /F1 4 0 R >> >> /Contents 5 0 R >>",
    "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>",
    `<< /Length ${Buffer.byteLength(commands, "utf8")} >>\nstream\n${commands}\nendstream`,
  ];

  let pdf = "%PDF-1.4\n";
  const offsets = [0];

  objects.forEach((object, index) => {
    offsets.push(Buffer.byteLength(pdf, "utf8"));
    pdf += `${index + 1} 0 obj\n${object}\nendobj\n`;
  });

  const startXref = Buffer.byteLength(pdf, "utf8");

  pdf += `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n`;
  offsets.slice(1).forEach((offset) => {
    pdf += `${String(offset).padStart(10, "0")} 00000 n \n`;
  });
  pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${startXref}\n%%EOF\n`;

  return pdf;
}

mkdirSync(outputDirectory, { recursive: true });

for (const document of documents) {
  const filePath = join(outputDirectory, document.filename);
  writeFileSync(filePath, buildPdf(document.title, document.lines), "binary");
}

console.log(`Generated ${documents.length} placeholder PDF documents.`);
