/**
 * Utility to optimize Google User Content and standard image URLs.
 * For Google-hosted images (lh3.googleusercontent.com), appending parameters like
 * `=w[width]-rw` dynamically resizes and converts them to WebP.
 */
export function getOptimizedImageUrl(
  url: string,
  options: {
    width?: number;
    height?: number;
    crop?: boolean;
    webp?: boolean;
  } = {}
): string {
  if (!url) return '';

  const { width, height, crop = false, webp = true } = options;

  // Check if it's a Google User Content URL
  if (url.includes('googleusercontent.com') || url.includes('lh3.googleusercontent.com')) {
    let baseUrl = url;
    const eqIndex = url.lastIndexOf('=');

    // Check if the '=' is part of an existing parameter suffix at the end
    // (usually suffix after '=' is short, e.g. '=w300', '=s64', or starts with w/h/s/c)
    if (eqIndex !== -1 && url.length - eqIndex < 50) {
      baseUrl = url.substring(0, eqIndex);
    }

    const params: string[] = [];
    if (width) params.push(`w${width}`);
    if (height) params.push(`h${height}`);
    if (crop) params.push('c');
    if (webp) params.push('rw'); // rw specifies WebP format at the edge

    if (params.length > 0) {
      return `${baseUrl}=${params.join('-')}`;
    }
  }

  return url;
}
