/**
 * ============================================================================
 * GAWE DEWE STUDIO — ARENA LATIHAN CODING GAME ANAK (INTERACTIVE ENGINE)
 * ============================================================================
 * Fitur:
 * 1. Mode 1: Misi Logika Robot 6 Level (Sequence, Turn, Jump, Loop) + Live C#/Luau Translator
 * 2. Mode 2: Mini Game Maker Sandbox (Live Variable Tuning: Speed, Jump, Gravity, Stars, Color)
 * 3. Efek Suara Chiptune ramah anak via Web Audio API (tanpa file audio eksternal)
 */

/* ============================================================================
   SOUND EFFECTS (WEB AUDIO API SYNTH)
   ============================================================================ */
let soundEnabled = true;
let audioCtx = null;

function playTone(freq, duration = 0.1, type = "sine", gainVal = 0.08) {
  if (!soundEnabled) return;
  try {
    if (!audioCtx) {
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      if (!AudioContextClass) return;
      audioCtx = new AudioContextClass();
    }
    if (audioCtx.state === "suspended") {
      audioCtx.resume();
    }
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
    gain.gain.setValueAtTime(gainVal, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + duration);
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start();
    osc.stop(audioCtx.currentTime + duration);
  } catch {
    // Ignore audio restriction errors
  }
}

function sfxClick() { playTone(520, 0.06, "triangle", 0.07); }
function sfxStep() { playTone(360, 0.08, "sine", 0.07); }
function sfxJump() {
  playTone(400, 0.08, "square", 0.05);
  setTimeout(() => playTone(620, 0.1, "square", 0.05), 55);
}
function sfxCoin() {
  playTone(784, 0.08, "triangle", 0.09);
  setTimeout(() => playTone(1046, 0.16, "triangle", 0.09), 70);
}
function sfxWin() {
  [523, 659, 784, 1046].forEach((f, i) => {
    setTimeout(() => playTone(f, 0.16, "triangle", 0.1), i * 95);
  });
}
function sfxFail() {
  playTone(240, 0.15, "sawtooth", 0.07);
  setTimeout(() => playTone(170, 0.22, "sawtooth", 0.07), 130);
}

/* ============================================================================
   LEVEL DEFINITIONS (6x6 GRID: '.' floor, 'W' wall, 'H' lava/water, 'C' coin, 'G' goal)
   ============================================================================ */
const PUZZLE_LEVELS = [
  {
    id: 1,
    title: "Langkah Pertama Bobo",
    desc: "Susun perintah Maju() agar Bobo mengambil Koin Emas dan masuk ke Portal Bintang!",
    idealBlocks: 3,
    start: { x: 1, y: 2, dir: 0 }, // 0: Right, 1: Down, 2: Left, 3: Up
    grid: [
      "WWWWWW",
      "W....W",
      "W.C.GW",
      "W....W",
      "W....W",
      "WWWWWW"
    ]
  },
  {
    id: 2,
    title: "Tikungan Koin Emas",
    desc: "Ambil kedua koin lalu berbelok menuju Portal! Gunakan BelokKanan() di sudut jalan.",
    idealBlocks: 6,
    start: { x: 1, y: 1, dir: 0 },
    grid: [
      "WWWWWW",
      "W..C.W",
      "WWW..W",
      "W..C.W",
      "W..G.W",
      "WWWWWW"
    ]
  },
  {
    id: 3,
    title: "Jurus Rahasia: Ulangi (Loop)!",
    desc: "Jalan lurus panjang! Coba klik blok 'Ulangi (Loop)' lalu isi dengan Maju() supaya kodemu super ringkas!",
    idealBlocks: 2,
    start: { x: 0, y: 3, dir: 0 },
    grid: [
      "WWWWWW",
      "HHHHHH",
      "......",
      ".CCCCG",
      "......",
      "WWWWWW"
    ]
  },
  {
    id: 4,
    title: "Lompati Sungai Lava!",
    desc: "Awas jangan menginjak Lava oranye! Gunakan perintah Lompat() untuk melompati 1 kotak lava.",
    idealBlocks: 3,
    start: { x: 0, y: 2, dir: 0 },
    grid: [
      "WHWHWW",
      ".H.H..",
      ".HCHGW",
      ".H.H..",
      ".H.H..",
      "WHWHWW"
    ]
  },
  {
    id: 5,
    title: "Tangga Zig-Zag Kristal",
    desc: "Turuni tangga zig-zag sambil mengumpulkan semua koin! Tips Pro: pola Maju-Kanan-Maju-Kiri bisa dimasukkan ke dalam Loop!",
    idealBlocks: 6,
    start: { x: 1, y: 1, dir: 0 },
    grid: [
      "WWWWWW",
      "W.CWWW",
      "WW.CWW",
      "WWW.GW",
      "WWWWWW",
      "WWWWWW"
    ]
  },
  {
    id: 6,
    title: "Misi Boss: Benteng Portal Emas",
    desc: "Gabungkan semua ilmumu! Lompati lava, belok ke atas, lompati jebakan kedua, dan raih Portal kemenangan!",
    idealBlocks: 7,
    start: { x: 0, y: 4, dir: 0 },
    grid: [
      "WWWWWW",
      "WW.CGW",
      "WWHWWW",
      "WWCWWW",
      ".H.WWW",
      "WWWWWW"
    ]
  }
];

