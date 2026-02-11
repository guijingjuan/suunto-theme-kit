import { execSync } from "child_process";
import { gitPush, getCurrentBranch } from "./git.js";
import { getOrCreateTheme, pushTheme } from "./theme.js";

function ensureLogin() {
  try {
    execSync("shopify auth whoami", { stdio: "ignore" });
  } catch {
    execSync("shopify auth login", { stdio: "inherit" });
  }
}

export async function push(commitMsg: string, baseThemeId: string) {
  ensureLogin();
  const branch = await getCurrentBranch();
  const themeId = getOrCreateTheme(branch, baseThemeId);
  pushTheme(themeId);
  gitPush(branch, commitMsg);
  console.log(`✅ Git 分支和 Shopify 主题都已更新`);
}
