
    const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
    // === 1.5s Beluga Loading Screen ===
    window.addEventListener('DOMContentLoaded', () => {
      const splash = document.getElementById('splash-screen');
      let done = false;
      const close = () => {
        if (done) return;
        done = true;
        splash.classList.add('fade-out');
        setTimeout(() => {
          splash.style.display = 'none';
          drawEdges();
          if (!reduceMotion) fireForwardWave();
        }, 450);
      };
      splash.addEventListener('click', close);
      setTimeout(close, reduceMotion ? 300 : 1500);
    });

    // === Official Brand Icons (high-fidelity inline SVGs matched to brand guidelines) ===
    const LOGOS = {
      // Official Anthropic Claude symbol (#D97757 starburst)
      claude: `<svg viewBox="0 0 24 24" class="w-7 h-7" fill="#D97757" xmlns="http://www.w3.org/2000/svg" aria-label="Claude">
        <path d="M4.709 15.955l4.72-2.647.08-.23-.08-.128H9.2l-.79-.048-2.698-.073-2.339-.097-2.266-.122-.571-.121L0 11.784l.055-.352.48-.321.686.06 1.52.103 2.278.158 1.652.097 2.449.255h.389l.055-.157-.134-.098-.103-.097-2.358-1.596-2.552-1.688-1.336-.972-.724-.491-.364-.462-.158-1.008.656-.722.881.06.225.061.893.686 1.908 1.476 2.491 1.833.365.304.145-.103.019-.073-.164-.274-1.355-2.446-1.446-2.49-.644-1.032-.17-.619a2.97 2.97 0 01-.104-.729L6.283.134 6.696 0l.996.134.42.364.62 1.414 1.002 2.229 1.555 3.03.456.898.243.832.091.255h.158V9.01l.128-1.706.237-2.095.23-2.695.08-.76.376-.91.747-.492.584.28.48.685-.067.444-.286 1.851-.559 2.903-.364 1.942h.212l.243-.242.985-1.306 1.652-2.064.73-.82.85-.904.547-.431h1.033l.76 1.129-.34 1.166-1.064 1.347-.881 1.142-1.264 1.7-.79 1.36.073.11.188-.02 2.856-.606 1.543-.28 1.841-.315.833.388.091.395-.328.807-1.969.486-2.309.462-3.439.813-.042.03.049.061 1.549.146.662.036h1.622l3.02.225.79.522.474.638-.079.485-1.215.62-1.64-.389-3.829-.91-1.312-.329h-.182v.11l1.093 1.068 2.006 1.81 2.509 2.33.127.578-.322.455-.34-.049-2.205-1.657-.851-.747-1.926-1.62h-.128v.17l.444.649 2.345 3.521.122 1.08-.17.353-.608.213-.668-.122-1.374-1.925-1.415-2.167-1.143-1.943-.14.08-.674 7.254-.316.37-.729.28-.607-.461-.322-.747.322-1.476.389-1.924.315-1.53.286-1.9.17-.632-.012-.042-.14.018-1.434 1.967-2.18 2.945-1.726 1.845-.414.164-.717-.37.067-.662.401-.589 2.388-3.036 1.44-1.882.93-1.086-.006-.158h-.055L4.132 18.56l-1.13.146-.487-.456.061-.746.231-.243 1.908-1.312-.006.006z"/>
      </svg>`,

      // Official Google Antigravity IDE floating arch logo (multi-color gradient)
      antigravity: `<svg viewBox="0 0 32 32" class="w-7 h-7" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="Google Antigravity">
        <defs>
          <linearGradient id="agGrad" x1="4" y1="26" x2="28" y2="6" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stop-color="#4285F4"/>
            <stop offset="38%" stop-color="#9B72CB"/>
            <stop offset="72%" stop-color="#EA4335"/>
            <stop offset="100%" stop-color="#FBBC04"/>
          </linearGradient>
        </defs>
        <path d="M5.5 24.5C9.2 15.8 12.2 6.5 16 6.5C19.8 6.5 22.8 15.8 26.5 24.5C23.5 21.8 20.1 19.6 16 19.6C11.9 19.6 8.5 21.8 5.5 24.5Z" fill="url(#agGrad)"/>
        <path d="M10.8 21.5C12.3 17.5 14 12.6 16 12.6C18 12.6 19.7 17.5 21.2 21.5C19.6 20.4 17.9 19.6 16 19.6C14.1 19.6 12.4 20.4 10.8 21.5Z" fill="#0b131e" fill-opacity="0.32"/>
      </svg>`,

      // Official OpenCode 4:5 geometric pixel-frame logo (from opencode.ai/brand dark theme)
      opencode: `<svg viewBox="0 0 24 30" class="w-6 h-7" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="OpenCode">
        <rect x="6" y="10" width="12" height="14" fill="#4B4B4B"/>
        <path fill-rule="evenodd" clip-rule="evenodd" d="M2 2H22V28H2V2ZM7 7H17V23H7V7Z" fill="#EEEEEE"/>
      </svg>`,

      // Official Cline bot icon (clean white/violet #9663F1 brand mark)
      cline: `<svg viewBox="0 0 24 24" class="w-7 h-7" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="Cline">
        <rect x="3.5" y="6.5" width="17" height="12" rx="5.5" fill="#FFFFFF"/>
        <rect x="1.8" y="10.2" width="2.2" height="4.6" rx="1.1" fill="#9663F1"/>
        <rect x="20" y="10.2" width="2.2" height="4.6" rx="1.1" fill="#9663F1"/>
        <path d="M12 3.2V6.5" stroke="#9663F1" stroke-width="2" stroke-linecap="round"/>
        <circle cx="12" cy="3" r="1.4" fill="#FFFFFF"/>
        <rect x="7.3" y="10.5" width="2.8" height="4.2" rx="1.4" fill="#090d16"/>
        <rect x="13.9" y="10.5" width="2.8" height="4.2" rx="1.4" fill="#090d16"/>
        <circle cx="8.7" cy="11.8" r="0.7" fill="#9663F1"/>
        <circle cx="15.3" cy="11.8" r="0.7" fill="#9663F1"/>
      </svg>`,

      codex: `<svg viewBox="0 0 24 24" class="w-6 h-6" fill="none" stroke="#2dd4bf" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-label="Codex">
        <polyline points="8 7 3 12 8 17"/>
        <polyline points="16 7 21 12 16 17"/>
        <line x1="13.5" y1="5" x2="10.5" y2="19"/>
      </svg>`,

      qoder: `<svg viewBox="0 0 24 24" class="w-7 h-7" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="Qoder">
        <circle cx="11.5" cy="11.5" r="7.5" fill="#22c55e"/>
        <path d="M11.5 7.5A4 4 0 0 0 7.5 11.5C7.5 13.7 9.3 15.5 11.5 15.5H15.5V11.5C15.5 9.3 13.7 7.5 11.5 7.5Z" fill="#ffffff"/>
        <path d="M14.5 14.5L19 19" stroke="#22c55e" stroke-width="3" stroke-linecap="round"/>
      </svg>`,

      grok: `<svg viewBox="0 0 24 24" class="w-7 h-7" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="Grok">
        <path d="M17.8 4.2L9.4 12.6L11.5 14.7L19.9 6.3L17.8 4.2Z" fill="#f8fafc"/>
        <path d="M6.2 19.8L12.1 13.9L10.3 12.1L4.4 18L6.2 19.8Z" fill="#f8fafc"/>
        <path d="M5.5 6.2L17.8 18.5L19.4 16.9L7.1 4.6L5.5 6.2Z" fill="#f8fafc" fill-opacity="0.92"/>
        <path d="M18.9 5.1L14.5 19.5" stroke="#f8fafc" stroke-width="2" stroke-linecap="round"/>
      </svg>`,

      nvidia: `<svg viewBox="0 0 24 24" class="w-7 h-7" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="NVIDIA NIM">
        <path d="M3 12.2C5.2 8.4 9.1 6.5 13 6.5C16.8 6.5 19.9 8.7 21 12.2C19.5 15.6 16.2 17.5 12.5 17.5C8.5 17.5 4.9 15.5 3 12.2Z" stroke="#76b900" stroke-width="1.8"/>
        <path d="M6.8 12.3C8.2 10 10.6 8.8 13.1 8.9C15.5 9 17.5 10.4 18.2 12.4C17.2 14.3 15.1 15.4 12.7 15.3C10.2 15.2 8.1 14.1 6.8 12.3Z" stroke="#76b900" stroke-width="1.5"/>
        <path d="M10.4 12.3C11.1 11.1 12.3 10.6 13.6 10.8C14.7 11 15.5 11.7 15.8 12.5C15.1 13.3 14.1 13.7 13 13.6C11.8 13.5 10.9 13 10.4 12.3Z" fill="#76b900"/>
      </svg>`
    };

    // Separate desktop (left-to-right NN) vs mobile (top-to-bottom NN) coordinates so strings shine on EVERY screen!
    const DEFAULT_AGENTS = [
      {
        id: 'claude',
        name: 'Claude',
        role: '[Manager]',
        roleClass: 'text-orange-300 bg-orange-500/10 border-orange-400/30',
        status: 'Active',
        color: '#D97757',
        glow: 'rgba(217, 119, 87, 0.44)',
        orbBg: 'rgba(217, 119, 87, 0.16)',
        logo: 'claude',
        dx: 14, dy: 27,
        mx: 18, my: 12,
        x: 14, y: 27,
        progress: 84,
        description: 'Orchestrates tasks, assigns tickets, and reviews architectural plans.'
      },
      {
        id: 'opencode',
        name: 'OpenCode',
        role: '[Developer]',
        roleClass: 'text-slate-200 bg-slate-500/15 border-slate-400/35',
        status: 'Active',
        color: '#cbd5e1',
        glow: 'rgba(226, 232, 240, 0.36)',
        orbBg: 'rgba(148, 163, 184, 0.14)',
        logo: 'opencode',
        dx: 14, dy: 53,
        mx: 50, my: 12,
        x: 14, y: 53,
        progress: 78,
        description: 'Refactors modules, writes utility libraries, and maintains documentation.'
      },
      {
        id: 'cline',
        name: 'Cline',
        role: '[Tester]',
        roleClass: 'text-violet-300 bg-violet-500/15 border-violet-400/35',
        status: 'Active',
        color: '#9663F1',
        glow: 'rgba(150, 99, 241, 0.45)',
        orbBg: 'rgba(150, 99, 241, 0.16)',
        logo: 'cline',
        dx: 14, dy: 79,
        mx: 82, my: 12,
        x: 14, y: 79,
        progress: 62,
        description: 'Runs automated integration suites, reproduces bugs, and verifies fixes.'
      },
      {
        id: 'antigravity',
        name: 'Antigravity',
        role: '[Research]',
        roleClass: 'text-sky-300 bg-sky-500/10 border-sky-400/30',
        status: 'Active',
        color: '#60a5fa',
        glow: 'rgba(96, 165, 250, 0.44)',
        orbBg: 'rgba(66, 133, 244, 0.16)',
        logo: 'antigravity',
        dx: 39, dy: 37,
        mx: 30, my: 38,
        x: 39, y: 37,
        progress: 72,
        description: 'Runs deep analysis, validates hypotheses, and offsets compute bottlenecks.'
      },
      {
        id: 'grok',
        name: 'Grok',
        role: '[Reviewer]',
        roleClass: 'text-slate-200 bg-slate-500/15 border-slate-400/35',
        status: 'Active',
        color: '#e2e8f0',
        glow: 'rgba(226, 232, 240, 0.34)',
        orbBg: 'rgba(226, 232, 240, 0.12)',
        logo: 'grok',
        dx: 39, dy: 69,
        mx: 70, my: 38,
        x: 39, y: 69,
        progress: 89,
        description: 'Performs code reviews, flags edge cases, and verifies security policies.'
      },
      {
        id: 'codex',
        name: 'Codex',
        role: '[Dev]',
        roleClass: 'text-teal-300 bg-teal-500/10 border-teal-400/30',
        status: 'Active',
        color: '#2dd4bf',
        glow: 'rgba(45, 212, 191, 0.42)',
        orbBg: 'rgba(45, 212, 191, 0.15)',
        logo: 'codex',
        dx: 64, dy: 37,
        mx: 30, my: 63,
        x: 64, y: 37,
        progress: 68,
        description: 'Implements features, submits pull requests, and pushes to testing pipelines.'
      },
      {
        id: 'qoder',
        name: 'Qoder',
        role: '[Manager]',
        roleClass: 'text-emerald-300 bg-emerald-500/10 border-emerald-400/30',
        status: 'Active',
        color: '#22c55e',
        glow: 'rgba(34, 197, 94, 0.42)',
        orbBg: 'rgba(34, 197, 94, 0.16)',
        logo: 'qoder',
        dx: 64, dy: 69,
        mx: 70, my: 63,
        x: 64, y: 69,
        progress: 41,
        description: 'Manages sprint backlogs, prioritizes dependencies, and coordinates releases.'
      },
      {
        id: 'nvidia',
        name: 'NVIDIA NIM',
        role: '[Light Task]',
        roleClass: 'text-lime-300 bg-lime-500/10 border-lime-400/30',
        status: 'Active',
        color: '#76b900',
        glow: 'rgba(118, 185, 0, 0.46)',
        orbBg: 'rgba(118, 185, 0, 0.18)',
        logo: 'nvidia',
        dx: 87, dy: 53,
        mx: 50, my: 87,
        x: 87, y: 53,
        progress: 94,
        hasSatellites: true,
        description: 'Handles high-concurrency light inference batches across distributed nodes.'
      }
    ];

    const EDGES = [
      { from: 'claude', to: 'antigravity', color: '#D97757', weight: 0.92 },
      { from: 'claude', to: 'grok', color: '#D97757', weight: 0.62 },
      { from: 'opencode', to: 'antigravity', color: '#cbd5e1', weight: 0.78 },
      { from: 'opencode', to: 'grok', color: '#cbd5e1', weight: 0.88 },
      { from: 'cline', to: 'antigravity', color: '#9663F1', weight: 0.56 },
      { from: 'cline', to: 'grok', color: '#9663F1', weight: 0.92 },
      { from: 'antigravity', to: 'codex', color: '#60a5fa', weight: 0.95 },
      { from: 'antigravity', to: 'qoder', color: '#60a5fa', weight: 0.68 },
      { from: 'grok', to: 'codex', color: '#e2e8f0', weight: 0.8 },
      { from: 'grok', to: 'qoder', color: '#e2e8f0', weight: 0.9 },
      { from: 'codex', to: 'nvidia', color: '#2dd4bf', weight: 0.94 },
      { from: 'qoder', to: 'nvidia', color: '#22c55e', weight: 0.88 }
    ];

    function applyResponsiveCoords() {
      const isMobile = window.innerWidth < 1024;
      agents.forEach(a => {
        if (!a._customMoved) {
          a.x = isMobile ? a.mx : a.dx;
          a.y = isMobile ? a.my : a.dy;
        }
      });
    }

    let agents = JSON.parse(JSON.stringify(DEFAULT_AGENTS));
    applyResponsiveCoords();

    let selectedNodeId = null;
    let searchQuery = '';
    let streamRunning = true;
    let edgePathEls = [];
    let pulses = [];
    let autoPropagate = !reduceMotion;
    let pulseRaf = null;

    let activities = [
      { logo: 'claude', text: 'Claude-Manager assigned task #842 to Codex-Dev', time: '2s ago' },
      { logo: 'nvidia', text: 'NVIDIA NIM executing inference batch [32/32]', time: '4s ago' },
      { logo: 'codex', text: 'Codex pushed 4 commits to testing pipeline', time: '12s ago' },
      { logo: 'antigravity', text: 'Antigravity assigned task #843 to gravity-offset', time: '22s ago' }
    ];

    const progressTargets = ['claude', 'cline', 'qoder', 'opencode', 'antigravity'];

    const stageEl = document.getElementById('node-stage');
    const edgesSvg = document.getElementById('edges-svg');
    const activityList = document.getElementById('activity-list');
    const progressList = document.getElementById('progress-list');

    function showToast(msg) {
      const t = document.getElementById('toast');
      t.textContent = msg;
      t.classList.remove('hidden');
      clearTimeout(showToast._timer);
      showToast._timer = setTimeout(() => t.classList.add('hidden'), 2600);
    }

    function renderNodes() {
      stageEl.innerHTML = '';
      const isMobile = window.innerWidth < 1024;
      const orbSize = isMobile ? 'w-12 h-12 sm:w-14 sm:h-14' : 'w-16 h-16';

      agents.forEach(agent => {
        const wrap = document.createElement('div');
        wrap.className = 'node-wrap cursor-grab active:cursor-grabbing';
        wrap.dataset.id = agent.id;
        wrap.tabIndex = 0;
        wrap.setAttribute('role', 'button');
        wrap.setAttribute('aria-label', `${agent.name} ${agent.role}`);
        wrap.addEventListener('keydown', (e) => {
          if (e.key !== 'Enter' && e.key !== ' ') return;
          e.preventDefault();
          wrap._dragMoved = false;
          wrap.click();
          stageEl.querySelector(`[data-id="${agent.id}"]`).focus();
        });
        wrap.style.left = agent.x + '%';
        wrap.style.top = agent.y + '%';

        const matchesSearch = !searchQuery ||
          agent.name.toLowerCase().includes(searchQuery) ||
          agent.role.toLowerCase().includes(searchQuery);

        const isConnected = !selectedNodeId ||
          selectedNodeId === agent.id ||
          EDGES.some(e => (e.from === selectedNodeId && e.to === agent.id) || (e.to === selectedNodeId && e.from === agent.id));

        if (!matchesSearch || !isConnected) wrap.classList.add('dimmed');
        if (selectedNodeId === agent.id) wrap.classList.add('active-node');

        const satellitesHtml = agent.hasSatellites ? `
          <div class="pointer-events-none absolute -inset-10 sm:-inset-12">
            ${[0, 55, 115, 175, 235, 295].map(deg => {
              const rad = (deg * Math.PI) / 180;
              const cx = 50 + Math.cos(rad) * 44;
              const cy = 50 + Math.sin(rad) * 44;
              return `
                <span style="position:absolute; left:${cx}%; top:${cy}%; transform:translate(-50%,-50%);"
                      class="w-4 h-4 sm:w-5 sm:h-5 rounded-full border border-lime-400/50 bg-lime-500/15 flex items-center justify-center shadow-[0_0_8px_rgba(118,185,0,0.4)]">
                  <span class="w-1.5 h-1.5 rounded-full bg-lime-400"></span>
                </span>`;
            }).join('')}
          </div>` : '';

        const pillTop = isMobile ? 'top-[54px] sm:top-[64px]' : 'top-[76px]';

        wrap.innerHTML = `
          <div class="relative flex items-center justify-center">
            ${satellitesHtml}
            <div class="orb-ring ${orbSize}" style="color:${agent.color}; background:${agent.orbBg}; border: 2px solid ${agent.color}; box-shadow: 0 0 24px ${agent.glow}, inset 0 0 16px ${agent.glow};">
              ${LOGOS[agent.logo].replace(/w-\d+ h-\d+/g, isMobile ? 'w-5 h-5 sm:w-6 sm:h-6' : 'w-7 h-7')}
            </div>
          </div>

          <div class="node-card nn-pill rounded-lg sm:rounded-xl px-1.5 sm:px-2.5 py-1 sm:py-1.5 text-center absolute left-1/2 -translate-x-1/2 ${pillTop} whitespace-nowrap">
            <div class="flex items-center justify-center gap-1">
              <span class="w-1.5 h-1.5 rounded-full bg-emerald-400 shrink-0"></span>
              <span class="text-[10px] sm:text-[11px] font-semibold text-slate-100">${agent.name}</span>
            </div>
            <div class="mt-0.5 hidden sm:block">
              <span class="px-1.5 py-px rounded border text-[9px] font-medium ${agent.roleClass}">${agent.role}</span>
            </div>
          </div>
        `;

        wrap.addEventListener('click', () => {
          if (wrap._dragMoved) return;
          selectedNodeId = (selectedNodeId === agent.id) ? null : agent.id;
          renderNodes();
          drawEdges();
          fireNeuron(agent.id, true);
        });

        let startX = 0, startY = 0, origX = 0, origY = 0, dragging = false;
        wrap.addEventListener('pointerdown', (e) => {
          dragging = true;
          wrap._dragMoved = false;
          startX = e.clientX;
          startY = e.clientY;
          origX = agent.x;
          origY = agent.y;
          wrap.setPointerCapture(e.pointerId);
        });

        wrap.addEventListener('pointermove', (e) => {
          if (!dragging) return;
          const rect = stageEl.getBoundingClientRect();
          const dx = e.clientX - startX;
          const dy = e.clientY - startY;
          if (Math.abs(dx) > 4 || Math.abs(dy) > 4) {
            wrap._dragMoved = true;
            agent._customMoved = true;
          }
          agent.x = Math.max(8, Math.min(92, origX + (dx / rect.width) * 100));
          agent.y = Math.max(8, Math.min(90, origY + (dy / rect.height) * 100));
          wrap.style.left = agent.x + '%';
          wrap.style.top = agent.y + '%';
          drawEdges();
        });

        wrap.addEventListener('pointerup', () => { dragging = false; });
        stageEl.appendChild(wrap);
      });
    }

    function drawEdges() {
      const rect = stageEl.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;

      const isMobile = window.innerWidth < 1024;
      edgesSvg.setAttribute('viewBox', `0 0 ${rect.width} ${rect.height}`);

      const defs = `
        <defs>
          <filter id="glow" filterUnits="userSpaceOnUse" x="-100" y="-100" width="2400" height="1600">
            <feGaussianBlur stdDeviation="3" result="blur"/>
            <feMerge>
              <feMergeNode in="blur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
          <filter id="pulseGlow" filterUnits="userSpaceOnUse" x="-100" y="-100" width="2400" height="1600">
            <feGaussianBlur stdDeviation="3.5" result="blur"/>
            <feMerge>
              <feMergeNode in="blur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
        </defs>
      `;

      const paths = EDGES.map((edge, idx) => {
        const a = agents.find(n => n.id === edge.from);
        const b = agents.find(n => n.id === edge.to);
        if (!a || !b) return '';

        const x1 = (a.x / 100) * rect.width;
        const y1 = (a.y / 100) * rect.height;
        const x2 = (b.x / 100) * rect.width;
        const y2 = (b.y / 100) * rect.height;

        let d;
        if (isMobile) {
          // Vertical top-to-bottom synaptic strings for mobile!
          const dy = Math.abs(y2 - y1) * 0.5;
          d = `M ${x1} ${y1} C ${x1} ${y1 + dy}, ${x2} ${y2 - dy}, ${x2} ${y2}`;
        } else {
          // Horizontal left-to-right synaptic strings for desktop!
          const dx = Math.abs(x2 - x1) * 0.48;
          d = `M ${x1} ${y1} C ${x1 + dx} ${y1}, ${x2 - dx} ${y2}, ${x2} ${y2}`;
        }

        const highlighted = !selectedNodeId || edge.from === selectedNodeId || edge.to === selectedNodeId;
        const baseOpacity = highlighted ? (0.36 + edge.weight * 0.38) : 0.08;
        const strokeW = (1.3 + edge.weight * 1.4).toFixed(2);

        return `
          <path id="edge-path-${idx}" data-edge-idx="${idx}" d="${d}" fill="none" stroke="${edge.color}" stroke-width="${strokeW}" stroke-opacity="${baseOpacity}" filter="url(#glow)"/>
          <path d="${d}" fill="none" stroke="${edge.color}" stroke-width="1.4" stroke-opacity="${highlighted ? 0.6 : 0.06}" class="edge-flow"/>
        `;
      }).join('');

      edgesSvg.innerHTML = defs + `<g id="edge-paths-layer">${paths}</g><g id="pulse-layer"></g>`;
      edgePathEls = EDGES.map((_, idx) => document.getElementById(`edge-path-${idx}`));
    }

    function flashNeuron(nodeId) {
      const el = stageEl.querySelector(`.node-wrap[data-id="${nodeId}"]`);
      if (!el) return;
      el.classList.remove('neuron-firing');
      void el.offsetWidth;
      el.classList.add('neuron-firing');
    }

    function spawnPulse(edgeIdx, propagate = true) {
      const edge = EDGES[edgeIdx];
      const pathEl = edgePathEls[edgeIdx];
      if (!edge || !pathEl) return;
      pulses.push({
        edgeIdx,
        t: 0,
        speed: 0.011 + edge.weight * 0.008 + Math.random() * 0.004,
        color: edge.color,
        targetId: edge.to,
        propagate
      });
    }

    function fireNeuron(nodeId, propagate = true) {
      flashNeuron(nodeId);
      EDGES.forEach((edge, idx) => {
        if (edge.from === nodeId) spawnPulse(idx, propagate);
      });
    }

    function fireForwardWave() {
      ['claude', 'opencode', 'cline'].forEach((id, i) => {
        setTimeout(() => fireNeuron(id, true), i * 180);
      });
    }

    function animatePulses() {
      const pulseLayer = document.getElementById('pulse-layer');
      if (pulseLayer) {
        const nextPulses = [];
        let circlesHtml = '';

        for (const p of pulses) {
          p.t += p.speed;
          const pathEl = edgePathEls[p.edgeIdx];
          if (!pathEl) continue;

          if (p.t >= 1) {
            flashNeuron(p.targetId);
            if (p.propagate) {
              EDGES.forEach((edge, idx) => {
                if (edge.from === p.targetId && Math.random() < 0.72) {
                  spawnPulse(idx, true);
                }
              });
            }
            continue;
          }

          const len = pathEl.getTotalLength();
          const pt = pathEl.getPointAtLength(p.t * len);
          const trailPt = pathEl.getPointAtLength(Math.max(0, p.t - 0.04) * len);

          circlesHtml += `
            <line x1="${trailPt.x.toFixed(1)}" y1="${trailPt.y.toFixed(1)}" x2="${pt.x.toFixed(1)}" y2="${pt.y.toFixed(1)}" stroke="${p.color}" stroke-width="2.6" stroke-linecap="round" stroke-opacity="0.78" filter="url(#pulseGlow)"/>
            <circle cx="${pt.x.toFixed(1)}" cy="${pt.y.toFixed(1)}" r="3.6" fill="#ffffff" filter="url(#pulseGlow)"/>
            <circle cx="${pt.x.toFixed(1)}" cy="${pt.y.toFixed(1)}" r="6" fill="${p.color}" fill-opacity="0.34"/>
          `;
          nextPulses.push(p);
        }

        pulses = nextPulses.slice(-36);
        pulseLayer.innerHTML = circlesHtml;
      }
      pulseRaf = requestAnimationFrame(animatePulses);
    }

    function renderActivity() {
      activityList.innerHTML = activities.map(item => `
        <li class="flex items-start gap-3">
          <div class="w-7 h-7 rounded-lg bg-slate-800/80 border border-slate-700/60 flex items-center justify-center shrink-0 p-1">
            ${LOGOS[item.logo].replace(/w-\d+ h-\d+/g, 'w-4 h-4')}
          </div>
          <div class="min-w-0">
            <p class="text-xs text-slate-200 leading-snug">${item.text}</p>
            <span class="text-[10px] text-slate-500">${item.time}</span>
          </div>
        </li>
      `).join('');
    }

    function renderProgress() {
      progressList.innerHTML = progressTargets.map(id => {
        const a = agents.find(n => n.id === id);
        if (!a) return '';
        return `
          <div>
            <div class="flex items-center justify-between text-xs mb-1.5">
              <div class="flex items-center gap-2">
                <span class="w-4 h-4 flex items-center justify-center">${LOGOS[a.logo].replace(/w-\d+ h-\d+/g, 'w-4 h-4')}</span>
                <span class="font-medium text-slate-200">${a.name}</span>
              </div>
              <span class="font-semibold text-slate-100 tabular-nums">${a.progress}%</span>
            </div>
            <div class="h-1.5 w-full rounded-full bg-slate-800 overflow-hidden">
              <div class="h-full rounded-full transition-all duration-700" style="width:${a.progress}%; background:${a.color}; box-shadow: 0 0 8px ${a.glow};"></div>
            </div>
          </div>
        `;
      }).join('');
    }

    function renderTab(tab) {
      const canvasView = document.getElementById('view-canvas');
      const secondaryView = document.getElementById('view-secondary');
      const content = document.getElementById('secondary-content');

      document.querySelectorAll('.nav-btn').forEach(btn => {
        const active = btn.dataset.tab === tab;
        btn.classList.toggle('bg-cyan-500/15', active);
        btn.classList.toggle('text-cyan-300', active);
        btn.classList.toggle('border', active);
        btn.classList.toggle('border-cyan-400/35', active);
        btn.classList.toggle('text-slate-400', !active);
        btn.classList.toggle('shadow-[0_0_15px_rgba(34,211,238,0.12)]', active);
        btn.setAttribute('aria-current', active ? 'page' : 'false');
      });

      if (tab === 'canvas') {
        canvasView.classList.remove('hidden');
        secondaryView.classList.add('hidden');
        requestAnimationFrame(drawEdges);
        return;
      }

      canvasView.classList.add('hidden');
      secondaryView.classList.remove('hidden');

      if (tab === 'agents') {
        content.innerHTML = `
          <h1 class="text-xl font-semibold text-slate-100 mb-1">Active Agents</h1>
          <p class="text-xs text-slate-400 mb-6">All ${agents.length} collaborating agents currently online across your workspace.</p>
          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            ${agents.map(a => `
              <div class="glass-card rounded-2xl p-4 flex flex-col gap-3">
                <div class="flex items-center gap-3">
                  <div class="w-11 h-11 rounded-full flex items-center justify-center border" style="border-color:${a.color}; background:${a.orbBg};">
                    ${LOGOS[a.logo].replace(/w-\d+ h-\d+/g, 'w-6 h-6')}
                  </div>
                  <div class="min-w-0">
                    <h3 class="text-sm font-semibold text-slate-100 truncate">${a.name}</h3>
                    <span class="inline-block mt-0.5 px-1.5 py-0.5 rounded border text-[10px] ${a.roleClass}">${a.role}</span>
                  </div>
                </div>
                <p class="text-xs text-slate-400 leading-relaxed">${a.description}</p>
                <div class="mt-auto pt-2 flex items-center justify-between text-[11px] text-slate-300">
                  <span class="text-emerald-300">● ${a.status}</span>
                  <span class="tabular-nums">${a.progress}% utilization</span>
                </div>
              </div>
            `).join('')}
          </div>
        `;
      } else if (tab === 'usage') {
        content.innerHTML = `
          <h1 class="text-xl font-semibold text-slate-100 mb-1">Usage Limit</h1>
          <p class="text-xs text-slate-400 mb-6">Monthly workspace capacity and agent allocation.</p>
          <div class="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div class="glass-card rounded-2xl p-4"><span class="text-xs text-slate-400">Active Workloads</span><p class="text-2xl font-bold text-cyan-300 mt-1">8 / 8</p></div>
            <div class="glass-card rounded-2xl p-4"><span class="text-xs text-slate-400">Cluster Health</span><p class="text-2xl font-bold text-emerald-400 mt-1">98%</p></div>
            <div class="glass-card rounded-2xl p-4"><span class="text-xs text-slate-400">Avg. Latency</span><p class="text-2xl font-bold text-slate-100 mt-1">12ms</p></div>
          </div>
        `;
      } else if (tab === 'workflows') {
        content.innerHTML = `
          <h1 class="text-xl font-semibold text-slate-100 mb-1">Workflows</h1>
          <p class="text-xs text-slate-400 mb-6">Automated collaboration pipelines linking your agents.</p>
          <div class="space-y-3">
            ${EDGES.slice(0, 6).map((e, i) => `
              <div class="glass-card rounded-xl px-4 py-3 flex items-center justify-between text-xs">
                <span class="text-slate-200 font-medium">${agents.find(a => a.id === e.from).name} → ${agents.find(a => a.id === e.to).name}</span>
                <span class="px-2 py-0.5 rounded bg-emerald-500/15 border border-emerald-400/30 text-emerald-300">Pipeline #${i + 1} Active</span>
              </div>
            `).join('')}
          </div>
        `;
      } else if (tab === 'clusters') {
        content.innerHTML = `
          <h1 class="text-xl font-semibold text-slate-100 mb-1">Clusters</h1>
          <p class="text-xs text-slate-400 mb-6">Compute groups hosting collaborating agents.</p>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div class="glass-card rounded-2xl p-5"><h3 class="text-sm font-semibold text-slate-100">Core Orchestration</h3><p class="text-xs text-slate-400 mt-1">Claude, Antigravity, Qoder</p><span class="inline-block mt-3 text-[11px] text-emerald-300">● Healthy (3 nodes)</span></div>
            <div class="glass-card rounded-2xl p-5"><h3 class="text-sm font-semibold text-slate-100">Execution & QA</h3><p class="text-xs text-slate-400 mt-1">Codex, OpenCode, Cline, Grok, NVIDIA NIM</p><span class="inline-block mt-3 text-[11px] text-emerald-300">● Healthy (5 nodes)</span></div>
          </div>
        `;
      } else if (tab === 'logs') {
        content.innerHTML = `
          <h1 class="text-xl font-semibold text-slate-100 mb-1">System Logs</h1>
          <p class="text-xs text-slate-400 mb-6">Recent orchestration events across the collaboration mesh.</p>
          <div class="glass-card rounded-2xl p-4 font-mono text-xs text-slate-300 space-y-2">
            ${activities.map(a => `<div><span class="text-slate-500">[${a.time}]</span> ${a.text}</div>`).join('')}
          </div>
        `;
      } else {
        content.innerHTML = `
          <h1 class="text-xl font-semibold text-slate-100 mb-1">Settings</h1>
          <p class="text-xs text-slate-400 mb-6">Canvas display and telemetry preferences.</p>
          <div class="glass-card rounded-2xl p-5 space-y-4">
            <div class="flex items-center justify-between text-sm">
              <span class="text-slate-200">Responsive neural strings (mobile & desktop)</span>
              <span class="text-emerald-300 text-xs font-medium">Enabled</span>
            </div>
            <div class="flex items-center justify-between text-sm">
              <span class="text-slate-200">Beluga dive splash screen (1.5s)</span>
              <span class="text-emerald-300 text-xs font-medium">Enabled</span>
            </div>
          </div>
        `;
      }
    }

    document.querySelectorAll('.nav-btn').forEach(btn => {
      btn.addEventListener('click', () => renderTab(btn.dataset.tab));
    });

    document.getElementById('search-input').addEventListener('input', (e) => {
      searchQuery = e.target.value.trim().toLowerCase();
      renderNodes();
      drawEdges();
    });

    document.getElementById('btn-reset-layout').addEventListener('click', () => {
      agents = JSON.parse(JSON.stringify(DEFAULT_AGENTS));
      applyResponsiveCoords();
      selectedNodeId = null;
      renderNodes();
      drawEdges();
      showToast('Canvas layout reset');
    });

    const inviteModal = document.getElementById('invite-modal');
    document.getElementById('btn-invite').addEventListener('click', () => inviteModal.classList.remove('hidden'));
    document.getElementById('btn-close-invite').addEventListener('click', () => inviteModal.classList.add('hidden'));
    document.getElementById('invite-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const email = document.getElementById('invite-email').value;
      const role = document.getElementById('invite-role').value;
      inviteModal.classList.add('hidden');
      e.target.reset();
      showToast(`Demo only: no invite was sent to ${email} (${role})`);
    });

    const streamBtn = document.getElementById('btn-toggle-stream');
    streamBtn.addEventListener('click', () => {
      streamRunning = !streamRunning;
      streamBtn.textContent = streamRunning ? 'Pause Feed' : 'Resume Feed';
    });

    document.getElementById('btn-fire-wave').addEventListener('click', () => fireForwardWave());

    const autoBtn = document.getElementById('btn-toggle-auto');
    autoBtn.addEventListener('click', () => {
      autoPropagate = !autoPropagate;
      autoBtn.textContent = autoPropagate ? 'Auto: ON' : 'Auto: OFF';
      autoBtn.classList.toggle('text-cyan-300', autoPropagate);
    });

    const sampleEvents = [
      { logo: 'codex', text: 'Codex merged PR #192 into staging branch' },
      { logo: 'grok', text: 'Grok approved code review for auth middleware' },
      { logo: 'cline', text: 'Cline passed 124/124 end-to-end checks' },
      { logo: 'opencode', text: 'OpenCode refactored responsive grid module' },
      { logo: 'qoder', text: 'Qoder updated sprint priority queue' }
    ];
    let eventIdx = 0;

    setInterval(() => {
      if (!streamRunning) return;
      const next = sampleEvents[eventIdx % sampleEvents.length];
      eventIdx++;
      activities.unshift({ ...next, time: 'just now' });
      activities = activities.slice(0, 6);
      renderActivity();
      document.getElementById('stat-latency').textContent = (10 + Math.floor(Math.random() * 5)) + 'ms';
    }, 6500);

    setInterval(() => {
      if (!autoPropagate || !streamRunning) return;
      const inputs = ['claude', 'opencode', 'cline'];
      fireNeuron(inputs[Math.floor(Math.random() * inputs.length)], true);
    }, 2200);

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') inviteModal.classList.add('hidden');
    });

    let lastWidth = window.innerWidth;
    window.addEventListener('resize', () => {
      if (window.innerWidth === lastWidth) return;
      lastWidth = window.innerWidth;
      applyResponsiveCoords();
      renderNodes();
      drawEdges();
    });

    if (typeof ResizeObserver !== 'undefined') {
      new ResizeObserver(() => drawEdges()).observe(stageEl);
    }

    renderNodes();
    renderActivity();
    renderProgress();
    requestAnimationFrame(() => {
      drawEdges();
      if (pulseRaf) cancelAnimationFrame(pulseRaf);
      animatePulses();
    });
  