const DIR_VECTORS = [
  { dx: 1, dy: 0 },  // 0: Right
  { dx: 0, dy: 1 },  // 1: Down
  { dx: -1, dy: 0 }, // 2: Left
  { dx: 0, dy: -1 }  // 3: Up
];

/* ============================================================================
   PUZZLE STATE
   ============================================================================ */
let currentLevelIdx = 0;
let programBlocks = []; // Array of { id, type: 'forward'|'left'|'right'|'jump'|'loop', count?: number, children?: [] }
let activeLoopId = null; // If set, newly clicked commands are inserted into that loop!
let codePreviewLang = "csharp";
let isRunningProgram = false;
let executingBlockId = null;
let blockUidCounter = 1;

let robotState = { x: 1, y: 2, dir: 0 };
let collectedCoins = new Set();
let totalCoinsInLevel = 0;
let sparkles = [];

// Persistent progress
const STORAGE_KEY = "gawedewe_kids_coding_v1";
let savedProgress = {}; // { [levelId]: stars (1..3) }

function loadSavedProgress() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) savedProgress = JSON.parse(raw) || {};
  } catch {
    savedProgress = {};
  }
  updateProgressBadges();
}

function saveLevelWin(levelId, stars) {
  const prev = savedProgress[levelId] || 0;
  if (stars > prev) {
    savedProgress[levelId] = stars;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(savedProgress));
    } catch {
      // ignore storage quota errors
    }
  }
  updateProgressBadges();
  renderLevelChips();
}

function updateProgressBadges() {
  const completedCount = Object.keys(savedProgress).length;
  const starsSum = Object.values(savedProgress).reduce((a, b) => a + b, 0);
  const compEl = document.getElementById("completed-levels-count");
  const starsEl = document.getElementById("total-stars-count");
  if (compEl) compEl.textContent = `${completedCount} / ${PUZZLE_LEVELS.length}`;
  if (starsEl) starsEl.textContent = `${starsSum} ★`;
}

/* ============================================================================
   LEVEL LOADING & CANVAS RENDERING
   ============================================================================ */
function renderLevelChips() {
  const bar = document.getElementById("level-selector-bar");
  if (!bar) return;

  bar.innerHTML = PUZZLE_LEVELS.map((lvl, idx) => {
    const isCurrent = idx === currentLevelIdx;
    const isDone = Boolean(savedProgress[lvl.id]);
    return `<button type="button" class="level-chip ${isCurrent ? "active" : ""} ${isDone ? "completed" : ""}" data-lvl-idx="${idx}">Level ${lvl.id}</button>`;
  }).join("");

  bar.querySelectorAll(".level-chip").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (isRunningProgram) return;
      sfxClick();
      loadLevel(Number(btn.dataset.lvlIdx));
    });
  });
}

function loadLevel(idx) {
  currentLevelIdx = idx;
  const lvl = PUZZLE_LEVELS[currentLevelIdx];
  programBlocks = [];
  activeLoopId = null;
  executingBlockId = null;

  document.getElementById("lvl-tag").textContent = `LEVEL ${lvl.id} DARI ${PUZZLE_LEVELS.length}`;
  document.getElementById("lvl-title").textContent = lvl.title;
  document.getElementById("lvl-desc").textContent = lvl.desc;
  document.getElementById("ideal-blocks-hint").textContent = `Target 3★: ≤ ${lvl.idealBlocks} blok`;

  resetRobotToStart();
  renderLevelChips();
  renderProgramWorkspace();
  updateCodeTranslator();
  setStageStatus("Klik tombol perintah untuk menyusun kode!", "");
}

function resetRobotToStart() {
  const lvl = PUZZLE_LEVELS[currentLevelIdx];
  robotState = { ...lvl.start };
  collectedCoins = new Set();
  sparkles = [];
  totalCoinsInLevel = 0;

  for (let y = 0; y < 6; y++) {
    for (let x = 0; x < 6; x++) {
      if (lvl.grid[y][x] === "C") totalCoinsInLevel++;
    }
  }
  updateCoinBadge();
  drawPuzzleCanvas();
}

function updateCoinBadge() {
  const el = document.getElementById("coin-status");
  if (el) {
    el.textContent = `Koin: ${collectedCoins.size} / ${totalCoinsInLevel}`;
  }
}

function setStageStatus(msg, stateClass = "", showNext = false) {
  const banner = document.getElementById("stage-status");
  const nextBtn = document.getElementById("next-level-btn");
  if (!banner) return;
  banner.className = `stage-status-banner ${stateClass}`.trim();
  banner.querySelector("span").textContent = msg;
  if (nextBtn) {
    nextBtn.hidden = !(showNext && currentLevelIdx < PUZZLE_LEVELS.length - 1);
  }
}

