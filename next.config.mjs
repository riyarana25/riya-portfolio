/** Static export: `npm run build` writes a plain site to ./out that any static host (GitHub Pages) can serve.
 *  If you host at https://user.github.io/<repo>/ set BASE_PATH=/<repo> before building. */
const basePath = process.env.BASE_PATH || "";
export default {
  output: "export",
  images: { unoptimized: true },
  basePath,
  assetPrefix: process.env.ASSET_PREFIX || basePath || undefined,
  trailingSlash: true,
  reactStrictMode: true,
};
