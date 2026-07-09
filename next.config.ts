import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // 指定 Turbopack 根目录为本项目，避免 Next 误把上层目录当作工作区根
  turbopack: {
    root: __dirname,
  },
  // 纯前端展示站：静态导出为 out/ 目录，便于部署到 Cloudflare Pages 等静态托管
  output: "export",
  images: { unoptimized: true },
};

export default nextConfig;
