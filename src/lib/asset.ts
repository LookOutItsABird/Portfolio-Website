/**
 * Files in public/ are served under the site's base path (/Portfolio-Website on GitHub Pages).
 * next/link adds it automatically; plain <img>/<a>/<object> tags need this helper.
 */
export const asset = (path: string) => `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${path}`;
