// src/login.ts
/// <reference types="node" />
import { execSync } from "child_process";

export function login() {
  try {
    execSync("shopify auth login", {
      stdio: "inherit",
    });
    console.log("✅ Shopify 登录成功");
  } catch (err) {
    console.error("❌ 登录失败");
    process.exit(1);
  }
}
