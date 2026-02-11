// src/git.ts
/// <reference types="node" />
import { simpleGit } from "simple-git";
import { execSync } from "child_process";
const git = simpleGit();

export async function getCurrentBranch(): Promise<string> {
  const branchSummary = await git.branch();
  return branchSummary.current;
}

export async function createBranch(branchName: string) {
  await git.checkoutLocalBranch(branchName);
  console.log(`✅ 已切换到开发分支: ${branchName}`);
}

export async function pullMain() {
  await git.checkout("main");
  await git.pull("origin", "main");
  console.log("✅ 已拉取 main 分支最新代码");
}

export function gitPush(branch: string, commitMsg: string) {
  // 切换分支，如果不存在则新建
  execSync(`git checkout ${branch} || git checkout -b ${branch}`, {
    stdio: "inherit",
  });

  // 检查改动
  const status = execSync("git status --porcelain", {
    encoding: "utf-8",
  }).trim();
  if (status) {
    execSync("git add .", { stdio: "inherit" });
    execSync(`git commit -m "${commitMsg}"`, { stdio: "inherit" });
  } else {
    console.log("⚠️ 无文件改动，无需提交");
  }

  execSync(`git push origin ${branch}`, { stdio: "inherit" });
}
