(() => {
  // 1. Theme Toggle
  const root = document.documentElement;
  const themeBtn = document.getElementById('theme-toggle');
  const themeIcon = document.getElementById('theme-icon');
  const savedTheme = localStorage.getItem('pha-theme') || 'dark';
  root.setAttribute('data-theme', savedTheme);
  themeIcon.textContent = savedTheme === 'dark' ? '☀' : '☾';

  themeBtn.addEventListener('click', () => {
    const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-theme', next);
    localStorage.setItem('pha-theme', next);
    themeIcon.textContent = next === 'dark' ? '☀' : '☾';
  });

  // 2. Bilingual Support (EN / VI)
  let currentLang = 'en';
  const i18n = {
    en: {
      nav_exp: 'Experience',
      nav_projects: 'Projects',
      nav_skills: 'Tech Stack',
      nav_edu: 'Education',
      nav_contact: 'Contact',
      nav_cv: 'Download CV',
      hero_status: 'Open to AI Software Engineer Opportunities · Hanoi, VN',
      hero_summary: 'Computer and Information Science graduate from VNU University of Science with hands-on experience engineering multi-step LangGraph AI Agents, Document Understanding pipelines (YOLO, PaddleOCR), Explainable AI, and asynchronous FastAPI backends.',
      cta_projects: 'Explore Projects',
      cta_view_cv: 'View Original CV (PDF)',
      console_inspect: 'Inspect profile nodes:',
      metric_1: 'Integrated Mini-Apps Orchestrated via LangGraph',
      metric_2: 'End-to-End AI Systems (Agents, OCR, XAI, Medical CV)',
      metric_3: 'VNU-HUS University-Level Scientific Research (2025)',
      metric_4: 'B.Sc. Computer & Information Science (2022 – 2026)',
      exp_eyebrow: 'Industry Experience',
      exp_title: 'Professional Experience',
      proj_eyebrow: 'Engineering Portfolio',
      proj_title: 'Featured AI Systems & Research',
      filter_all: 'All (4)',
      skills_eyebrow: 'Capabilities',
      skills_title: 'Technical Stack',
      edu_eyebrow: 'Academic Background',
      edu_title: 'Education & Honors',
      edu_major: 'Bachelor of Computer and Information Science',
      award_1_title: 'Third Prize — University-Level Scientific Research',
      award_2_desc: 'Certified Academic & Technical English',
      contact_eyebrow: 'Get In Touch',
      contact_title: "Let's Build Intelligent AI Products",
      contact_desc: 'Available for AI Software Engineer, Agentic Backend, and Computer Vision roles in Hanoi or remote.'
    },
    vi: {
      nav_exp: 'Kinh nghiệm',
      nav_projects: 'Dự án',
      nav_skills: 'Kỹ năng',
      nav_edu: 'Học vấn',
      nav_contact: 'Liên hệ',
      nav_cv: 'Tải CV (PDF)',
      hero_status: 'Sẵn sàng cho vị trí AI Software Engineer · Hà Nội, VN',
      hero_summary: 'Cử nhân Máy tính và Khoa học Thông tin (ĐHKHTN - ĐHQGHN), có kinh nghiệm thực chiến phát triển hệ thống AI Agent đa bước (LangGraph, LangChain), nhận dạng & số hóa tài liệu (YOLO, PaddleOCR), Explainable AI và dịch vụ backend FastAPI bất đồng bộ.',
      cta_projects: 'Xem dự án tiêu biểu',
      cta_view_cv: 'Xem CV gốc (PDF)',
      console_inspect: 'Truy vấn nhanh hồ sơ:',
      metric_1: 'Mini-Apps được điều phối tự động qua LangGraph',
      metric_2: 'Dự án AI hoàn chỉnh (Agents, OCR, XAI, Medical CV)',
      metric_3: 'Nghiên cứu Khoa học cấp Trường ĐHKHTN (2025)',
      metric_4: 'Cử nhân Máy tính & Khoa học Thông tin (2022 – 2026)',
      exp_eyebrow: 'Kinh nghiệm thực tế',
      exp_title: 'Kinh nghiệm làm việc',
      proj_eyebrow: 'Danh mục dự án',
      proj_title: 'Hệ thống AI & Nghiên cứu tiêu biểu',
      filter_all: 'Tất cả (4)',
      skills_eyebrow: 'Năng lực kỹ thuật',
      skills_title: 'Công nghệ & Công cụ',
      edu_eyebrow: 'Nền tảng học thuật',
      edu_title: 'Học vấn & Giải thưởng',
      edu_major: 'Cử nhân ngành Máy tính và Khoa học Thông tin',
      award_1_title: 'Giải Ba — Nghiên cứu Khoa học Sinh viên cấp Trường',
      award_2_desc: 'Chứng chỉ Tiếng Anh VNU-EPT bậc B1',
      contact_eyebrow: 'Kết nối',
      contact_title: 'Sẵn sàng đồng hành phát triển sản phẩm AI',
      contact_desc: 'Tìm kiếm cơ hội AI Software Engineer, AI Agent Backend và Computer Vision tại Hà Nội hoặc làm việc từ xa.'
    }
  };

  const agentResponses = {
    en: {
      overview: '<strong>Phạm Hoàng Anh</strong> builds production-oriented AI systems bridging <strong>Agentic workflows</strong> (LangGraph, LangChain, FastAPI, HITL) and <strong>Computer Vision pipelines</strong> (YOLO, PaddleOCR, ResNet, Explainable AI). Previously <strong>AI Intern at Vin Smart Future</strong>.',
      agents: '<strong>AI Agent Concierge for Super App:</strong> Catalog-driven LangGraph agent routing natural-language intents across <strong>12 mini-apps</strong> via centralized OpenAPI specs, stateful FastAPI + SQLAlchemy checkpoints, and Human-in-the-Loop (HITL) transaction safety.',
      vision: '<strong>Computer Vision & Document AI:</strong> Integrated <strong>YOLO, PicoDet, and PaddleOCR</strong> to detect document structures and reconstruct complex layouts; built <strong>ResNet</strong> chest X-ray classifiers and <strong>XAI</strong> focal-region visualizers.',
      internship: '<strong>Vin Smart Future (07/2026 – 10/2026):</strong> AI Intern developing & evaluating multi-step LangGraph/LangChain agent workflows, FastAPI integrations, failure-case diagnostics, and response reliability improvements.',
      contact: '<strong>Direct Contact:</strong> Email <strong>phamhoanganh_t67@hus.edu.vn</strong> · Phone <strong>0354581068</strong> · Based in <strong>Hanoi, Vietnam</strong>. Click any contact chip on the left to copy instantly.'
    },
    vi: {
      overview: '<strong>Phạm Hoàng Anh</strong> tập trung phát triển các hệ thống AI thực tiễn kết hợp <strong>AI Agent đa tác vụ</strong> (LangGraph, LangChain, FastAPI, HITL) và <strong>Thị giác máy tính</strong> (YOLO, PaddleOCR, ResNet, Explainable AI). Từng thực tập AI tại <strong>Vin Smart Future</strong>.',
      agents: '<strong>AI Agent Concierge cho Super App:</strong> Điều phối ý định người dùng qua <strong>12 mini-apps</strong> bằng LangGraph & OpenAPI tập trung, quản lý checkpoint bất đồng bộ với FastAPI + SQLAlchemy và xác thực Human-in-the-Loop (HITL) cho giao dịch nhạy cảm.',
      vision: '<strong>Computer Vision & Document AI:</strong> Kết hợp <strong>YOLO, PicoDet và PaddleOCR</strong> để phân tích bố cục và tái tạo định dạng tài liệu phức tạp; xây dựng mô hình <strong>ResNet</strong> phân loại X-quang phổi và pipeline <strong>XAI</strong> giải thích vùng trọng tâm.',
      internship: '<strong>Vin Smart Future (07/2026 – 10/2026):</strong> Thực tập sinh AI phát triển & đánh giá workflow AI Agent với Python, LangGraph, FastAPI; phân tích failure cases và tối ưu độ tin cậy thực thi tác vụ.',
      contact: '<strong>Thông tin liên hệ:</strong> Email <strong>phamhoanganh_t67@hus.edu.vn</strong> · SĐT <strong>0354581068</strong> · Khu vực <strong>Hà Nội, Việt Nam</strong>. Nhấn trực tiếp vào email/SĐT để sao chép.'
    }
  };

  const langBtn = document.getElementById('lang-toggle');
  const langLabel = document.getElementById('lang-label');
  let activePrompt = 'overview';

  function applyLanguage(lang) {
    currentLang = lang;
    langLabel.textContent = lang === 'en' ? 'VI' : 'EN';
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (i18n[lang][key]) {
        el.textContent = i18n[lang][key];
      }
    });
    renderConsole(activePrompt, false);
  }

  langBtn.addEventListener('click', () => {
    applyLanguage(currentLang === 'en' ? 'vi' : 'en');
  });

  // 3. Interactive Agent Console
  const queryEl = document.getElementById('console-query');
  const answerEl = document.getElementById('console-answer');
  const traceNodes = document.querySelectorAll('.trace-node');

  function renderConsole(promptKey, animate = true) {
    activePrompt = promptKey;
    queryEl.textContent = `> query("${promptKey}")`;

    if (!animate) {
      answerEl.innerHTML = agentResponses[currentLang][promptKey];
      return;
    }

    traceNodes.forEach((n) => n.classList.remove('active'));
    answerEl.style.opacity = '0.45';

    traceNodes.forEach((node, idx) => {
      setTimeout(() => node.classList.add('active'), idx * 110);
    });

    setTimeout(() => {
      answerEl.innerHTML = agentResponses[currentLang][promptKey];
      answerEl.style.opacity = '1';
    }, 240);
  }

  document.querySelectorAll('.prompt-chip').forEach((chip) => {
    chip.addEventListener('click', () => {
      document.querySelectorAll('.prompt-chip').forEach((c) => c.classList.remove('active'));
      chip.classList.add('active');
      renderConsole(chip.getAttribute('data-prompt'), true);
    });
  });

  // 4. Project Domain Filter
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      const filter = btn.getAttribute('data-filter');

      projectCards.forEach((card) => {
        const cats = card.getAttribute('data-category').split(' ');
        if (filter === 'all' || cats.includes(filter)) {
          card.classList.remove('hidden');
        } else {
          card.classList.add('hidden');
        }
      });
    });
  });

  // 5. Copy to Clipboard Toast
  const toast = document.getElementById('toast');
  let toastTimer = null;

  function showToast(msg) {
    toast.textContent = msg;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 2200);
  }

  document.querySelectorAll('[data-copy]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const value = btn.getAttribute('data-copy');
      try {
        await navigator.clipboard.writeText(value);
        showToast(currentLang === 'en' ? `Copied: ${value}` : `Đã sao chép: ${value}`);
      } catch {
        showToast(value);
      }
    });
  });

  // 6. Lightweight Neural Graph Canvas Background
  const canvas = document.getElementById('neural-canvas');
  const ctx = canvas.getContext('2d');
  let width = 0;
  let height = 0;
  let nodes = [];

  function resize() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
    const count = Math.min(38, Math.floor((width * height) / 38000));
    nodes = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.32,
      vy: (Math.random() - 0.5) * 0.32,
      r: Math.random() * 1.6 + 1
    }));
  }

  function draw() {
    ctx.clearRect(0, 0, width, height);
    const isLight = root.getAttribute('data-theme') === 'light';
    const dotColor = isLight ? 'rgba(2, 132, 199, 0.35)' : 'rgba(56, 189, 248, 0.4)';

    for (let i = 0; i < nodes.length; i++) {
      const a = nodes[i];
      a.x += a.vx;
      a.y += a.vy;
      if (a.x < 0 || a.x > width) a.vx *= -1;
      if (a.y < 0 || a.y > height) a.vy *= -1;

      ctx.beginPath();
      ctx.arc(a.x, a.y, a.r, 0, Math.PI * 2);
      ctx.fillStyle = dotColor;
      ctx.fill();

      for (let j = i + 1; j < nodes.length; j++) {
        const b = nodes[j];
        const dx = a.x - b.x;
        const dy = a.y - b.y;
        const dist = Math.hypot(dx, dy);
        if (dist < 145) {
          const alpha = (1 - dist / 145) * (isLight ? 0.14 : 0.18);
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.strokeStyle = isLight
            ? `rgba(79, 70, 229, ${alpha})`
            : `rgba(56, 189, 248, ${alpha})`;
          ctx.lineWidth = 0.8;
          ctx.stroke();
        }
      }
    }
    requestAnimationFrame(draw);
  }

  window.addEventListener('resize', resize);
  resize();
  draw();
})();
