import fs from "fs";
import path from "path";
import { transformSync } from "@babel/core";
import presetEnv from "@babel/preset-env";

const outDir = path.resolve(process.cwd(), "dist/build/app-harmony");

if (!fs.existsSync(outDir)) {
  console.error(`[es5] 未找到目录: ${outDir}`);
  process.exit(1);
}

function walk(dir, files = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      walk(fullPath, files);
      continue;
    }
    if (entry.isFile() && entry.name.endsWith(".js")) {
      files.push(fullPath);
    }
  }
  return files;
}

function collectShellTargets() {
  const targets = [];
  const envPath = process.env.HARMONY_SHELL_WWW;
  if (envPath && fs.existsSync(envPath)) {
    targets.push(envPath);
  }

  const home = process.env.HOME || "";
  const defaultPath = path.join(
    home,
    "DevEcoStudioProjects",
    "MyApplication",
    "entry",
    "src",
    "main",
    "resources",
    "rawfile",
    "apps",
    "HBuilder",
    "www"
  );
  if (home && fs.existsSync(defaultPath)) {
    targets.push(defaultPath);
  }

  const bottlesUsersDir = path.join(
    home,
    ".local",
    "share",
    "bottles",
    "bottles",
    "HbuilderX",
    "drive_c",
    "users"
  );
  if (home && fs.existsSync(bottlesUsersDir)) {
    for (const userDir of fs.readdirSync(bottlesUsersDir, { withFileTypes: true })) {
      if (!userDir.isDirectory()) {
        continue;
      }
      const candidate = path.join(
        bottlesUsersDir,
        userDir.name,
        "DevEcoStudioProjects",
        "MyApplication",
        "entry",
        "src",
        "main",
        "resources",
        "rawfile",
        "apps",
        "HBuilder",
        "www"
      );
      if (fs.existsSync(candidate)) {
        targets.push(candidate);
      }
    }
  }

  return [...new Set(targets.map((item) => path.resolve(item)))];
}

function syncShellTargets(sourceDir) {
  const targets = collectShellTargets();
  if (!targets.length) {
    console.log("[es5] 未检测到可同步的壳工程 www 目录，跳过同步");
    return;
  }

  for (const target of targets) {
    fs.cpSync(sourceDir, target, { recursive: true, force: true });
    console.log(`[es5] 已同步到: ${target}`);
  }
}

const files = walk(outDir);
if (!files.length) {
  console.log("[es5] 未发现可转译的 JS 文件");
  process.exit(0);
}

let changed = 0;
for (const file of files) {
  const source = fs.readFileSync(file, "utf8");
  const result = transformSync(source, {
    babelrc: false,
    configFile: false,
    comments: false,
    compact: true,
    sourceMaps: false,
    sourceType: "unambiguous",
    presets: [
      [
        presetEnv,
        {
          targets: {
            android: "4.4"
          },
          modules: false,
          bugfixes: true,
          loose: false
        }
      ]
    ]
  });

  if (!result || typeof result.code !== "string") {
    console.error(`[es5] 转译失败: ${file}`);
    process.exit(1);
  }

  if (result.code !== source) {
    fs.writeFileSync(file, result.code, "utf8");
    changed += 1;
  }
}

console.log(`[es5] 完成: ${changed}/${files.length} 个文件已更新`);
syncShellTargets(outDir);
