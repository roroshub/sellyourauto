// Shrinks photos in the browser so ten phone shots still fit in one email.
const MAX_SIDE = 1600
const QUALITY = 0.8
const RAW_LIMIT = 2_000_000 // send a file untouched only if it can't be decoded and is small

function toBase64(blob: Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const r = new FileReader()
    r.onload = () => resolve(String(r.result).split(',')[1] ?? '')
    r.onerror = () => reject(r.error)
    r.readAsDataURL(blob)
  })
}

async function shrink(file: File): Promise<Blob | null> {
  try {
    const bmp = await createImageBitmap(file)
    const scale = Math.min(1, MAX_SIDE / Math.max(bmp.width, bmp.height))
    const canvas = document.createElement('canvas')
    canvas.width = Math.round(bmp.width * scale)
    canvas.height = Math.round(bmp.height * scale)
    canvas.getContext('2d')?.drawImage(bmp, 0, 0, canvas.width, canvas.height)
    bmp.close()
    return await new Promise((res) => canvas.toBlob(res, 'image/jpeg', QUALITY))
  } catch {
    return null // e.g. HEIC on browsers that can't decode it
  }
}

export async function preparePhotos(files: File[]) {
  const out: { filename: string; content: string }[] = []
  for (const [i, file] of files.entries()) {
    const small = await shrink(file)
    const base = file.name.replace(/\.[^.]+$/, '') || `photo-${i + 1}`
    if (small) out.push({ filename: `${base}.jpg`.slice(0, 120), content: await toBase64(small) })
    else if (file.size <= RAW_LIMIT) out.push({ filename: file.name.slice(0, 120), content: await toBase64(file) })
  }
  return out
}