function drawPuzzleCanvas() {
  const canvas = document.getElementById("puzzle-canvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  const size = canvas.width;
  const tile = size / 6;
  const lvl = PUZZLE_LEVELS[currentLevelIdx];
  const now = performance.now() * 0.004;

  ctx.clearRect(0, 0, size, size);

  for (let y = 0; y < 6; y++) {
    for (let x = 0; x < 6; x++) {
      const cell = lvl.grid[y][x];
      const px = x * tile;
      const py = y * tile;

      // Base checker floor
      ctx.fillStyle = (x + y) % 2 === 0 ? "#131b2e" : "#101726";
      ctx.fillRect(px, py, tile, tile);

      if (cell === "W") {
        // Stone Wall block
        ctx.fillStyle = "#1e293b";
        ctx.fillRect(px + 3, py + 3, tile - 6, tile - 6);
        ctx.fillStyle = "#334155";
        ctx.fillRect(px + 6, py + 6, tile - 12, (tile - 12) * 0.45);
        ctx.strokeStyle = "rgba(255,255,255,0.08)";
        ctx.strokeRect(px + 3, py + 3, tile - 6, tile - 6);
      } else if (cell === "H") {
        // Glowing Lava Hazard
        const pulse = Math.sin(now + x + y) * 15;
        ctx.fillStyle = `rgb(${225 + pulse}, 75, 24)`;
        ctx.fillRect(px + 2, py + 2, tile - 4, tile - 4);
        ctx.fillStyle = "rgba(254, 240, 138, 0.35)";
        ctx.beginPath();
        ctx.arc(px + tile * 0.5, py + tile * 0.5, tile * 0.18 + Math.sin(now * 1.5 + x) * 3, 0, Math.PI * 2);
        ctx.fill();
      } else if (cell === "C" && !collectedCoins.has(`${x},${y}`)) {
        // Spinning Golden Coin
        const cx = px + tile / 2;
        const cy = py + tile / 2 + Math.sin(now + x) * 3;
        ctx.fillStyle = "rgba(250, 204, 21, 0.2)";
        ctx.beginPath();
        ctx.arc(cx, cy, tile * 0.28, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = "#facc15";
        ctx.beginPath();
        ctx.arc(cx, cy, tile * 0.19, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = "#fef08a";
        ctx.lineWidth = 2;
        ctx.stroke();
      } else if (cell === "G") {
        // Golden Star Finish Portal
        const cx = px + tile / 2;
        const cy = py + tile / 2;
        const grad = ctx.createRadialGradient(cx, cy, 4, cx, cy, tile * 0.4);
        grad.addColorStop(0, "#fef08a");
        grad.addColorStop(0.55, "#f59e0b");
        grad.addColorStop(1, "rgba(245, 158, 11, 0)");
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(cx, cy, tile * 0.4, 0, Math.PI * 2);
        ctx.fill();

        drawStarShape(ctx, cx, cy, 5, tile * 0.23, tile * 0.11, "#ffffff");
      }

      // Subtle grid line
      ctx.strokeStyle = "rgba(255,255,255,0.04)";
      ctx.lineWidth = 1;
      ctx.strokeRect(px, py, tile, tile);
    }
  }

  // Draw Bobo the Robot Knight
  const rx = robotState.x * tile + tile / 2;
  const ry = robotState.y * tile + tile / 2;

  ctx.save();
  ctx.translate(rx, ry);
  ctx.rotate((robotState.dir * Math.PI) / 2);

  // Glow under robot
  ctx.fillStyle = "rgba(56, 189, 248, 0.25)";
  ctx.beginPath();
  ctx.arc(0, 0, tile * 0.34, 0, Math.PI * 2);
  ctx.fill();

  // Robot rounded body
  ctx.fillStyle = "#38bdf8";
  ctx.beginPath();
  ctx.roundRect(-tile * 0.24, -tile * 0.24, tile * 0.48, tile * 0.48, 10);
  ctx.fill();
  ctx.lineWidth = 2.5;
  ctx.strokeStyle = "#e0f2fe";
  ctx.stroke();

  // Golden crest visor pointing RIGHT (dir = 0)
  ctx.fillStyle = "#0f172a";
  ctx.beginPath();
  ctx.roundRect(0, -tile * 0.15, tile * 0.2, tile * 0.3, 5);
  ctx.fill();

  // Glowing eyes facing forward
  ctx.fillStyle = "#facc15";
  ctx.beginPath();
  ctx.arc(tile * 0.1, -tile * 0.07, 3.5, 0, Math.PI * 2);
  ctx.arc(tile * 0.1, tile * 0.07, 3.5, 0, Math.PI * 2);
  ctx.fill();

  // Direction nose arrow indicator
  ctx.fillStyle = "#facc15";
  ctx.beginPath();
  ctx.moveTo(tile * 0.33, 0);
  ctx.lineTo(tile * 0.23, -6);
  ctx.lineTo(tile * 0.23, 6);
  ctx.closePath();
  ctx.fill();

  ctx.restore();

  // Sparkle particles
  for (let i = sparkles.length - 1; i >= 0; i--) {
    const sp = sparkles[i];
    sp.x += sp.vx;
    sp.y += sp.vy;
    sp.life -= 0.04;
    if (sp.life <= 0) {
      sparkles.splice(i, 1);
      continue;
    }
    ctx.fillStyle = `rgba(250, 204, 21, ${sp.life})`;
    ctx.beginPath();
    ctx.arc(sp.x, sp.y, sp.r, 0, Math.PI * 2);
    ctx.fill();
  }
}

function drawStarShape(ctx, cx, cy, spikes, outerR, innerR, color) {
  let rot = (Math.PI / 2) * 3;
  const step = Math.PI / spikes;
  ctx.beginPath();
  ctx.moveTo(cx, cy - outerR);
  for (let i = 0; i < spikes; i++) {
    ctx.lineTo(cx + Math.cos(rot) * outerR, cy + Math.sin(rot) * outerR);
    rot += step;
    ctx.lineTo(cx + Math.cos(rot) * innerR, cy + Math.sin(rot) * innerR);
    rot += step;
  }
  ctx.closePath();
  ctx.fillStyle = color;
  ctx.fill();
}

function spawnSparkles(gridX, gridY) {
  const canvas = document.getElementById("puzzle-canvas");
  if (!canvas) return;
  const tile = canvas.width / 6;
  const cx = gridX * tile + tile / 2;
  const cy = gridY * tile + tile / 2;
  for (let i = 0; i < 14; i++) {
    const ang = Math.random() * Math.PI * 2;
    const spd = Math.random() * 2.6 + 0.8;
    sparkles.push({
      x: cx,
      y: cy,
      vx: Math.cos(ang) * spd,
      vy: Math.sin(ang) * spd,
      r: Math.random() * 3 + 1.5,
      life: 1.0
    });
  }
}

/* ============================================================================
   COMMAND BLOCK MANAGEMENT & WORKSPACE RENDERING
   ============================================================================ */
const CMD_META = {
  forward: { label: "⬆️ Maju()", cls: "prog-block-move", cs: "robot.MoveForward();", lua: "robot:MoveForward()" },
  left: { label: "↩️ BelokKiri()", cls: "prog-block-turn", cs: "robot.TurnLeft();", lua: "robot:TurnLeft()" },
  right: { label: "↪️ BelokKanan()", cls: "prog-block-turn", cs: "robot.TurnRight();", lua: "robot:TurnRight()" },
  jump: { label: "⚡ Lompat()", cls: "prog-block-jump", cs: "robot.Jump();", lua: "robot:Jump()" }
};

function countTotalBlocks(blocks) {
  let total = 0;
  for (const b of blocks) {
    total += 1;
    if (b.type === "loop" && Array.isArray(b.children)) {
      total += b.children.length;
    }
  }
  return total;
}

function addCommandBlock(cmdType) {
  if (isRunningProgram) return;
  sfxClick();

  if (cmdType === "loop") {
    const newLoop = {
      id: `b_${blockUidCounter++}`,
      type: "loop",
      count: 3,
      children: []
    };
    programBlocks.push(newLoop);
    activeLoopId = newLoop.id;
  } else {
    const newBlock = {
      id: `b_${blockUidCounter++}`,
      type: cmdType
    };
    if (activeLoopId) {
      const targetLoop = programBlocks.find((b) => b.id === activeLoopId && b.type === "loop");
      if (targetLoop) {
        targetLoop.children.push(newBlock);
      } else {
        activeLoopId = null;
        programBlocks.push(newBlock);
      }
    } else {
      programBlocks.push(newBlock);
    }
  }

  renderProgramWorkspace();
  updateCodeTranslator();
}

function removeBlockById(blockId) {
  if (isRunningProgram) return;
  sfxClick();
  if (activeLoopId === blockId) activeLoopId = null;

  programBlocks = programBlocks.filter((b) => b.id !== blockId);
  for (const b of programBlocks) {
    if (b.type === "loop" && Array.isArray(b.children)) {
      b.children = b.children.filter((ch) => ch.id !== blockId);
    }
  }
  renderProgramWorkspace();
  updateCodeTranslator();
}

function renderProgramWorkspace() {
  const listEl = document.getElementById("program-list");
  const countEl = document.getElementById("block-count");
  const loopNotice = document.getElementById("loop-target-banner");
  if (!listEl) return;

  const total = countTotalBlocks(programBlocks);
  if (countEl) countEl.textContent = String(total);
  if (loopNotice) loopNotice.hidden = !activeLoopId;

  if (programBlocks.length === 0) {
    listEl.innerHTML = `<div class="empty-program-msg">Belum ada perintah.<br />Klik tombol biru/ungu/oranye di atas untuk mulai menyusun kode!</div>`;
    return;
  }

  listEl.innerHTML = programBlocks
    .map((block) => {
      if (block.type === "loop") {
        const isTarget = activeLoopId === block.id;
        const childrenHtml =
          block.children.length === 0
            ? `<div class="loop-empty-hint">Klik tombol perintah di atas untuk mengisi Loop ini...</div>`
            : block.children
                .map((ch) => {
                  const meta = CMD_META[ch.type];
                  const execCls = executingBlockId === ch.id ? "executing" : "";
                  return `
                    <div class="prog-block ${meta.cls} ${execCls}">
                      <span>${meta.label}</span>
                      <button type="button" class="del-block-btn" data-del-id="${ch.id}" aria-label="Hapus blok">&times;</button>
                    </div>
                  `;
                })
                .join("");

        return `
          <div class="prog-loop-box ${isTarget ? "active-target" : ""}">
            <div class="prog-loop-header">
              <span>&#128257; Ulangi</span>
              <div class="loop-controls">
                <select class="loop-count-select" data-loop-id="${block.id}" aria-label="Jumlah perulangan">
                  ${[2, 3, 4, 5]
                    .map((n) => `<option value="${n}" ${block.count === n ? "selected" : ""}>${n}x</option>`)
                    .join("")}
                </select>
                <button type="button" class="loop-insert-btn" data-focus-loop="${block.id}">
                  ${isTarget ? "✓ Aktif" : "+ Isi"}
                </button>
                <button type="button" class="del-block-btn" data-del-id="${block.id}" aria-label="Hapus loop">&times;</button>
              </div>
            </div>
            <div class="prog-loop-children">${childrenHtml}</div>
          </div>
        `;
      }

      const meta = CMD_META[block.type];
      const execCls = executingBlockId === block.id ? "executing" : "";
      return `
        <div class="prog-block ${meta.cls} ${execCls}">
          <span>${meta.label}</span>
          <button type="button" class="del-block-btn" data-del-id="${block.id}" aria-label="Hapus blok">&times;</button>
        </div>
      `;
    })
    .join("");

  listEl.querySelectorAll("[data-del-id]").forEach((btn) => {
    btn.addEventListener("click", () => removeBlockById(btn.dataset.delId));
  });

  listEl.querySelectorAll(".loop-count-select").forEach((sel) => {
    sel.addEventListener("change", () => {
      const target = programBlocks.find((b) => b.id === sel.dataset.loopId);
      if (target) {
        target.count = Number(sel.value);
        updateCodeTranslator();
      }
    });
  });

  listEl.querySelectorAll("[data-focus-loop]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const lid = btn.dataset.focusLoop;
      activeLoopId = activeLoopId === lid ? null : lid;
      renderProgramWorkspace();
    });
  });
}

