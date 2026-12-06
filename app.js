(function () {
  const DEFAULT_SUPPORT =
    "清华大学工程物理系本科生，写伽马射线探测器标定、裸机单片机与科研工具。";

  const RING_ITEMS = [
    { img: "./assets/grid-surface.jpg", title: "GRID Calibration Lab", desc: "天格伽马载荷温偏增益曲面与能谱拟合工作台", href: "https://github.com/Lee-Eee-Eee/GRID_Calibration_Lab", ratio: 4 / 3 },
    { img: "./assets/claudee-idle.png", title: "Claudee 桌面硬件宠", desc: "KL25Z128 裸机桌宠，实机显示 Claude Code 状态与花销", href: "https://github.com/Lee-Eee-Eee/claudee-deskpet", ratio: 4 / 3 },
    { img: "./assets/ohmyplt-network.png", title: "ohmyplt", desc: "科研绘图技能：数据图、实验装置与网络架构图", href: "https://github.com/Lee-Eee-Eee/ohmyplt", ratio: 4 / 3 },
    { img: "./assets/research-workflow.png", title: "ai-native-researchers", desc: "Zotero + Obsidian + Git + Snakemake 科研组织方式", href: "https://github.com/Lee-Eee-Eee/ai-native-researchers", ratio: 3 / 4 },
    { img: "./assets/dsh-workspace.png", title: "dsh-remote-dock", desc: "DeepSeek Harness SSH 与 WSL 远程工作区插件", href: "https://github.com/Lee-Eee-Eee/dsh-remote-dock", ratio: 4 / 3 },
    { img: "./assets/ml-roadmap.png", title: "Everybody Digs ML", desc: "24 本中文动手机器学习 Notebook 与交互实验", href: "https://lee-eee-eee.github.io/everybody-digs-ml/", ratio: 4 / 3 },
    { img: "./assets/grid-spectrum.png", title: "GRID 能谱复核", desc: "拖动拟合窗、查看残差并局部重算", href: "https://github.com/Lee-Eee-Eee/GRID_Calibration_Lab", ratio: 3 / 4 },
    { img: "./assets/ohmyplt-optical.png", title: "ohmyplt · 装置图", desc: "导出可编辑 SVG/PDF 矢量图并检查遮挡", href: "https://github.com/Lee-Eee-Eee/ohmyplt", ratio: 4 / 3 },
    { img: "./assets/claudee-parkour.png", title: "Claudee 跑酷挑战", desc: "按键跳过图标攒够 10 分，才放行权限请求", href: "https://github.com/Lee-Eee-Eee/claudee-deskpet", ratio: 4 / 3 },
    { img: "./assets/ohmyplt-calibration.png", title: "标定拟合与残差", desc: "ohmyplt 科研画廊示例", href: "https://github.com/Lee-Eee-Eee/ohmyplt", ratio: 3 / 4 },
    { img: "./assets/dsh-probe.png", title: "远程环境探测", desc: "自动检查 Node、dsh、tmux 与服务商配置迁移", href: "https://github.com/Lee-Eee-Eee/dsh-remote-dock", ratio: 4 / 3 },
    { img: "./assets/grid-ec-peaks.png", title: "Co-60 双峰拟合", desc: "1173 / 1332 keV 联合能线配置与残差核对", href: "https://github.com/Lee-Eee-Eee/GRID_Calibration_Lab", ratio: 4 / 3 },
    { img: "./assets/ohmyplt-heatmap.png", title: "空间场对照", desc: "共享色标的参考场与预测场误差分布", href: "https://github.com/Lee-Eee-Eee/ohmyplt", ratio: 3 / 4 },
    { img: "./assets/research-demo.png", title: "XeSINE-Net 阶段记录", desc: "用阶段决策页与证据页保留每次实验的真实依据", href: "https://github.com/Lee-Eee-Eee/ai-native-researchers/tree/main/examples/xesine-notes", ratio: 4 / 3 },
    { img: "./assets/dsh-connect.png", title: "多主机并发连接", desc: "同一面板同时连接多台 Linux 服务器与 WSL", href: "https://github.com/Lee-Eee-Eee/dsh-remote-dock", ratio: 4 / 3 },
    { img: "./assets/ohmyplt-overview.png", title: "ohmyplt 图库", desc: "单曲线、能谱、分布对比与模型示意图", href: "https://github.com/Lee-Eee-Eee/ohmyplt", ratio: 3 / 4 },
    { img: "./assets/ml-training.gif", title: "Everybody Digs ML Lab", desc: "18 节浏览器交互实验，实时拖动权重观察输出", href: "https://lee-eee-eee.github.io/everybody-digs-ml-lab/interactive/", ratio: 4 / 3 },
    { img: "./assets/ohmyplt-style.png", title: "字体与样式比对", desc: "科研出版字体与默认绘图的直接对照", href: "https://github.com/Lee-Eee-Eee/ohmyplt", ratio: 4 / 3 }
  ];

  const ringEl = document.getElementById("hero-ring");
  const supportEl = document.getElementById("hero-support");

  function renderRing() {
    if (!ringEl) return;
    const vw = ringEl.clientWidth || document.documentElement.clientWidth;
    const vh = ringEl.clientHeight || window.innerHeight;
    const isPhone = vw <= 672;
    const count = isPhone ? 12 : RING_ITEMS.length;
    const rx = isPhone ? vw * 0.64 : Math.max(350, Math.min(560, vw * 0.43));
    const ry = isPhone ? vh * 0.36 : Math.min(315, vh * 0.38);
    const cx = vw * 0.5;
    const cy = vh * 0.5;

    ringEl.innerHTML = "";
    for (let i = 0; i < count; i++) {
      const item = RING_ITEMS[i];
      const theta = (i / count) * Math.PI * 2 - Math.PI / 2;
      const x = cx + Math.cos(theta) * rx;
      const y = cy + Math.sin(theta) * ry;

      const depthFactor = (Math.sin(theta) + 1) * 0.5;
      const baseW = isPhone ? 68 + depthFactor * 20 : 96 + depthFactor * 48;
      const baseH = baseW / item.ratio;

      const dx = -rx * Math.sin(theta);
      const dy = ry * Math.cos(theta);
      let deg = (Math.atan2(dy, dx) * 180) / Math.PI;
      if (deg > 90) deg -= 180;
      if (deg < -90) deg += 180;
      deg = Math.max(-24, Math.min(24, deg * 0.45));

      const a = document.createElement("a");
      a.className = "ring-frame";
      a.href = item.href;
      a.target = "_blank";
      a.rel = "noopener noreferrer";
      a.style.left = `${(x / vw) * 100}%`;
      a.style.top = `${(y / vh) * 100}%`;
      a.style.width = `${baseW}px`;
      a.style.height = `${baseH}px`;
      a.style.setProperty("--rot", `${deg.toFixed(1)}deg`);
      a.setAttribute("aria-label", `${item.title}：${item.desc}`);

      const img = document.createElement("img");
      img.src = item.img;
      img.alt = item.title;
      a.appendChild(img);

      const activate = () => {
        ringEl.classList.add("has-active");
        ringEl.querySelectorAll(".ring-frame").forEach((el) => el.classList.remove("is-active"));
        a.classList.add("is-active");
        if (supportEl) {
          supportEl.textContent = `${item.title} —— ${item.desc}`;
        }
      };
      const reset = () => {
        ringEl.classList.remove("has-active");
        a.classList.remove("is-active");
        if (supportEl) {
          supportEl.textContent = DEFAULT_SUPPORT;
        }
      };

      a.addEventListener("mouseenter", activate);
      a.addEventListener("focus", activate);
      a.addEventListener("mouseleave", reset);
      a.addEventListener("blur", reset);
      ringEl.appendChild(a);
    }
  }

  renderRing();
  let resizeTimer = 0;
  window.addEventListener("resize", () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(renderRing, 140);
  });

  // Live Dada Print Edition switcher
  const editionBtns = document.querySelectorAll("[data-set-edition]");
  editionBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const edition = btn.getAttribute("data-set-edition");
      if (!edition) return;
      document.body.setAttribute("data-edition", edition);
      editionBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-pressed", active ? "true" : "false");
      });
    });
  });

  // Scroll & viewport reveals: reveal everything above or near the viewport immediately
  const reveals = Array.from(document.querySelectorAll("[data-reveal]"));
  function revealVisible() {
    const cutoff = window.innerHeight + 220;
    for (let i = 0; i < reveals.length; i++) {
      const el = reveals[i];
      if (el.classList.contains("is-in")) continue;
      const rect = el.getBoundingClientRect();
      if (rect.top <= cutoff) {
        el.classList.add("is-in");
      }
    }
  }

  if ("IntersectionObserver" in window && reveals.length > 0) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.01, rootMargin: "200px 0px 200px 0px" }
    );
    reveals.forEach((el) => io.observe(el));
    window.addEventListener("scroll", revealVisible, { passive: true });
    revealVisible();
  } else {
    reveals.forEach((el) => el.classList.add("is-in"));
  }
})();
