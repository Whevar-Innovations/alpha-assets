/** Sanity file CDN honours `?dl=<name>` to force a download instead of opening the file inline. */
export const toDownloadUrl = (url: string, fileName: string): string => {
  const separator = url.includes('?') ? '&' : '?';
  return `${url}${separator}dl=${encodeURIComponent(fileName)}`;
};
