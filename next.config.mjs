// O Cloudflare Pages informa a branch no build. Só as prévias (qualquer branch que não a main)
// apontam para o site em homologação; produção e build local usam o site de produção.
const branch = process.env.CF_PAGES_BRANCH;
const ehPrevia = Boolean(branch) && branch !== 'main';

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Site estático (pasta out/) para o Cloudflare Pages — saída da Vercel.
  output: 'export',
  env: {
    SITE_URL: ehPrevia
      ? 'https://develop.studio-luxuosa.pages.dev'
      : 'https://gestify.app.br',
  },
};

export default nextConfig;
