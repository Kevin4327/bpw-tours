const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH || "";

export function withBasePath(url: string): string {
  if (!url) return url;
  if (url.startsWith("http://") || url.startsWith("https://") || url.startsWith("data:")) {
    return url;
  }
  if (BASE_PATH && url.startsWith(BASE_PATH)) {
    return url;
  }
  return `${BASE_PATH}${url.startsWith("/") ? url : `/${url}`}`;
}
