import { execSync } from "child_process";

export function getOrCreateTheme(branch: string, baseThemeId: string) {
  const themes = JSON.parse(
    execSync(`shopify theme list --json`, {
      encoding: "utf-8",
    }),
  );
  let theme = themes.find((t: any) => t.name === branch);

  if (!theme) {
    execSync(
      `shopify theme duplicate --theme ${baseThemeId} --name="${branch}"`,
      { stdio: "inherit" },
    );
    const newThemes = JSON.parse(
      execSync(`shopify theme list --json`, {
        encoding: "utf-8",
      }),
    );
    theme = newThemes.find((t: any) => t.name === branch);
  }
  return theme.id;
}

export function pushTheme(themeId: string) {
  execSync(`shopify theme push --theme=${themeId}`, {
    stdio: "inherit",
  });
}
