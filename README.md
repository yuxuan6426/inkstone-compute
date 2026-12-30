# inkstone-compute

[English](README.en.md) · [产品与用法](https://yuxuan6426.github.io/inkstone-compute/) · [技能入口](SKILL.md) · [配套主仓](https://github.com/yuxuan6426/wish-llm-train)

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/assets/cover-zh-dark.svg">
  <img src="docs/assets/cover-zh-light.svg" width="100%" alt="inkstone-compute · 书生·端砚批作业调度技能">
</picture>

## 把书生·端砚月度算力点自动化跑成可校验批作业

书生·端砚（Intern Discovery）每月刷新免费算力点，适合跑中小型从零预训练与实验脚本；但直接上开发机容易忘关机，在 192 核物理宿主机切出的 `CPU-4C-16G` 容器里如果不限线程还会因 OpenMP futex 争抢卡成单步 300 秒。`inkstone-compute` 基于官方 `discovery-ctl` 与 AK/SK 封装了批作业提交、云盘同步、单线程防抖与全量 SHA-256 回收，实测 135K MiniGPT 240 步仅用 `20.5 s` 完训。

**查看交互演示与完整案例**：访问 [独立产品页](https://yuxuan6426.github.io/inkstone-compute/) 查看避坑要点与命令速查；完整三平台编排与开源 MiniGPT 权重见 [wish-llm-train](https://github.com/yuxuan6426/wish-llm-train) 与 [实战文章](https://letters.yuxuan.wiki/posts/wish-mode-llm-train-three-clouds/)。

<details><summary>展开一句话 AI Agent 接入提示词与本机命令</summary>

> 请把 `https://github.com/yuxuan6426/inkstone-compute.git` 克隆到我的固定目录（Windows 用 `D:\skills\inkstone-compute`，macOS/Linux 用 `~/skills/inkstone-compute`），阅读 `SKILL.md` 后检查 `DISCOVERY_ACCESS_KEY`、`DISCOVERY_SECRET_KEY` 与 `discovery-ctl` 是否就绪（`DISCOVERY_CTL_PATH` 或系统 `PATH`），再运行 `python ink.py doctor`；缺项请停下指引我下载官方客户端或填写环境变量。

```bash
git clone https://github.com/yuxuan6426/inkstone-compute.git ~/skills/inkstone-compute
cd ~/skills/inkstone-compute
python ink.py doctor
```

</details>

## 运行机制

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/assets/workflow-zh-dark.svg">
  <img src="docs/assets/workflow-zh-light.svg" width="100%" alt="书生·端砚云盘上传、批作业执行与产物回收闭环">
</picture>

1. **环境与客户端校验**：只读检查 `DISCOVERY_ACCESS_KEY` / `DISCOVERY_SECRET_KEY` 与 `discovery-ctl` 路径及 SHA-256 摘要（本仓不打包闭源二进制）。
2. **云盘上传与防抖批作业**：同步训练脚本与数据到云盘，提交批作业时前置 `OMP_NUM_THREADS=1 MKL_NUM_THREADS=1 OPENBLAS_NUM_THREADS=1` 避免多核 cgroup 抖动。
3. **回收与校验**：作业 `finished` 后批量拉回权重、曲线与样本并由 `verify.py` 逐文件核验 SHA-256，批作业自动释算力不留空转实例。

## 核心文件与配套生态

- **ink.py / verify.py** · 端砚批作业与云盘封装  
  通过 `DISCOVERY_CTL_PATH` 或 `PATH` 自动发现官方客户端，覆盖预检、云盘同步、提交监控与回执校验。
- **train.py / sample.txt** · 最小可复现样例  
  用于首次接通后以极低成本验证云盘上传、训练日志与产物回收链路。
- **docs/** · [鉴权、云盘与批作业手册](docs/index.md)  
  清晰区分开发机 SSH 与批作业边界，附故障恢复步骤。
- **同系列配套仓库** · [wish-llm-train](https://github.com/yuxuan6426/wish-llm-train) · [modelscope-compute](https://github.com/yuxuan6426/modelscope-compute) · [moark-compute](https://github.com/yuxuan6426/moark-compute)  
  三套算力技能共同组成三平台一句话训练与微调闭环。
- **ASC 2.0 细胞最佳实践** · [生生 · Eve of RSI](https://github.com/yuxuan6426/eve-of-rsi) · [细胞封装快照](https://github.com/yuxuan6426/eve-of-rsi/tree/workspace-showcase/showcase-suites/inkstone-compute)  
  已收录进 `workspace-showcase` 16 细胞参考工作区，支持跨宿主薄入口、壳层 Hook 自愈与无损历史压缩。

## 许可协议

基于 [MIT License](LICENSE) 开源；`discovery-ctl` 客户端请按书生·端砚官方渠道自行下载。
