// Client logos in public/logos/<logo>.svg. The NVIDIA mark is nearly square,
// so it is shown taller than the wide wordmarks. `width` is its width in the
// home page hero. `size` is the SVG's own size (its viewBox, rounded): pages
// put it on the <img> so the browser reserves the logo's space before the
// file loads.
export const brands = [
  {
    name: "NVIDIA",
    logo: "nvidia",
    width: "120px",
    size: { width: 351, height: 259 },
  },
  {
    name: "AWS",
    logo: "aws",
    width: "110px",
    size: { width: 304, height: 182 },
  },
  {
    name: "AtScale",
    logo: "atscale",
    width: "145px",
    size: { width: 432, height: 55 },
  },
  {
    name: "Pulumi",
    logo: "pulumi",
    width: "145px",
    size: { width: 425, height: 106 },
  },
];

// The size of a logo by its path (`/logos/<logo>.svg`), for content that
// links a logo by path, such as the use cases.
export function logoSize(src: string) {
  const brand = brands.find(({ logo }) => src === `/logos/${logo}.svg`);
  if (!brand) throw new Error(`No brand in src/data/brands.ts for ${src}`);
  return brand.size;
}
