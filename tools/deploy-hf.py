#!/usr/bin/env python3
"""把本项目部署成一个 Hugging Face Space（Docker SDK，免费、无需信用卡）。

用法（在项目根目录执行）：
    HF_TOKEN=hf_xxx python tools/deploy-hf.py [space-name]

HF_TOKEN 需要是 Hugging Face 账号的 **Write** 权限 token：
    https://huggingface.co/settings/tokens/new
也可以在 PowerShell 里先设置环境变量：
    $env:HF_TOKEN = "hf_xxx"
    python tools/deploy-hf.py

脚本会：
1. 用 `huggingface_hub` 的 `create_repo` 创建（或复用）公有 Docker Space；
2. 只上传构建/运行需要的源码 + Dockerfile + Space 专用 README；
3. 打印 Space 页面与游戏地址（https://<用户名>-<space名>.hf.space/garden.html）。

需要先安装 huggingface_hub：
    python -m pip install huggingface_hub
"""
from __future__ import annotations

import os
import pathlib
import shutil
import sys
import tempfile

try:
    from huggingface_hub import HfApi
except ImportError:
    sys.exit("缺少 huggingface_hub，请先运行：python -m pip install huggingface_hub")

ROOT = pathlib.Path(__file__).resolve().parent.parent
SPACE_NAME = sys.argv[1] if len(sys.argv) > 1 else "cat-fight"
TOKEN = os.environ.get("HF_TOKEN") or os.environ.get("HUGGINGFACE_HUB_TOKEN")
if not TOKEN:
    sys.exit("缺少 HF_TOKEN 环境变量（Hugging Face → Settings → Access Tokens → 新建 Write token）")

# 只上传运行所需的文件（体积小、构建快）；node_modules/dist/artifacts 由 Docker 构建产生。
INCLUDE_FILES = [
    "package.json",
    "package-lock.json",
    "tsconfig.json",
    "vite.config.ts",
    "Dockerfile",
    ".dockerignore",
    ".npmrc",
]
INCLUDE_DIRS = ["client", "server", "shared"]
# 防止误把本地缓存/构建产物带进 Space 仓库。
IGNORE_DIRS = {"node_modules", "dist", "artifacts", ".git", "tests", "tools", "docs", "deploy"}


def main() -> None:
    api = HfApi(token=TOKEN)
    user = api.whoami()["name"]
    repo_id = f"{user}/{SPACE_NAME}"
    print(f"[hf] 创建/复用 Space: {repo_id} ...")
    api.create_repo(repo_id=repo_id, repo_type="space", space_sdk="docker", private=False, exist_ok=True)

    stage = pathlib.Path(tempfile.mkdtemp(prefix="catfight-hf-"))
    try:
        for name in INCLUDE_FILES:
            source = ROOT / name
            if source.exists():
                shutil.copy2(source, stage / name)
        for name in INCLUDE_DIRS:
            shutil.copytree(
                ROOT / name,
                stage / name,
                ignore=lambda _dir, names: [n for n in names if n in IGNORE_DIRS],
            )
        # Hugging Face Space 要求的 README 元数据（sdk: docker / app_port: 7860）。
        shutil.copy2(ROOT / "deploy" / "huggingface" / "README.md", stage / "README.md")
        print(f"[hf] 上传 {sum(1 for _ in stage.rglob('*') if _.is_file())} 个文件 ...")
        api.upload_folder(
            folder_path=str(stage),
            repo_id=repo_id,
            repo_type="space",
            commit_message="Deploy Cat Fight: Happy Garden (Three.js + Colyseus)",
        )
    finally:
        shutil.rmtree(stage, ignore_errors=True)

    space_url = f"https://huggingface.co/spaces/{repo_id}"
    game_url = f"https://{user.lower()}-{SPACE_NAME}.hf.space/garden.html"
    print(f"[ok] Space: {space_url}")
    print(f"[ok] 游戏地址: {game_url}")
    print("[提示] 首次创建后 Space 需要 1-3 分钟构建镜像；构建完成后打开游戏地址即可。")
    print("[提示] 免费 Space 在 48 小时无访问后会休眠，首次访问等待约 30-60 秒唤醒。")
    print("[重要] 2026-07 起 Hugging Face 的 Docker/Gradio Space 创建需要 PRO（$9/月）或 Team；免费账号只能建静态 Space。")


if __name__ == "__main__":
    main()
