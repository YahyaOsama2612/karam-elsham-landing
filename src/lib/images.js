/* Photos are hosted on Keeto (originals up to 2560px).
   They are served resized through the free wsrv.nl image CDN, which keeps
   phones fast. <Photo> falls back to the original, then to a branded tile. */
export const FOOD_HOST = "restbcknd.keeto.org.keeto.org/uploads/foods/";
export const RAW = (file) => `https://${FOOD_HOST}${file}`;
export const CDN = (file, w) =>
  `https://wsrv.nl/?url=${encodeURIComponent(FOOD_HOST + file)}&w=${w}&output=webp&q=80`;
