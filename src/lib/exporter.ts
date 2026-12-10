import { buildPdf, type PdfPage } from './pdf';

/** Every exported asset is a 1080×1350 (4:5) frame — LinkedIn's tallest feed format, and tidy in WhatsApp. */
export const FRAME_W = 1080;
export const FRAME_H = 1350;
const BG = '#070A12';

type Lib = typeof import('modern-screenshot');
let lib: Promise<Lib> | null = null;
const load = () => (lib ??= import('modern-screenshot'));

async function renderCanvas(node: HTMLElement, scale: number): Promise<HTMLCanvasElement> {
  const { domToCanvas } = await load();
  if (document.fonts?.ready) await document.fonts.ready;
  return domToCanvas(node, {
    width: FRAME_W,
    height: FRAME_H,
    scale,
    backgroundColor: BG,
    timeout: 30_000,
    // The frame sits inside a scaled preview; render it at its true size.
    style: { transform: 'none', margin: '0' },
  });
}

const canvasToBlob = (canvas: HTMLCanvasElement, type: string, quality?: number) =>
  new Promise<Blob>((resolve, reject) =>
    canvas.toBlob((b) => (b ? resolve(b) : reject(new Error('Canvas export failed'))), type, quality),
  );

export async function frameToPng(node: HTMLElement): Promise<Blob> {
  return canvasToBlob(await renderCanvas(node, 2), 'image/png');
}

export async function framesToPdf(nodes: HTMLElement[], title: string, onProgress?: (done: number, total: number) => void): Promise<Blob> {
  const pages: PdfPage[] = [];
  for (let i = 0; i < nodes.length; i++) {
    onProgress?.(i + 1, nodes.length);
    const canvas = await renderCanvas(nodes[i], 2);
    const jpeg = await canvasToBlob(canvas, 'image/jpeg', 0.92);
    pages.push({ jpeg: new Uint8Array(await jpeg.arrayBuffer()), width: canvas.width, height: canvas.height });
  }
  // 1px = 0.75pt keeps the physical page size sensible (11.25in × 14.06in).
  return buildPdf(pages, FRAME_W * 0.75, FRAME_H * 0.75, title);
}

/**
 * Inside a Claude artifact the frame may not download directly: files go through the viewer's `downloads`
 * capability (the viewer confirms). Anywhere else (a deployed site, the standalone file) `window.claude`
 * is absent and we fall back to an ordinary link.
 */
type HostDownloads = { save: (r: { filename: string; data: Blob }) => Promise<unknown> };
let hostDownloads: Promise<HostDownloads | null> | null = null;
function getHostDownloads() {
  const host = (window as unknown as { claude?: { use?: (name: string) => Promise<unknown> } }).claude;
  if (!host?.use) return null;
  hostDownloads ??= host
    .use('downloads')
    .then((ns) => (ns as HostDownloads | null) ?? null)
    .catch(() => null);
  return hostDownloads;
}
if (typeof window !== 'undefined') window.setTimeout(getHostDownloads, 0);

export async function downloadBlob(blob: Blob, filename: string) {
  const pending = getHostDownloads();
  const ns = pending ? await pending : null;
  if (ns) {
    try {
      await ns.save({ filename, data: blob });
    } catch {
      /* declined or unavailable: nothing else to do */
    }
    return;
  }
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.rel = 'noopener';
  document.body.appendChild(a);
  a.click();
  a.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 10_000);
}

/** Native share sheet with the image attached (mobile Safari/Chrome). Returns false when unsupported. */
export async function shareFile(file: File, text: string, title: string): Promise<'shared' | 'cancelled' | 'unsupported'> {
  const nav = navigator as Navigator & { canShare?: (data: ShareData) => boolean };
  if (!nav.share || !nav.canShare?.({ files: [file] })) return 'unsupported';
  try {
    await nav.share({ files: [file], text, title });
    return 'shared';
  } catch (e) {
    return (e as DOMException)?.name === 'AbortError' ? 'cancelled' : 'unsupported';
  }
}

export const canShareFiles = () => {
  const nav = navigator as Navigator & { canShare?: (data: ShareData) => boolean };
  try {
    return !!nav.share && !!nav.canShare?.({ files: [new File([''], 'x.png', { type: 'image/png' })] });
  } catch {
    return false;
  }
};