/* ============================================================================
   REAL UNITY C# & ROBLOX LUAU TRANSLATOR
   ============================================================================ */
function updateCodeTranslator() {
  const viewer = document.getElementById("real-code-viewer");
  if (!viewer) return;

  if (codePreviewLang === "csharp") {
    const lines = [
      "// Script C# di Unity Engine",
      "void JalankanMisi() {",
    ];
    if (programBlocks.length === 0) {
      lines.push("    // Tambahkan blok perintah...");
    } else {
      programBlocks.forEach((b, idx) => {
        if (b.type === "loop") {
          lines.push(`    for (int i${idx + 1} = 0; i${idx + 1} < ${b.count}; i${idx + 1}++) {`);
          if (b.children.length === 0) {
            lines.push("        // Isi perintah loop");
          } else {
            b.children.forEach((ch) => lines.push(`        ${CMD_META[ch.type].cs}`));
          }
          lines.push("    }");
        } else {
          lines.push(`    ${CMD_META[b.type].cs}`);
        }
      });
    }
    lines.push("}");
    viewer.textContent = lines.join("\n");
  } else {
    const lines = [
      "-- Script Luau di Roblox Studio",
      "local function JalankanMisi()",
    ];
    if (programBlocks.length === 0) {
      lines.push("    -- Tambahkan blok perintah...");
    } else {
      programBlocks.forEach((b) => {
        if (b.type === "loop") {
          lines.push(`    for i = 1, ${b.count} do`);
          if (b.children.length === 0) {
            lines.push("        -- Isi perintah loop");
          } else {
            b.children.forEach((ch) => lines.push(`        ${CMD_META[ch.type].lua}`));
          }
          lines.push("    end");
        } else {
          lines.push(`    ${CMD_META[b.type].lua}`);
        }
      });
    }
    lines.push("end");
    viewer.textContent = lines.join("\n");
  }
}

