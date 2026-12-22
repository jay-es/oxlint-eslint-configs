import { createRequire } from "node:module";
import { expect, test } from "vite-plus/test";
import packageJson from "../package.json" with { type: "json" };

const require = createRequire(import.meta.url);

/**
 * dist/ の設定は生成時の oxlint が対応しているルールだけで構成されるため、
 * それより古い oxlint では未知のルールとして設定の読み込み自体が失敗する。
 * peerDependencies の下限が生成に使った oxlint のバージョンと一致していることを確認する。
 */
test("peerDependencies.oxlint lower bound matches the installed oxlint version", () => {
  const { version } = require("oxlint/package.json") as { version: string };

  expect(packageJson.peerDependencies.oxlint).toBe(`>=${version}`);
});
