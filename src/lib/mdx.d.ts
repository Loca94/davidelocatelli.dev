/// <reference types="mdx" />

declare module '*.mdx' {
  // Added by `rehype-headings.mjs`
  export const headings: { level: number; text: string; id: string }[];
}