/* ============================================================================
   STEP-BY-STEP EXECUTION ENGINE
   ============================================================================ */
function flattenProgramSteps() {
  const steps = [];
  for (const b of programBlocks) {
    if (b.type === "loop") {
      for (let i = 0; i < b.count; i++) {
        for (const ch of b.children) {
          steps.push({ id: ch.id, type: ch.type });
        }
      }
    } else {
      steps.push({ id: b.id, type: b.type });
    }
  }
  return steps;
}

function sleepMs(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function executeProgram() {
  if (isRunningProgram) return;
  const steps = flattenProgramSteps();
  if (steps.length === 0) {
    sfxFail();
    setStageStatus("Tambahkan minimal 1 blok perintah dulu ya!", "fail");
    return;
  }

  isRunningProgram = true;
  activeLoopId = null;
  resetRobotToStart();
  setStageStatus("Menjalankan kode Bobo...", "");

  const lvl = PUZZLE_LEVELS[currentLevelIdx];

  for (const step of steps) {
    executingBlockId = step.id;
    renderProgramWorkspace();

    const vec = DIR_VECTORS[robotState.dir];

    if (step.type === "left") {
      robotState.dir = (robotState.dir + 3) % 4;
      sfxStep();
    } else if (step.type === "right") {
      robotState.dir = (robotState.dir + 1) % 4;
      sfxStep();
    } else if (step.type === "forward") {
      const nx = robotState.x + vec.dx;
      const ny = robotState.y + vec.dy;
      if (nx < 0 || nx >= 6 || ny < 0 || ny >= 6 || lvl.grid[ny][nx] === "W") {
        sfxFail();
        setStageStatus("Ups! Bobo menabrak tembok. Yuk cek lagi arahnya!", "fail");
        executingBlockId = null;
        isRunningProgram = false;
        renderProgramWorkspace();
        return;
      }
      robotState.x = nx;
      robotState.y = ny;
      sfxStep();

      if (lvl.grid[ny][nx] === "H") {
        drawPuzzleCanvas();
        sfxFail();
        setStageStatus("Aduh! Bobo tercebur ke Lava! Gunakan Lompat() untuk melewatinya.", "fail");
        executingBlockId = null;
        isRunningProgram = false;
        renderProgramWorkspace();
        return;
      }
    } else if (step.type === "jump") {
      const midX = robotState.x + vec.dx;
      const midY = robotState.y + vec.dy;
      const landX = robotState.x + vec.dx * 2;
      const landY = robotState.y + vec.dy * 2;

      if (
        midX < 0 || midX >= 6 || midY < 0 || midY >= 6 ||
        lvl.grid[midY][midX] === "W" ||
        landX < 0 || landX >= 6 || landY < 0 || landY >= 6 ||
        lvl.grid[landY][landX] === "W"
      ) {
        sfxFail();
        setStageStatus("Ups! Lompatan Bobo terhalang tembok atau batas peta!", "fail");
        executingBlockId = null;
        isRunningProgram = false;
        renderProgramWorkspace();
        return;
      }

      robotState.x = landX;
      robotState.y = landY;
      sfxJump();

      if (lvl.grid[landY][landX] === "H") {
        drawPuzzleCanvas();
        sfxFail();
        setStageStatus("Aduh! Bobo mendarat tepat di atas Lava!", "fail");
        executingBlockId = null;
        isRunningProgram = false;
        renderProgramWorkspace();
        return;
      }
    }

    // Check coin pickup
    const curCell = lvl.grid[robotState.y][robotState.x];
    const key = `${robotState.x},${robotState.y}`;
    if (curCell === "C" && !collectedCoins.has(key)) {
      collectedCoins.add(key);
      updateCoinBadge();
      spawnSparkles(robotState.x, robotState.y);
      sfxCoin();
    }

    drawPuzzleCanvas();
    await sleepMs(390);
  }

  executingBlockId = null;
  renderProgramWorkspace();

  const endCell = lvl.grid[robotState.y][robotState.x];
  if (endCell === "G") {
    if (collectedCoins.size < totalCoinsInLevel) {
      sfxFail();
      setStageStatus(
        `Hampir berhasil! Bobo sudah di Portal, tapi masih ada ${totalCoinsInLevel - collectedCoins.size} koin yang belum diambil!`,
        "fail"
      );
    } else {
      const usedBlocks = countTotalBlocks(programBlocks);
      const stars = usedBlocks <= lvl.idealBlocks ? 3 : usedBlocks <= lvl.idealBlocks + 2 ? 2 : 1;
      const starText = "★".repeat(stars) + "☆".repeat(3 - stars);
      spawnSparkles(robotState.x, robotState.y);
      sfxWin();
      saveLevelWin(lvl.id, stars);
      setStageStatus(
        `HEBAT! Misi Level ${lvl.id} Selesai (${starText}) dengan ${usedBlocks} blok!`,
        "win",
        true
      );
    }
  } else {
    sfxFail();
    setStageStatus("Bobo berhenti sebelum sampai ke Portal Bintang. Tambah perintahnya yuk!", "fail");
  }

  isRunningProgram = false;
}

/* ============================================================================
   MODE 2: MINI GAME MAKER SANDBOX ("TANGKAP BINTANG & HINDARI METEOR!")
   ============================================================================ */
let sandboxActive = false;
const sbVars = {
  speed: 6,
  jumpForce: 12,
  gravity: 0.5,
  starSpeed: 3,
  heroColor: "#facc15"
};

const sbPlayer = {
  x: 330,
  y: 350,
  w: 44,
  h: 44,
  vy: 0,
  grounded: true,
  score: 0
};

const sbKeys = { left: false, right: false };
let sbItems = []; // Falling stars & meteors
let sbSpawnTimer = 0;

function updateSandboxCodePreview() {
  const pre = document.getElementById("sandbox-code-preview");
  if (!pre) return;
  pre.textContent = `// Variabel Game Kamu (C# Unity)
public class PlayerConfig : MonoBehaviour {
    public float playerSpeed = ${sbVars.speed}f;
    public float jumpForce   = ${sbVars.jumpForce}f;
    public float gravity     = ${sbVars.gravity}f;
    public float starSpeed   = ${sbVars.starSpeed}f;
    public string heroColor  = "${sbVars.heroColor}";
}`;
}

function triggerSandboxJump() {
  if (sbPlayer.grounded) {
    sbPlayer.vy = -sbVars.jumpForce;
    sbPlayer.grounded = false;
    sfxJump();
  }
}

function initSandboxMode() {
  const canvas = document.getElementById("sandbox-canvas");
  if (!canvas) return;

  const bindSlider = (id, valId, key, isFloat = false) => {
    const input = document.getElementById(id);
    const label = document.getElementById(valId);
    if (!input) return;
    input.addEventListener("input", () => {
      sbVars[key] = isFloat ? parseFloat(input.value) : parseInt(input.value, 10);
      if (label) label.textContent = input.value;
      updateSandboxCodePreview();
    });
  };

  bindSlider("var-speed", "val-speed", "speed");
  bindSlider("var-jump", "val-jump", "jumpForce");
  bindSlider("var-gravity", "val-gravity", "gravity", true);
  bindSlider("var-stars", "val-stars", "starSpeed");

  document.querySelectorAll(".swatch-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      sfxClick();
      document.querySelectorAll(".swatch-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      sbVars.heroColor = btn.dataset.color;
      updateSandboxCodePreview();
    });
  });

  document.getElementById("reset-sandbox-score")?.addEventListener("click", () => {
    sfxClick();
    sbPlayer.score = 0;
    sbItems = [];
  });

  // Keyboard listeners
  window.addEventListener("keydown", (e) => {
    if (!sandboxActive) return;
    if (e.key === "ArrowLeft" || e.key === "a" || e.key === "A") sbKeys.left = true;
    if (e.key === "ArrowRight" || e.key === "d" || e.key === "D") sbKeys.right = true;
    if (e.key === " " || e.key === "ArrowUp" || e.key === "w" || e.key === "W") {
      e.preventDefault();
      triggerSandboxJump();
    }
  });

  window.addEventListener("keyup", (e) => {
    if (e.key === "ArrowLeft" || e.key === "a" || e.key === "A") sbKeys.left = false;
    if (e.key === "ArrowRight" || e.key === "d" || e.key === "D") sbKeys.right = false;
  });

  // On-screen touch/mouse buttons
  const holdButton = (id, keyName) => {
    const btn = document.getElementById(id);
    if (!btn) return;
    const start = (e) => { e.preventDefault(); sbKeys[keyName] = true; };
    const end = () => { sbKeys[keyName] = false; };
    btn.addEventListener("mousedown", start);
    btn.addEventListener("touchstart", start, { passive: false });
    window.addEventListener("mouseup", end);
    window.addEventListener("touchend", end);
  };

  holdButton("btn-left", "left");
  holdButton("btn-right", "right");
  document.getElementById("btn-jump")?.addEventListener("click", triggerSandboxJump);

  updateSandboxCodePreview();
}

