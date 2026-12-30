<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/assets/cover-zh-dark.svg" />
    <source media="(prefers-color-scheme: light)" srcset="docs/assets/cover-zh-light.svg" />
    <img alt="inkstone-compute — 书生·端砚 Intern Discovery 算力点批作业调度技能" src="docs/assets/cover-zh-light.svg" width="100%" />
  </picture>
</p>

<p align="center">
  <strong>简体中文</strong> · <a href="README.en.md">English</a> · <a href="https://yuxuan6426.github.io/inkstone-compute/">在线产品页</a> · <a href="SKILL.md">技能入口 (SKILL.md)</a> · <a href="https://github.com/yuxuan6426/eve-of-rsi">生生 · Eve of RSI (ASC 2.0 v2.2)</a>
</p>

<p align="center">
  <img alt="ASC 2.0 Cell" src="https://img.shields.io/badge/Showcase-ASC%202.0%20v2.2-C2410C?style=flat-square" />
  <img alt="Python 3.10+" src="https://img.shields.io/badge/Python-3.10%2B-1E3A5F?style=flat-square" />
  <img alt="Cross-Platform" src="https://img.shields.io/badge/OS-Windows%20%7C%20macOS%20%7C%20Linux-0F172A?style=flat-square" />
  <img alt="MIT License" src="https://img.shields.io/badge/License-MIT-334155?style=flat-square" />
</p>

---

> **「把每月刷新的书生·端砚算力点，自动化跑成零空转、全量 SHA-256 可校验的批作业。」**
>
> **领到免费算力点却总在控制台里开开发机、忘关机，或者在 192 核物理宿主机切出的 `CPU-4C-16G` 容器里遭遇 OpenMP 线程争抢，单步卡成 300 秒——真正浪费算力的从来不是额度，而是手工点网页的摩擦。**

**`inkstone-compute`** 基于官方 `discovery-ctl` 与环境变量 AK/SK，把「环境与二进制校验 → 云盘上传 → 单线程防抖批作业提交 → 流式监控 → 全量 SHA-256 回收」封装成跨平台单文件 CLI 与 AI Agent 技能，实测 135K MiniGPT 240 步仅用 **`20.5 s`** 完训，同时作为 **[生生 · Eve of RSI (ASC 2.0 v2.2)](https://github.com/yuxuan6426/eve-of-rsi)** `workspace-showcase` 跨云算力示范细胞运行。

## 为什么要用它？你能直接获得的 4 个好处

| 你正在被折磨的问题 | `inkstone-compute` 怎么解决 | 用了之后带来的实际好处 |
| :--- | :--- | :--- |
| **1. 开了交互开发机半夜忘关，白烧算力点** | 明确区分开发机 SSH 与批作业边界，默认走自动释放的批作业流水线 | **跑完自动释算力**：作业 `finished` 自动回收，绝不留空转实例 |
| **2. `CPU-4C-16G` 容器因宿主机 192 核争抢卡成 300s/步** | 提交批作业自动前置 `OMP_NUM_THREADS=1 MKL_NUM_THREADS=1 OPENBLAS_NUM_THREADS=1` | **速度稳定如飞**：实测 135K MiniGPT 240 步仅 `20.5 s`（验证困惑度下降最高 93.6%） |
| **3. 客户端路径不统一、凭据容易误入仓库** | 自动通过 `DISCOVERY_CTL_PATH` / `PATH` 发现官方客户端并核对摘要；AK/SK 仅读环境变量 | **零密钥入仓、零闭源再分发**：`doctor` 只读探测，绝不触碰云端计费 |
| **4. 产物拉回本地缺文件或被截断没人知道** | `verify.py` 逐文件核验回执与 SHA-256 指纹 | **实验产物可追溯、可复现**：直接无缝接入下游评估与论文出图 |

## AI-Native 一键接入（复制给任意 Coding Agent）

把下面的 Prompt 直接贴给 **Antigravity / Codex / Claude Code / Cursor**：

```text
请帮我接入并体检 inkstone-compute（书生·端砚批作业调度技能）。

【参考来源】
- 仓库主页：https://github.com/yuxuan6426/inkstone-compute
- 技能入口：https://github.com/yuxuan6426/inkstone-compute/blob/main/SKILL.md
- 鉴权与作业手册：https://github.com/yuxuan6426/inkstone-compute/blob/main/docs/index.md

【执行步骤】
1. 克隆仓库到固定永久目录（Windows 推荐 D:\skills\inkstone-compute，macOS/Linux 推荐 ~/skills/inkstone-compute，严禁放在临时目录）。
2. 阅读 SKILL.md，运行 `python ink.py doctor` 只读核验 `DISCOVERY_ACCESS_KEY`、`DISCOVERY_SECRET_KEY` 与官方 `discovery-ctl` 就绪状态。
3. 若缺少任意环境变量或客户端，立刻停下指引我配置（严禁将 AK/SK 写入任何文件）。
4. 环境就绪后，按我的指令先用内置 `train.py` + `sample.txt` 跑通最小批作业与 `verify.py` SHA-256 回收。
```

## 它是怎么运转的？（云盘同步与批作业回收闭环）

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/assets/workflow-zh-dark.svg" />
    <source media="(prefers-color-scheme: light)" srcset="docs/assets/workflow-zh-light.svg" />
    <img alt="书生·端砚云盘上传、批作业执行与产物回收闭环" src="docs/assets/workflow-zh-light.svg" width="90%" />
  </picture>
</p>

1. **只读自检**：`ink.py doctor` 探测 AK/SK 与 `discovery-ctl` 路径及摘要（本仓不打包闭源客户端）。
2. **防抖提交**：同步代码与语料至云盘，自动注入单线程 OpenMP/MKL 环境变量消除多核 futex 抖动。
3. **校验回收**：批作业完成后批量拉回权重与日志，由 `verify.py` 逐文件核对 SHA-256。

## 3 分钟亲自上手

```bash
git clone https://github.com/yuxuan6426/inkstone-compute.git ~/skills/inkstone-compute
cd ~/skills/inkstone-compute
python ink.py doctor
```

> 完整三平台实战与开源 MiniGPT 权重见 [wish-llm-train](https://github.com/yuxuan6426/wish-llm-train) 与 [实战文章](https://letters.yuxuan.wiki/posts/wish-mode-llm-train-three-clouds/)。

## 文档导航与生态联动

| 路径 / 仓库 | 说明 |
| :--- | :--- |
| [SKILL.md](SKILL.md) · [docs/index.md](docs/index.md) | 技能触发规范、鉴权、云盘、开发机 SSH 与批作业边界手册 |
| [ink.py](ink.py) · [verify.py](verify.py) · [train.py](train.py) | 跨平台批作业调度器、SHA-256 校验器与最小冒烟样例 |
| **同系列三云算力仓库** | [wish-llm-train](https://github.com/yuxuan6426/wish-llm-train) · [modelscope-compute](https://github.com/yuxuan6426/modelscope-compute) · [moark-compute](https://github.com/yuxuan6426/moark-compute) |
| **ASC 2.0 细胞最佳实践** | [生生 · Eve of RSI (v2.2)](https://github.com/yuxuan6426/eve-of-rsi) · [`workspace-showcase` 封装快照](https://github.com/yuxuan6426/eve-of-rsi/tree/workspace-showcase/showcase-suites/inkstone-compute) |

## 开源协议

基于 **[MIT License](LICENSE)** 开源；`discovery-ctl` 客户端请按书生·端砚官方渠道自行下载。
