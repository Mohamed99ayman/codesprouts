// Custom next/image loader used only for sub-path hosting (e.g. GitHub project
// pages at /codesprouts). It prefixes public asset paths with the base path so
// images resolve correctly. Remote URLs are returned untouched.
type LoaderArgs = { src: string; width: number; quality?: number };

export default function imageLoader({ src }: LoaderArgs): string {
  if (/^https?:\/\//.test(src)) return src;
  const base = process.env.NEXT_PUBLIC_BASE_PATH || "";
  return `${base}${src}`;
}
