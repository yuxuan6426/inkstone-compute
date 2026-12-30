# inkstone-compute

[中文](README.md) · [Product & Guide](https://yuxuan6426.github.io/inkstone-compute/?lang=en) · [Skill Entry](SKILL.md) · [Main Toolchain](https://github.com/yuxuan6426/wish-llm-train)

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/assets/cover-en-dark.svg">
  <img src="docs/assets/cover-en-light.svg" width="100%" alt="inkstone-compute · Intern Discovery Batch Skill">
</picture>

## Automate Intern Discovery Monthly Compute Points as Verified Batch Jobs

Intern Discovery (InkStone) refreshes compute points monthly, making it ideal for small-scale pretraining and batch experiments. However, leaving dev boxes running burns credits, and default OpenMP thread pools on 192-core physical hosts stall `CPU-4C-16G` cgroups to 300+ seconds per step. `inkstone-compute` wraps `discovery-ctl` and AK/SK auth into a portable batch workflow with single-thread protection and SHA-256 retrieval—completing 240 steps of a 135K MiniGPT in `20.5 s`.

**Explore live docs and weights**: open the [product page](https://yuxuan6426.github.io/inkstone-compute/?lang=en) for workflow notes, or view the full three-cloud pipeline and trained MiniGPT weights in [wish-llm-train](https://github.com/yuxuan6426/wish-llm-train).

<details><summary>Expand one-sentence AI Agent prompt and local commands</summary>

> Clone `https://github.com/yuxuan6426/inkstone-compute.git` into a permanent local directory (`D:\skills\inkstone-compute` on Windows or `~/skills/inkstone-compute` on macOS/Linux). Read `SKILL.md`, check `DISCOVERY_ACCESS_KEY`, `DISCOVERY_SECRET_KEY`, and `discovery-ctl` (`DISCOVERY_CTL_PATH` or `PATH`), and run `python ink.py doctor`. Stop and guide me if the official client or credentials are missing.

```bash
git clone https://github.com/yuxuan6426/inkstone-compute.git ~/skills/inkstone-compute
cd ~/skills/inkstone-compute
python ink.py doctor
```

</details>

## Operating Loop

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/assets/workflow-en-dark.svg">
  <img src="docs/assets/workflow-en-light.svg" width="100%" alt="Cloud Disk Sync, Batch Execution, and SHA-256 Retrieval Loop">
</picture>

1. **Doctor & binary check**: Reads `DISCOVERY_ACCESS_KEY` / `DISCOVERY_SECRET_KEY` and locates the official `discovery-ctl` binary with digest check (never redistributed in this repo).
2. **Cloud disk sync & thread-safe batch submit**: Uploads code and corpora, prepending `OMP_NUM_THREADS=1 MKL_NUM_THREADS=1 OPENBLAS_NUM_THREADS=1` to eliminate host-core contention.
3. **Verified artifact pull**: Downloads trained weights, loss curves, and manifests once `finished` and validates SHA-256 checksums via `verify.py`.

## Files & Ecosystem

- **ink.py / verify.py** · Batch & Cloud Disk Wrapper  
  Resolves `DISCOVERY_CTL_PATH` or system `PATH` across OSes and automates upload, submission, polling, and verification.
- **train.py / sample.txt** · Minimal Smoke Fixture  
  Lightweight starter job for validating cloud disk and retrieval flow end to end.
- **docs/** · [Auth, Disk, SSH & Batch Guides](docs/index.md)  
  Clear boundary rules separating interactive dev SSH from reproducible batch training jobs.
- **Companion Repositories** · [wish-llm-train](https://github.com/yuxuan6426/wish-llm-train) · [modelscope-compute](https://github.com/yuxuan6426/modelscope-compute) · [moark-compute](https://github.com/yuxuan6426/moark-compute)  
  Part of the three-cloud single-prompt LLM training suite.
- **ASC 2.0 Cell Showcase** · [ShengSheng · Eve of RSI](https://github.com/yuxuan6426/eve-of-rsi) · [Packaged Cell Snapshot](https://github.com/yuxuan6426/eve-of-rsi/tree/workspace-showcase/showcase-suites/inkstone-compute)  
  Featured in the 16-cell `workspace-showcase` reference workspace with thin host entries, shell-hook self-healing, and lossless history compaction.

## License

Released under the [MIT License](LICENSE). Obtain the official `discovery-ctl` binary directly from Intern Discovery.
