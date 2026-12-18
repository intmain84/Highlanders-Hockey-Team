import type { NextConfig } from "next";
import { execSync } from "node:child_process";

// Get the branch name during build. CI services give it in env variables.
// If there are none, we ask git.
function resolveGitBranch(): string {
  const fromCi =
    process.env.VERCEL_GIT_COMMIT_REF ??
    process.env.CI_COMMIT_BRANCH ??
    process.env.GITHUB_REF_NAME;
  if (fromCi) return fromCi;

  try {
    return execSync("git rev-parse --abbrev-ref HEAD").toString().trim();
  } catch {
    return "";
  }
}

const nextConfig: NextConfig = {
  output: "export",
  images: {
    unoptimized: true,
  },
  trailingSlash: true,
  env: {
    GIT_BRANCH: resolveGitBranch(),
  },
};

export default nextConfig;
