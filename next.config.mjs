const isGithubPages = process.env.GITHUB_PAGES === "true";
const repoName = "xiaojie-personal-site";

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: isGithubPages ? "export" : undefined,
  basePath: isGithubPages ? `/${repoName}` : "",
  assetPrefix: isGithubPages ? `/${repoName}/` : "",
  poweredByHeader: false,
  reactStrictMode: true,
  images: {
    unoptimized: isGithubPages
  },
  trailingSlash: isGithubPages,
  webpack: (config) => {
    config.watchOptions = {
      ...config.watchOptions,
      ignored: ["**/.next/**", "**/node_modules/**"]
    };

    return config;
  }
};

export default nextConfig;
