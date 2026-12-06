// Builds responsive Unsplash image URLs so each device downloads only the size it needs.
export const imgUrl = (url: string, width: number, quality = 70) => {
  const u = new URL(url);
  if (u.hostname !== 'images.unsplash.com') return url;
  u.searchParams.set('auto', 'format');
  u.searchParams.set('q', String(quality));
  u.searchParams.set('w', String(width));
  return u.toString();
};

export const imgSrcSet = (url: string, widths: number[], quality = 70) =>
  widths.map((w) => `${imgUrl(url, w, quality)} ${w}w`).join(', ');
