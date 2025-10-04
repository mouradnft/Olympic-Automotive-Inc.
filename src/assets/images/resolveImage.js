// Resolve images by basename only, regardless of extension (jpg/jpeg/png/webp/avif/svg)

const images = import.meta.glob('/src/assets/images/*.{jpg,jpeg,png,webp,avif,svg}', {
  eager: true,
  import: 'default',
});

function normalize(name) {
  return String(name).toLowerCase().replace(/\s+/g, '-').replace(/_/g, '-');
}

/**
 * resolveImage('service-maintenance') => URL string
 * If not found, returns '' and logs available keys.
 */
export function resolveImage(base) {
  const target = normalize(base);
  for (const [path, url] of Object.entries(images)) {
    const filename = path.split('/').pop() || '';
    const noExt = filename.replace(/\.[^.]+$/, '');
    if (normalize(noExt) === target) return url;
  }
  console.warn(
    `[images] Not found: ${base}. Available:`,
    Object.keys(images).map((p) => p.split('/').pop())
  );
  return '';
}
