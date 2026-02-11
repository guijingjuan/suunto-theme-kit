#!/usr/bin/env node
import { Command } from "commander";
import { pull } from "./pull.js";
import { watch } from "./watch.js";
import { push } from "./push.js";
import inquirer from "inquirer";
import path from "path";
import { ids } from "./data.js";
import type { TStoreDomain } from "./types.js";

const program = new Command();
program.name("suunto-theme-kit").version("0.1.0");

program
  .command("pull")
  .description("拉取 main 分支并创建开发分支")
  .action(pull);

program
  .command("watch")
  .description("启动本地开发模式，实时刷新主题")
  .action(() => watch());

program
  .command("push")
  .description("推送本地分支到远程 Git 并推送到 Shopify 主题库")
  .action(() => {
    inquirer
      .prompt([
        {
          type: "list",
          name: "commitMsg",
          message: "请选择提交信息:",
        },
      ])
      .then((answers) => {
        const commitMsg = answers.commitMsg;
        const currentDirName = path.basename(process.cwd()) as TStoreDomain;
        const baseThemeId = ids[currentDirName];
        push(commitMsg, baseThemeId);
      });
  });

program.parse();
