// src/watch.ts
import { execSync } from "child_process";

export function watch() {
  console.log("🚀 启动本地开发模式...");
  // 直接调用 Shopify CLI 的 theme dev
  execSync("shopify theme dev", { stdio: "inherit" });
}
