const isGithubPages = process.env.GITHUB_PAGES === "true";

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export",
  basePath: isGithubPages ? "/rare-rootz-farms" : "",
  assetPrefix: isGithubPages ? "/rare-rootz-farms/" : "",
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
