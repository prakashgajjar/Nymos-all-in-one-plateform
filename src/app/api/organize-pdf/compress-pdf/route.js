import { NextResponse } from "next/server";
import { exec } from "child_process";
import fs from "fs";
import path from "path";

export const runtime = "nodejs";

export async function POST(req) {
  const formData = await req.formData();
  const file = formData.get("file");

  if (!file) {
    return NextResponse.json({ error: "No PDF uploaded" }, { status: 400 });
  }

  const arrayBuffer = await file.arrayBuffer();
  const tempInput = path.join(process.cwd(), "temp_input.pdf");
  const tempOutput = path.join(process.cwd(), "temp_output.pdf");

  // Save file temporarily
  fs.writeFileSync(tempInput, Buffer.from(arrayBuffer));

  return new Promise((resolve) => {
    // Compress using Ghostscript
    exec(
      `gs -sDEVICE=pdfwrite -dCompatibilityLevel=1.4 -dPDFSETTINGS=/ebook -dNOPAUSE -dQUIET -dBATCH -sOutputFile=${tempOutput} ${tempInput}`,
      (err) => {
        if (err) {
          console.error(err);
          return resolve(
            NextResponse.json({ error: "Compression failed" }, { status: 500 })
          );
        }

        const compressedPdf = fs.readFileSync(tempOutput);

        // Cleanup
        fs.unlinkSync(tempInput);
        fs.unlinkSync(tempOutput);

        return resolve(
          new NextResponse(compressedPdf, {
            status: 200,
            headers: {
              "Content-Type": "application/pdf",
              "Content-Disposition": `attachment; filename="compressed.pdf"`,
            },
          })
        );
      }
    );
  });
}
