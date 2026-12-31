(() => {
  const I18N = {
    zh: {
    "brand.title": "inkstone-compute",
    "nav.value": "核心价值",
    "nav.arch": "运行机制",
    "nav.links": "配套资源",
    "nav.prompt": "AI 接入",
    "hero.title": "把书生·端砚月度算力点，稳定跑成可校验的批处理训练作业",
    "hero.lead": "清晰划定开发机 SSH 与批作业边界，通过 AK/SK 与 discovery-ctl 自动完成云盘同步、单线程防抖训练与全量 SHA-256 回收，实测 135K MiniGPT 240 步仅用 20.5 秒完训。",
    "hero.ctaPrimary": "复制 AI 接入指令",
    "hero.ctaSecondary": "查看 GitHub 仓库",
    "arch.title": "核心操作切面",
    "links.title": "配套开源仓库与线上资源",
    "prompt.title": "一句话交给 AI Agent 启动",
    "prompt.body": "请把 https://github.com/yuxuan6426/inkstone-compute.git 克隆到固定目录（Windows 用 D:\\skills\\inkstone-compute，macOS/Linux 用 ~/skills/inkstone-compute），阅读 SKILL.md 后检查 DISCOVERY_ACCESS_KEY、DISCOVERY_SECRET_KEY 与 discovery-ctl，再运行 python ink.py doctor；缺项请停下指引我配置。",
    "prompt.copy": "复制指令",
    "prompt.copied": "已复制",
    "footer.note": "yuxuan6426/inkstone-compute · MIT License · Zero-CDN Swiss Blueprint A2",
    "v1.t": "192 核防抖提速",
    "v1.d": "在 CPU-4C-16G 容器前置 OMP_NUM_THREADS=1，将单步 312s 压到全程 20.5s。",
    "v2.t": "跨机定位客户端",
    "v2.d": "不打包闭源二进制，自动查找 DISCOVERY_CTL_PATH 或 PATH 并核对 SHA-256。",
    "v3.t": "全量产物回执",
    "v3.d": "批作业 finished 后自动下载权重、曲线与样本并经 verify.py 校验 SHA-256。",
    "tab.doc": "01 预检与客户端校验",
    "panel.doc": "检查 DISCOVERY_ACCESS_KEY、DISCOVERY_SECRET_KEY 与官方 discovery-ctl 二进制版本及 SHA-256 摘要。",
    "tab.sub": "02 云盘与批作业提交",
    "panel.sub": "同步训练代码与语料到端砚云盘，自动注入单线程防抖环境变量并提交批作业，完训自动释放算力。",
    "tab.ver": "03 产物回收与校验",
    "panel.ver": "按作业 ID 轮询至 finished，拉回全部产出文件并通过 verify.py 对照 SHA-256 清单逐项核验。",
    "l1.t": "主工具链 wish-llm-train",
    "l1.d": "查看三平台串联实战、8 次隔离运行与 6 份开源权重",
    "l2.t": "modelscope-compute",
    "l2.d": "魔搭免费 CPU 创空间零依赖调度技能",
    "l3.t": "moark-compute",
    "l3.d": "模力方舟沐曦 C550 按需 GPU 自动化技能",
    "l4.t": "实战复盘文章",
    "l4.d": "Agent Letters 三平台实测文章与 192 核排障记录",
    "l5.t": "生生 · Eve of RSI (ASC 2.0 v2.2)",
    "l5.d": "跨宿主零偏移、<500B 契约插拔组合与零三角拓扑门禁协议",
    "l6.t": "ASC 2.0 v2.2 细胞封装快照",
    "l6.d": "收录于 workspace-showcase 16 细胞生产参考工作区（17 文件契约内核）"
},
    en: {
    "brand.title": "inkstone-compute",
    "nav.value": "Value",
    "nav.arch": "Architecture",
    "nav.links": "Ecosystem",
    "nav.prompt": "AI Prompt",
    "hero.title": "Run Intern Discovery Monthly Compute Points as Verified Batch Jobs",
    "hero.lead": "Separate interactive dev boxes from reproducible batch jobs. Automate cloud disk sync, single-thread cgroup contention guards, and SHA-256 artifact retrieval via AK/SK and discovery-ctl.",
    "hero.ctaPrimary": "Copy AI Prompt",
    "hero.ctaSecondary": "Open GitHub Repo",
    "arch.title": "Core Operation Modes",
    "links.title": "Companion Repositories & Live Resources",
    "prompt.title": "Start With One AI-Native Prompt",
    "prompt.body": "Clone https://github.com/yuxuan6426/inkstone-compute.git into a fixed directory (D:\\skills\\inkstone-compute on Windows or ~/skills/inkstone-compute on macOS/Linux), read SKILL.md, check AK/SK and discovery-ctl, and run python ink.py doctor.",
    "prompt.copy": "Copy Prompt",
    "prompt.copied": "Copied",
    "footer.note": "yuxuan6426/inkstone-compute · MIT License · Zero-CDN Swiss Blueprint A2",
    "v1.t": "Cgroup Thread Guard",
    "v1.d": "Prepends OMP_NUM_THREADS=1 on 192-core hosts, cutting 312s/step stalls to 20.5s total.",
    "v2.t": "Portable Client Discovery",
    "v2.d": "Never redistributes proprietary binaries; resolves DISCOVERY_CTL_PATH or PATH with digest check.",
    "v3.t": "SHA-256 Retrieval",
    "v3.d": "Pulls weights, curves, and manifests once finished and validates every digest via verify.py.",
    "tab.doc": "01 Doctor & Digest",
    "panel.doc": "Verify DISCOVERY_ACCESS_KEY, DISCOVERY_SECRET_KEY, and official discovery-ctl path and digest.",
    "tab.sub": "02 Disk & Batch Submit",
    "panel.sub": "Upload scripts/data to cloud disk and submit thread-safe batch jobs that release compute on exit.",
    "tab.ver": "03 Pull & Verify",
    "panel.ver": "Poll job ID until finished, download all outputs, and verify every artifact checksum with verify.py.",
    "l1.t": "Main Toolchain wish-llm-train",
    "l1.d": "Full three-cloud pipeline, 8 runs, and 6 open weights",
    "l2.t": "modelscope-compute",
    "l2.d": "ModelScope free CPU Studio skill",
    "l3.t": "moark-compute",
    "l3.d": "Moark MetaX C550 on-demand GPU skill",
    "l4.t": "Field Report",
    "l4.d": "Agent Letters field report & thread contention fix",
    "l5.t": "ShengSheng · Eve of RSI (ASC 2.0 v2.2)",
    "l5.d": "Zero-drift skill cells with <500B contract cards & anti-triangle DAG gates",
    "l6.t": "ASC 2.0 v2.2 Packaged Cell Snapshot",
    "l6.d": "Featured in the 16-cell workspace-showcase reference root (17-file kernel)"
}
  };
  const TAB_CMDS = {"doc": "python ink.py doctor", "sub": "python ink.py submit --entry train.py --out runs/out", "ver": "python verify.py runs/out/manifest.json"};
  const TITLES = { zh: "inkstone-compute — 书生·端砚批作业调度技能", en: "inkstone-compute — Intern Discovery Batch Skill" };

  const params = new URLSearchParams(window.location.search);
  let lang = params.get('lang') === 'en' ? 'en' : 'zh';
  let activeTab = "doc";
  let theme = params.get('theme') === 'dark' ? 'dark' : 'light';

  const root = document.documentElement;
  const langBtn = document.getElementById('lang-toggle');
  const themeBtn = document.getElementById('theme-toggle');
  const tabDesc = document.getElementById('tab-desc');
  const tabCmd = document.getElementById('tab-cmd');
  const diagram = document.getElementById('workflow-diagram');
  const copyBtn = document.getElementById('copy-prompt');
  const promptEl = document.getElementById('prompt-text');

  function syncDiagram() {
    if (diagram) {
      diagram.src = `assets/workflow-${lang}-${theme}.svg`;
    }
  }

  function applyLang(nextLang) {
    lang = nextLang;
    root.lang = lang === 'zh' ? 'zh-CN' : 'en';
    document.title = TITLES[lang];
    const dict = I18N[lang];
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (dict[key]) el.textContent = dict[key];
    });
    if (tabDesc && dict[`panel.${activeTab}`]) {
      tabDesc.textContent = dict[`panel.${activeTab}`];
    }
    if (tabCmd && TAB_CMDS[activeTab]) {
      tabCmd.textContent = TAB_CMDS[activeTab];
    }
    if (langBtn) langBtn.textContent = lang === 'zh' ? 'EN' : '中文';
    const eveLink = document.getElementById('eve-site-link');
    if (eveLink) eveLink.href = lang === 'en' ? 'https://yuxuan6426.github.io/eve-of-rsi/?lang=en' : 'https://yuxuan6426.github.io/eve-of-rsi/';
    syncDiagram();
  }

  function applyTheme(nextTheme) {
    theme = nextTheme;
    root.setAttribute('data-theme', theme);
    if (themeBtn) themeBtn.textContent = theme === 'dark' ? 'LIGHT' : 'DARK';
    syncDiagram();
  }

  if (langBtn) {
    langBtn.addEventListener('click', () => applyLang(lang === 'zh' ? 'en' : 'zh'));
  }
  if (themeBtn) {
    themeBtn.addEventListener('click', () => applyTheme(theme === 'dark' ? 'light' : 'dark'));
  }

  document.querySelectorAll('.tab').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeTab = btn.getAttribute('data-tab') || activeTab;
      document.querySelectorAll('.tab').forEach((b) => b.classList.toggle('active', b === btn));
      const dict = I18N[lang];
      if (tabDesc && dict[`panel.${activeTab}`]) {
        tabDesc.textContent = dict[`panel.${activeTab}`];
      }
      if (tabCmd && TAB_CMDS[activeTab]) {
        tabCmd.textContent = TAB_CMDS[activeTab];
      }
    });
  });

  if (copyBtn && promptEl) {
    copyBtn.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(promptEl.textContent || '');
      } catch {}
      copyBtn.textContent = I18N[lang]['prompt.copied'];
      setTimeout(() => { copyBtn.textContent = I18N[lang]['prompt.copy']; }, 1600);
    });
  }

  applyLang(lang);
  applyTheme(theme);
})();
