/**
 * A tiny, dependency-free PDF writer: one full-bleed JPEG per page.
 * That is exactly what a LinkedIn "document" carousel needs, so there is no reason to ship a PDF library.
 */
export interface PdfPage {
  jpeg: Uint8Array; // baseline JPEG bytes (canvas.toBlob('image/jpeg'))
  width: number; // pixel size of the image
  height: number;
}

const num = (n: number) => (Math.round(n * 100) / 100).toString();

export function buildPdf(pages: PdfPage[], pageWidthPt: number, pageHeightPt: number, title = ''): Blob {
  const enc = new TextEncoder();
  const chunks: Uint8Array[] = [];
  const offsets: number[] = [];
  let length = 0;

  const push = (part: string | Uint8Array) => {
    const bytes = typeof part === 'string' ? enc.encode(part) : part;
    chunks.push(bytes);
    length += bytes.length;
  };
  const open = (id: number) => {
    offsets[id] = length;
    push(`${id} 0 obj\n`);
  };

  // Object layout: 1 catalog · 2 page tree · 3 info · then 3 objects per page (page, image, content stream).
  const first = 4;
  const pageId = (i: number) => first + i * 3;
  const total = first + pages.length * 3;

  push('%PDF-1.4\n');
  push(new Uint8Array([0x25, 0xe2, 0xe3, 0xcf, 0xd3, 0x0a])); // binary marker comment

  open(1);
  push('<< /Type /Catalog /Pages 2 0 R >>\nendobj\n');

  open(2);
  push(`<< /Type /Pages /Kids [${pages.map((_, i) => `${pageId(i)} 0 R`).join(' ')}] /Count ${pages.length} >>\nendobj\n`);

  open(3);
  // Title as a UTF-16BE hex string so Arabic titles survive.
  let hex = 'FEFF';
  for (const ch of title) {
    const code = ch.codePointAt(0) ?? 32;
    if (code > 0xffff) continue;
    hex += code.toString(16).padStart(4, '0').toUpperCase();
  }
  push(`<< /Title <${hex}> /Producer (The Blind Spot - SWWC Community) >>\nendobj\n`);

  pages.forEach((p, i) => {
    const pid = pageId(i);
    const iid = pid + 1;
    const cid = pid + 2;
    open(pid);
    push(
      `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${num(pageWidthPt)} ${num(pageHeightPt)}] ` +
        `/Resources << /XObject << /Im${i} ${iid} 0 R >> /ProcSet [/PDF /ImageC] >> /Contents ${cid} 0 R >>\nendobj\n`,
    );
    open(iid);
    push(
      `<< /Type /XObject /Subtype /Image /Width ${p.width} /Height ${p.height} /ColorSpace /DeviceRGB ` +
        `/BitsPerComponent 8 /Filter /DCTDecode /Length ${p.jpeg.length} >>\nstream\n`,
    );
    push(p.jpeg);
    push('\nendstream\nendobj\n');
    const content = `q\n${num(pageWidthPt)} 0 0 ${num(pageHeightPt)} 0 0 cm\n/Im${i} Do\nQ\n`;
    open(cid);
    push(`<< /Length ${enc.encode(content).length} >>\nstream\n${content}endstream\nendobj\n`);
  });

  const xref = length;
  let table = `xref\n0 ${total}\n0000000000 65535 f \n`;
  for (let id = 1; id < total; id++) table += `${String(offsets[id]).padStart(10, '0')} 00000 n \n`;
  push(table);
  push(`trailer\n<< /Size ${total} /Root 1 0 R /Info 3 0 R >>\nstartxref\n${xref}\n%%EOF\n`);

  return new Blob(chunks as BlobPart[], { type: 'application/pdf' });
}
