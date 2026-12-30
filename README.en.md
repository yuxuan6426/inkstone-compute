<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/assets/cover-en-dark.svg" />
    <source media="(prefers-color-scheme: light)" srcset="docs/assets/cover-en-light.svg" />
    <img alt="inkstone-compute — Intern Discovery Batch Compute Skill & Portable CLI" src="docs/assets/cover-en-light.svg" width="100%" />
  </picture>
</p>

<p align="center">
  <a href="README.md">简体中文</a> · <strong>English</strong> · <a href="https://yuxuan6426.github.io/inkstone-compute/?lang=en">Interactive Product Site</a> · <a href="SKILL.md">Skill Entry (SKILL.md)</a> · <a href="https://github.com/yuxuan6426/eve-of-rsi/blob/main/README.en.md">ShengSheng · Eve of RSI (ASC 2.0 v2.2)</a>
</p>

<p align="center">
  <img alt="ASC 2.0 Cell" src="https://img.shields.io/badge/Showcase-ASC%202.0%20v2.2-C2410C?style=flat-square" />
  <img alt="Python 3.10+" src="https://img.shields.io/badge/Python-3.10%2B-1E3A5F?style=flat-square" />
  <img alt="Cross-Platform" src="https://img.shields.io/badge/OS-Windows%20%7C%20macOS%20%7C%20Linux-0F172A?style=flat-square" />
  <img alt="MIT License" src="https://img.shields.io/badge/License-MIT-334155?style=flat-square" />
</p>

---

> **"Turn monthly Intern Discovery compute points into zero-idle, SHA-256-verified batch runs."**
>
> **Interactive dev boxes get left running overnight, and default OpenMP thread pools on 192-core physical hosts stall `CPU-4C-16G` cgroups to 300+ seconds per step—`inkstone-compute` eliminates both pitfalls in one portable CLI.**

**`inkstone-compute`** wraps the official `discovery-ctl` binary and AK/SK env auth into a cross-platform CLI and AI Agent skill that syncs cloud disks, injects single-thread protection, submits reproducible batch jobs, and pulls SHA-256-verified artifacts—finishing 240 steps of a 135K MiniGPT in **`20.5 s`**. Featured as a packaged cloud-compute cell in **[ShengSheng · Eve of RSI (ASC 2.0 v2.2)](https://github.com/yuxuan6426/eve-of-rsi)**.

## Why Use It? Four Concrete Benefits

| The Pain You Hit Today | How `inkstone-compute` Solves It | What You Gain Immediately |
| :--- | :--- | :--- |
| **1. Dev boxes stay alive and burn credits** | Draws a crisp line between SSH dev boxes and batch jobs, defaulting to self-terminating batch queues | **Zero idle spend**: compute releases automatically as soon as training finishes |
| **2. 192-core host contention stalls cgroups to 300s/step** | Prepends `OMP_NUM_THREADS=1 MKL_NUM_THREADS=1 OPENBLAS_NUM_THREADS=1` on every batch submit | **Predictable speed**: 240 MiniGPT steps finish in `20.5 s` (val PPL down up to 93.6%) |
| **3. Scattered client paths & leaked AK/SK keys** | Resolves `DISCOVERY_CTL_PATH` / `PATH` with digest checks; reads AK/SK solely from process/user env | **Zero secrets on disk**: `doctor` inspects read-only without launching billable jobs |
| **4. Silent truncated downloads after jobs end** | `verify.py` validates every retrieved file against SHA-256 manifests | **Auditable artifacts**: weights and logs are immediately ready for downstream eval |

## AI-Native One-Click Entry (Paste into Any Coding Agent)

```text
Set up and run a read-only doctor check for inkstone-compute (Intern Discovery batch compute skill).

[Reference Paths]
- Repository: https://github.com/yuxuan6426/inkstone-compute
- Skill Entry: https://github.com/yuxuan6426/inkstone-compute/blob/main/SKILL.md
- Reference Guides: https://github.com/yuxuan6426/inkstone-compute/blob/main/docs/index.md

[Steps]
1. Clone into a permanent local directory (Windows: D:\skills\inkstone-compute; macOS/Linux: ~/skills/inkstone-compute).
2. Read SKILL.md and run `python ink.py doctor` to verify `DISCOVERY_ACCESS_KEY`, `DISCOVERY_SECRET_KEY`, and `discovery-ctl`.
3. Stop and guide me if credentials or the official client are missing (never write AK/SK into any file).
4. Once ready, run the minimal `train.py` + `sample.txt` smoke job and verify outputs with `verify.py` upon my approval.
```

## How It Works

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/assets/workflow-en-dark.svg" />
    <source media="(prefers-color-scheme: light)" srcset="docs/assets/workflow-en-light.svg" />
    <img alt="Cloud Disk Sync, Batch Execution, and SHA-256 Retrieval Loop" src="docs/assets/workflow-en-light.svg" width="90%" />
  </picture>
</p>

1. **Doctor & binary check**: Verifies AK/SK env vars and locates official `discovery-ctl` (never redistributed here).
2. **Thread-safe batch submit**: Uploads code/data to cloud disk with single-thread OpenMP/MKL guards.
3. **Verified retrieval**: Pulls trained weights and logs after `finished` and verifies every file with `verify.py`.

## 3-Minute Quickstart

```bash
git clone https://github.com/yuxuan6426/inkstone-compute.git ~/skills/inkstone-compute
cd ~/skills/inkstone-compute
python ink.py doctor
```

> Full three-cloud orchestration and open MiniGPT weights live in [wish-llm-train](https://github.com/yuxuan6426/wish-llm-train).

## Documentation & Ecosystem

| Path / Repo | Scope |
| :--- | :--- |
| [SKILL.md](SKILL.md) · [docs/index.md](docs/index.md) | Skill contract, auth, cloud disk, dev SSH vs. batch boundaries |
| [ink.py](ink.py) · [verify.py](verify.py) · [train.py](train.py) | Portable batch wrapper, SHA-256 checker & minimal smoke fixture |
| **Companion Suite** | [wish-llm-train](https://github.com/yuxuan6426/wish-llm-train) · [modelscope-compute](https://github.com/yuxuan6426/modelscope-compute) · [moark-compute](https://github.com/yuxuan6426/moark-compute) |
| **ASC 2.0 Cell Showcase** | [ShengSheng · Eve of RSI (v2.2)](https://github.com/yuxuan6426/eve-of-rsi) · [`workspace-showcase` Cell Snapshot](https://github.com/yuxuan6426/eve-of-rsi/tree/workspace-showcase/showcase-suites/inkstone-compute) |

## License

Released under the **[MIT License](LICENSE)**. Obtain the official `discovery-ctl` binary directly from Intern Discovery.