function stepAndDrawSandbox() {
  const canvas = document.getElementById("sandbox-canvas");
  if (!canvas || !sandboxActive) return;
  const ctx = canvas.getContext("2d");
  const W = canvas.width;
  const H = canvas.height;
  const groundY = H - 54;

  // Player movement & physics
  if (sbKeys.left) sbPlayer.x -= sbVars.speed;
  if (sbKeys.right) sbPlayer.x += sbVars.speed;
  sbPlayer.x = Math.max(12, Math.min(W - sbPlayer.w - 12, sbPlayer.x));

  sbPlayer.vy += sbVars.gravity;
  sbPlayer.y += sbPlayer.vy;
  if (sbPlayer.y + sbPlayer.h >= groundY) {
    sbPlayer.y = groundY - sbPlayer.h;
    sbPlayer.vy = 0;
    sbPlayer.grounded = true;
  }

  // Spawn falling stars & occasional meteor
  sbSpawnTimer++;
  if (sbSpawnTimer >= Math.max(18, 52 - sbVars.starSpeed * 4)) {
    sbSpawnTimer = 0;
    const isMeteor = Math.random() < 0.25;
    sbItems.push({
      x: Math.random() * (W - 60) + 30,
      y: -20,
      r: isMeteor ? 16 : 14,
      isMeteor,
      vy: sbVars.starSpeed + Math.random() * 1.6
    });
  }

  // Draw Space Background
  ctx.fillStyle = "#080d1a";
  ctx.fillRect(0, 0, W, H);

  // Platform Ground
  ctx.fillStyle = "#162033";
  ctx.fillRect(0, groundY, W, H - groundY);
  ctx.fillStyle = "#facc15";
  ctx.fillRect(0, groundY, W, 3);

  // Update & draw falling items
  for (let i = sbItems.length - 1; i >= 0; i--) {
    const it = sbItems[i];
    it.y += it.vy;

    // Collision check with player box
    const closestX = Math.max(sbPlayer.x, Math.min(it.x, sbPlayer.x + sbPlayer.w));
    const closestY = Math.max(sbPlayer.y, Math.min(it.y, sbPlayer.y + sbPlayer.h));
    const distSq = (it.x - closestX) ** 2 + (it.y - closestY) ** 2;

    if (distSq <= it.r * it.r) {
      if (it.isMeteor) {
        sbPlayer.score = Math.max(0, sbPlayer.score - 5);
        sfxFail();
      } else {
        sbPlayer.score += 10;
        sfxCoin();
      }
      sbItems.splice(i, 1);
      continue;
    }

    if (it.y > groundY + 20) {
      sbItems.splice(i, 1);
      continue;
    }

    if (it.isMeteor) {
      ctx.fillStyle = "#ef4444";
      ctx.beginPath();
      ctx.arc(it.x, it.y, it.r, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#fca5a5";
      ctx.beginPath();
      ctx.arc(it.x - 4, it.y - 4, 4, 0, Math.PI * 2);
      ctx.fill();
    } else {
      drawStarShape(ctx, it.x, it.y, 5, it.r, it.r * 0.48, "#facc15");
    }
  }

  // Draw Customizable Hero Slime/Cube
  ctx.fillStyle = sbVars.heroColor;
  ctx.beginPath();
  ctx.roundRect(sbPlayer.x, sbPlayer.y, sbPlayer.w, sbPlayer.h, 10);
  ctx.fill();
  ctx.lineWidth = 2.5;
  ctx.strokeStyle = "#ffffff";
  ctx.stroke();

  // Cute Hero Eyes
  ctx.fillStyle = "#090a0f";
  ctx.beginPath();
  ctx.arc(sbPlayer.x + 14, sbPlayer.y + 17, 4, 0, Math.PI * 2);
  ctx.arc(sbPlayer.x + 30, sbPlayer.y + 17, 4, 0, Math.PI * 2);
  ctx.fill();

  // Smile
  ctx.strokeStyle = "#090a0f";
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.arc(sbPlayer.x + 22, sbPlayer.y + 24, 7, 0.15 * Math.PI, 0.85 * Math.PI);
  ctx.stroke();

  // HUD Score & Controls Hint
  ctx.fillStyle = "#f8fafc";
  ctx.font = "700 20px 'Chakra Petch', sans-serif";
  ctx.fillText(`SKOR: ${sbPlayer.score}`, 20, 34);

  ctx.fillStyle = "#94a3b8";
  ctx.font = "500 13px 'Plus Jakarta Sans', sans-serif";
  ctx.fillText("★ Bintang = +10 poin   |   🔴 Meteor = -5 poin", W - 290, 32);
}

/* ============================================================================
   MAIN ANIMATION LOOP & INITIALIZATION
   ============================================================================ */
function startAnimationLoop() {
  const tick = () => {
    if (sandboxActive) {
      stepAndDrawSandbox();
    } else {
      drawPuzzleCanvas();
    }
    requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}

document.addEventListener("DOMContentLoaded", () => {
  const yearEl = document.getElementById("current-year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  loadSavedProgress();
  loadLevel(0);
  initSandboxMode();
  startAnimationLoop();

  // Sound toggle
  const soundBtn = document.getElementById("sound-toggle");
  soundBtn?.addEventListener("click", () => {
    soundEnabled = !soundEnabled;
    soundBtn.setAttribute("aria-pressed", String(soundEnabled));
    soundBtn.innerHTML = soundEnabled ? "&#128266; Suara: ON" : "&#128263; Suara: OFF";
    if (soundEnabled) sfxClick();
  });

  // Mode Tabs (Puzzle vs Sandbox)
  document.querySelectorAll(".mode-tab-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      sfxClick();
      document.querySelectorAll(".mode-tab-btn").forEach((b) => {
        b.classList.remove("active");
        b.setAttribute("aria-selected", "false");
      });
      btn.classList.add("active");
      btn.setAttribute("aria-selected", "true");

      const mode = btn.dataset.mode;
      sandboxActive = mode === "sandbox";
      document.getElementById("panel-puzzle").hidden = sandboxActive;
      document.getElementById("panel-sandbox").hidden = !sandboxActive;
    });
  });

  // Command palette buttons
  document.querySelectorAll(".cmd-btn").forEach((btn) => {
    btn.addEventListener("click", () => addCommandBlock(btn.dataset.cmd));
  });

  document.getElementById("exit-loop-target")?.addEventListener("click", () => {
    sfxClick();
    activeLoopId = null;
    renderProgramWorkspace();
  });

  document.getElementById("run-code-btn")?.addEventListener("click", executeProgram);

  document.getElementById("reset-stage-btn")?.addEventListener("click", () => {
    if (isRunningProgram) return;
    sfxClick();
    resetRobotToStart();
    setStageStatus("Posisi Bobo dikembalikan ke titik awal.", "");
  });

  document.getElementById("clear-code-btn")?.addEventListener("click", () => {
    if (isRunningProgram) return;
    sfxClick();
    programBlocks = [];
    activeLoopId = null;
    resetRobotToStart();
    renderProgramWorkspace();
    updateCodeTranslator();
    setStageStatus("Semua blok dihapus. Yuk susun kode baru!", "");
  });

  document.getElementById("next-level-btn")?.addEventListener("click", () => {
    if (isRunningProgram) return;
    sfxClick();
    if (currentLevelIdx < PUZZLE_LEVELS.length - 1) {
      loadLevel(currentLevelIdx + 1);
    }
  });

  // Code preview language tabs (Unity C# vs Roblox Luau)
  document.querySelectorAll(".code-tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      sfxClick();
      document.querySelectorAll(".code-tab").forEach((t) => t.classList.remove("active"));
      tab.classList.add("active");
      codePreviewLang = tab.dataset.codelang;
      updateCodeTranslator();
    });
  });
});
