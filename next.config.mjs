import { PHASE_DEVELOPMENT_SERVER } from "next/constants.js";

/** @returns {import('next').NextConfig} */
export default function nextConfig(phase) {
  const staticExport = process.env.PORTFOLIO_STATIC === "1";
  return {
    reactStrictMode: true,
    devIndicators: false,
    basePath: process.env.NEXT_PUBLIC_BASE_PATH || "",
    trailingSlash: true,
    ...(staticExport
      ? { output: "export" }
      : { distDir: phase === PHASE_DEVELOPMENT_SERVER ? ".next" : ".next-production" }),
  };
}
