// This file is processed by the scaffolder (Nunjucks).
// The placeholder below becomes the repo name at scaffolding time.
const repoName = "{{ values.name }}";
const basePath = `/${repoName}`;

/** @type {import('next').NextConfig} */
const nextConfig = {
  // produce a static export into ./out
  output: 'export',

  // ensures GitHub Pages serves correctly under https://<owner>.github.io/<repoName>/
  basePath,
  assetPrefix: basePath,

  images: {
    // disable Next's image optimization for static hosting
    unoptimized: true,
  },

  // ensures URLs end with /index.html for Pages compatibility
  trailingSlash: true,
};

module.exports = nextConfig;
