import { readFileSync } from "node:fs";
import ts from "typescript";

// 兼容 Node 20，测试直接执行生产模块，外部依赖由用例注入。
export function load(path, imports = {}) {
  const { outputText } = ts.transpileModule(readFileSync(path, "utf8"), {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 },
  });
  const exports = {};
  new Function("exports", "require", outputText)(exports, (name) => imports[name]);
  return exports;
}
