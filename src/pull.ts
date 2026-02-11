// src/pull.ts
import { login } from "./login.js";
import { pullMain, createBranch } from "./git.js";
import readline from "readline";

export async function pull() {
  login();
  await pullMain();

  // 提示新建分支
  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
  });

  const branchName: string = await new Promise((resolve) => {
    rl.question("请输入新的开发分支名称: ", (answer) => {
      rl.close();
      resolve(answer.trim());
    });
  });

  await createBranch(branchName);
}
