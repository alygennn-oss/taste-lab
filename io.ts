/** File save + clipboard helpers that work both in a Claude artifact and in a plain browser. */
type DL = { save: (r: { filename: string; data: string | Blob | ArrayBuffer | ArrayBufferView }) => Promise<unknown> };
let dlPromise: Promise<DL | null> | null = null;

function inArtifact() {
  try { return window.self !== window.top; } catch { return true; }
}

export function getDownloads(): Promise<DL | null> {
  if (dlPromise) return dlPromise;
  const c = (window as any).claude;
  dlPromise = c?.use ? Promise.resolve(c.use('downloads')).catch(() => null) : Promise.resolve(null);
  return dlPromise;
}

/** Returns a message for the UI. */
export async function saveFile(filename: string, data: string | Uint8Array): Promise<string> {
  const dl = await getDownloads();
  if (dl) {
    try {
      await dl.save({ filename, data: typeof data === 'string' ? data : data.slice(0) });
      return `已保存 ${filename}`;
    } catch (e: any) {
      if (e?.code === 'declined') return '已取消保存';
      if (e?.code === 'rate_limited') return '稍等一下再试';
      return '这个环境暂时无法保存文件，可以用"复制"';
    }
  }
  if (inArtifact()) return '这个环境暂时无法保存文件，可以用"复制"';
  const blob = new Blob([data as BlobPart], { type: filename.endsWith('.zip') ? 'application/zip' : 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url; a.download = filename; document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 2000);
  return `已下载 ${filename}`;
}

export async function copyText(s: string): Promise<string> {
  try { await navigator.clipboard.writeText(s); return '已复制'; } catch { return '复制失败，请手动选择文本'; }
}
