/**
 * 把当前项目源码同步到 GitHub 仓库（不依赖本机 Git）。
 * 用法：GITHUB_TOKEN=ghp_xxx node tools/publish-github.mjs [repoName]
 * 只上传源码/配置（node_modules、dist、artifacts 等不上传）。
 */
import fs from "node:fs";
import path from "node:path";

const token = process.env.GITHUB_TOKEN;
if (!token) {
  console.error("缺少 GITHUB_TOKEN 环境变量");
  process.exit(1);
}
const repoName = process.argv[2] ?? "cat-fight";
const root = process.cwd();
const excludes = new Set(["node_modules", "dist", "artifacts", ".render-profile", ".git"]);

function collect(dir, rel = "") {
  const out = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (excludes.has(entry.name) || entry.name.startsWith(".tmp-")) continue;
    const relPath = rel ? `${rel}/${entry.name}` : entry.name;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...collect(full, relPath));
    else if (entry.isFile()) out.push({ relPath, full });
  }
  return out;
}

async function api(method, url, body, allow = []) {
  const res = await fetch(`https://api.github.com${url}`, {
    method,
    headers: {
      Authorization: `Bearer ${token}`,
      Accept: "application/vnd.github+json",
      "X-GitHub-Api-Version": "2022-11-28",
      "User-Agent": "catfight-publish"
    },
    body: body ? JSON.stringify(body) : undefined
  });
  const text = await res.text();
  if (!res.ok && !allow.includes(res.status)) throw new Error(`${method} ${url} -> ${res.status} ${text.slice(0, 200)}`);
  return { status: res.status, data: text ? JSON.parse(text) : null };
}

const owner = (await api("GET", "/user")).data.login;
const repo = await api("GET", `/repos/${owner}/${repoName}`, undefined, [404]);
if (repo.status === 404) {
  await api("POST", "/user/repos", { name: repoName, description: "猫咪打架：幸福花园", private: false, auto_init: false });
}
let ref = await api("GET", `/repos/${owner}/${repoName}/git/ref/heads/main`, undefined, [404, 409]);
if (ref.status !== 200) {
  const readme = fs.readFileSync(path.join(root, "README.md")).toString("base64");
  await api("PUT", `/repos/${owner}/${repoName}/contents/README.md`, { message: "init", content: readme });
}

const files = collect(root).sort((a, b) => a.relPath.localeCompare(b.relPath));
const blobs = [];
for (const f of files) {
  const content = fs.readFileSync(f.full).toString("base64");
  const { data } = await api("POST", `/repos/${owner}/${repoName}/git/blobs`, { content, encoding: "base64" });
  blobs.push({ path: f.relPath, mode: "100644", type: "blob", sha: data.sha });
}

let parent, baseTree;
const current = await api("GET", `/repos/${owner}/${repoName}/git/ref/heads/main`, undefined, [404, 409]);
if (current.status === 200 && current.data?.object?.sha) {
  parent = current.data.object.sha;
  baseTree = (await api("GET", `/repos/${owner}/${repoName}/git/commits/${parent}`)).data.tree.sha;
}
const tree = await api("POST", `/repos/${owner}/${repoName}/git/trees`, baseTree ? { base_tree: baseTree, tree: blobs } : { tree: blobs });
const message = process.argv[3] ?? "更新源码";
const commit = await api("POST", `/repos/${owner}/${repoName}/git/commits`, {
  message,
  tree: tree.data.sha,
  parents: parent ? [parent] : []
});
if (parent) await api("PATCH", `/repos/${owner}/${repoName}/git/refs/heads/main`, { sha: commit.data.sha, force: true });
else await api("POST", `/repos/${owner}/${repoName}/git/refs`, { ref: "refs/heads/main", sha: commit.data.sha });
console.log("done:", `https://github.com/${owner}/${repoName}`, commit.data.sha);
