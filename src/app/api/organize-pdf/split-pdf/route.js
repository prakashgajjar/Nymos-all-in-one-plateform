import { PDFDocument } from "pdf-lib";
import JSZip from "jszip";
import { NextResponse } from "next/server";

export const runtime = "nodejs";

export async function POST(req) {
  try {
    const formData = await req.formData();
    const file = formData.get("file");
    const range = formData.get("range"); // e.g., "3-5"

    if (!file || !range) {
      return NextResponse.json({ error: "File or range missing." }, { status: 400 });
    }

    // Parse range string
    const match = range.match(/^(\d+)-(\d+)$/);
    if (!match) {
      return NextResponse.json({ error: "Invalid range format. Use X-Y." }, { status: 400 });
    }

    const startPage = parseInt(match[1], 10);
    const endPage = parseInt(match[2], 10);

    const arrayBuffer = await file.arrayBuffer();
    const pdfDoc = await PDFDocument.load(arrayBuffer);
    const totalPages = pdfDoc.getPageCount();

    if (startPage < 1 || endPage > totalPages || startPage > endPage) {
      return NextResponse.json(
        { error: `Invalid range. PDF has ${totalPages} pages.` },
        { status: 400 }
      );
    }

    //  Split range pages
    const rangePdf = await PDFDocument.create();
    for (let i = startPage - 1; i < endPage; i++) {
      const [page] = await rangePdf.copyPages(pdfDoc, [i]);
      rangePdf.addPage(page);
    }
    const rangeBytes = await rangePdf.save();

    //  Remaining pages
    const remainingPdf = await PDFDocument.create();
    for (let i = 0; i < totalPages; i++) {
      if (i < startPage - 1 || i >= endPage) {
        const [page] = await remainingPdf.copyPages(pdfDoc, [i]);
        remainingPdf.addPage(page);
      }
    }
    const remainingBytes = await remainingPdf.save();

    //  Zip both files
    const zip = new JSZip();
    zip.file(`range_${startPage}-${endPage}.pdf`, rangeBytes);
    zip.file(`remaining_pages.pdf`, remainingBytes);
    const zipBuffer = await zip.generateAsync({ type: "nodebuffer" });

    return new NextResponse(zipBuffer, {
      status: 200,
      headers: {
        "Content-Type": "application/zip",
        "Content-Disposition": `attachment; filename="split_files.zip"`,
      },
    });
  } catch (error) {
    console.error("PDF Split Error:", error);
    return NextResponse.json({ error: "Failed to split PDF." }, { status: 500 });
  }
}
