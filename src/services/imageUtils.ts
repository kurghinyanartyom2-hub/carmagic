export const MAX_RAW_IMAGE_BYTES = 15 * 1024 * 1024; // 15 MB raw upload cap before optimization

const ALLOWED_IMAGE_MIME_TYPES = new Set([
  'image/jpeg',
  'image/jpg',
  'image/png',
  'image/webp',
]);

const ALLOWED_IMAGE_EXTENSIONS = /\.(jpe?g|png|webp)$/i;
const SAFE_DATA_IMAGE_REGEX = /^data:image\/(png|jpeg|jpg|webp);base64,[A-Za-z0-9+/=]+$/;
const SAFE_LOCAL_ASSET_REGEX = /^\/(?:src\/)?assets\/[A-Za-z0-9/_\-.]+\.(?:jpe?g|png|webp)$/i;

export function validateImageFile(file: File): void {
  if (!file || file.size <= 0) {
    throw new Error('Empty image file.');
  }
  if (file.size > MAX_RAW_IMAGE_BYTES) {
    throw new Error('Image file exceeds maximum allowed size (15 MB).');
  }
  const mime = (file.type || '').toLowerCase();
  if (mime) {
    if (!ALLOWED_IMAGE_MIME_TYPES.has(mime)) {
      throw new Error('Unsupported image format. Only JPEG, PNG, and WEBP are allowed.');
    }
  } else if (!ALLOWED_IMAGE_EXTENSIONS.test(file.name || '')) {
    throw new Error('Unsupported image file extension.');
  }
}

export function compressImageFileToDataUrl(
  file: File,
  maxDimension = 640,
  quality = 0.74
): Promise<string> {
  return new Promise((resolve, reject) => {
    try {
      validateImageFile(file);
    } catch (err) {
      reject(err);
      return;
    }

    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Failed to read image file.'));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error('Unsupported or corrupted image file.'));
      img.onload = () => {
        let { width, height } = img;
        if (width > maxDimension || height > maxDimension) {
          if (width >= height) {
            height = Math.round((height * maxDimension) / width);
            width = maxDimension;
          } else {
            width = Math.round((width * maxDimension) / height);
            height = maxDimension;
          }
        }
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          reject(new Error('Canvas context unavailable.'));
          return;
        }
        ctx.drawImage(img, 0, 0, width, height);

        const attempts = [
          canvas.toDataURL('image/webp', quality),
          canvas.toDataURL('image/webp', 0.55),
          canvas.toDataURL('image/jpeg', 0.65),
          canvas.toDataURL('image/jpeg', 0.45),
        ];

        for (const candidate of attempts) {
          if (SAFE_DATA_IMAGE_REGEX.test(candidate) && candidate.length <= 125000) {
            resolve(candidate);
            return;
          }
        }
        const fallback = attempts[attempts.length - 1];
        if (!SAFE_DATA_IMAGE_REGEX.test(fallback)) {
          reject(new Error('Failed to produce safe raster image data URL.'));
          return;
        }
        resolve(fallback);
      };
      img.src = String(reader.result);
    };
    reader.readAsDataURL(file);
  });
}

export function isValidImageInput(url: string): boolean {
  const trimmed = (url || '').trim();
  if (!trimmed || trimmed.length > 200000) return false;
  if (/[\u0000-\u001F\u007F]/.test(trimmed)) return false;

  if (trimmed.startsWith('data:')) {
    return SAFE_DATA_IMAGE_REGEX.test(trimmed);
  }

  if (trimmed.startsWith('/')) {
    if (trimmed.includes('..') || trimmed.includes('\\')) return false;
    return SAFE_LOCAL_ASSET_REGEX.test(trimmed);
  }

  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === 'https:' && !parsed.username && !parsed.password;
  } catch {
    return false;
  }
}
