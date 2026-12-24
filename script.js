/* Tukar dua nilai ini sebelum launch. Nombor perlu format Malaysia tanpa + atau space, contoh: 60123456789. */
const WHATSAPP_NUMBER = "+601162926990";
const SALES_NAME = "Izzat AutoWorld";

const models = [
  {
    name: "X50",
    kind: "current",
    segment: "suv",
    label: "Current model",
    descriptor: "Smart, sporty SUV untuk city drive.",
    description: "SUV kompak dengan design yang berani, ruang yang praktikal dan teknologi yang buat setiap drive rasa lebih connected.",
    highlights: ["SUV kompak", "Smart connectivity", "Sporty drive"],
    color: "#3a9a9b",
  },
  {
    name: "X70",
    kind: "current",
    segment: "suv",
    label: "Current model",
    descriptor: "Comfort-first SUV untuk keluarga.",
    description: "SUV yang seimbang untuk harian dan perjalanan jauh — kabin lapang, rasa premium dan cukup tenang untuk bawa seluruh keluarga.",
    highlights: ["Family SUV", "Kabin lapang", "Connected features"],
    color: "#6778b2",
  },
  {
    name: "X90",
    kind: "current",
    segment: "suv",
    label: "Current model",
    descriptor: "7-seater untuk life yang lebih besar.",
    description: "SUV 7 tempat duduk dengan ruang dan fleksibiliti untuk family yang sedang membesar, tanpa lepaskan rasa confident di jalan.",
    highlights: ["7-seater", "Family ready", "Large cabin"],
    color: "#4e7f8c",
  },
  {
    name: "S70",
    kind: "current",
    segment: "sedan",
    label: "Current model",
    descriptor: "Sedan sporty, confident dan connected.",
    description: "Sedan untuk kau yang mahu sesuatu yang sleek dan fun dipandu — cukup kemas untuk kerja, cukup sporty untuk hujung minggu.",
    highlights: ["Sporty sedan", "Turbo power", "Modern cabin"],
    color: "#b36a67",
  },
  {
    name: "Saga",
    kind: "current",
    segment: "city",
    label: "Current model",
    descriptor: "The everyday icon untuk first car.",
    description: "Pilihan yang simple, practical dan senang dijaga untuk daily drive — sesuai untuk first car atau keluarga kecil.",
    highlights: ["City friendly", "Practical", "Easy ownership"],
    color: "#8b9b55",
  },
  {
    name: "e.MAS 5",
    kind: "current",
    segment: "suv",
    label: "New energy",
    descriptor: "Compact electric SUV untuk bandar.",
    description: "SUV elektrik kompak yang practical untuk rutin harian — senyap, moden dan mudah masuk dalam gaya hidup bandar.",
    highlights: ["Electric SUV", "Compact", "City ready"],
    color: "#4f9d91",
  },
  {
    name: "e.MAS 7",
    kind: "current",
    segment: "ev",
    label: "New energy",
    descriptor: "SUV elektrik untuk next chapter.",
    description: "Bawa pengalaman Proton ke arah elektrifikasi dengan SUV yang senyap, moden dan dibina untuk rutin harian yang lebih clean.",
    highlights: ["Electric SUV", "Quiet drive", "Future ready"],
    color: "#6d78b7",
  },
  {
    name: "e.MAS 7 PHEV",
    kind: "current",
    segment: "suv",
    label: "New energy",
    descriptor: "Plug-in hybrid SUV untuk lebih banyak pilihan.",
    description: "SUV elektrifikasi dengan fleksibiliti plug-in hybrid — sesuai untuk yang mahukan pengalaman EV sambil kekal bersedia untuk perjalanan lebih jauh.",
    highlights: ["Plug-in hybrid", "Electric assist", "Family SUV"],
    color: "#a17355",
  },
  {
    name: "Persona",
    kind: "legacy",
    segment: "sedan",
    label: "Legacy model",
    descriptor: "Sedan keluarga yang practical.",
    description: "Antara model Proton yang pernah jadi pilihan ramai — selesa, versatile dan masih dekat dengan hati ramai pemilik.",
    highlights: ["Family sedan", "Practical", "Comfort drive"],
    color: "#8a6f57",
  },
  {
    name: "Iriz",
    kind: "legacy",
    segment: "city",
    label: "Legacy model",
    descriptor: "Compact hatch dengan karakter.",
    description: "Hatchback kecil yang lincah dan mudah dibawa dalam bandar, dengan karakter yang buat ia susah dilupakan.",
    highlights: ["Hatchback", "City agile", "Compact"],
    color: "#568e75",
  },
  {
    name: "Exora",
    kind: "legacy",
    segment: "7-seater",
    label: "Legacy model",
    descriptor: "MPV family favourite.",
    description: "MPV yang pernah menjadi pilihan keluarga Malaysia untuk ruang kabin yang luas dan perjalanan bersama yang lebih selesa.",
    highlights: ["7-seater", "MPV", "Family space"],
    color: "#697d85",
  },
  {
    name: "Preve",
    kind: "legacy",
    segment: "sedan",
    label: "Legacy model",
    descriptor: "Sedan Proton dengan presence.",
    description: "Sedan legasi dengan badan yang solid dan karakter pemanduan yang masih ada peminatnya sampai hari ini.",
    highlights: ["Full-size sedan", "Solid stance", "Legacy"],
    color: "#73577f",
  },
  {
    name: "Suprima S",
    kind: "legacy",
    segment: "city",
    label: "Legacy model",
    descriptor: "Sportback dengan practical edge.",
    description: "Model sportback legasi yang gabungkan styling lebih sporty dengan kegunaan harian yang fleksibel.",
    highlights: ["Sportback", "Practical", "Distinctive"],
    color: "#926b55",
  },
];

const qs = (selector, scope = document) => scope.querySelector(selector);
const qsa = (selector, scope = document) => [...scope.querySelectorAll(selector)];

function carVisual(model) {
  return `
    <div class="mini-car" style="--model-color:${model.color}" aria-hidden="true">
      <span class="mini-body"></span>
      <span class="mini-window"></span>
      <span class="mini-light"></span>
      <span class="mini-wheel"></span>
      <span class="mini-wheel"></span>
    </div>
  `;
}

function renderModels(filter = "all") {
  const grid = qs("[data-model-grid]");
  const emptyState = qs("[data-empty-state]");
  const visibleModels = models.filter((model) => {
    if (filter === "all") return true;
    if (filter === "current" || filter === "legacy") return model.kind === filter;
    return model.segment === filter;
  });

  grid.innerHTML = visibleModels.map((model) => `
    <article class="model-card reveal is-visible" data-model="${model.name}" data-kind="${model.kind}">
      <div class="model-card-top">
        <span class="model-status">${model.label}</span>
        <span class="model-segment">${model.segment.replace("7-seater", "7-seater").toUpperCase()}</span>
      </div>
      <div class="model-visual" style="--model-color:${model.color}">${carVisual(model)}</div>
      <div class="model-card-info">
        <div><h3>${model.name}</h3><p>${model.descriptor}</p></div>
        <button class="model-open" type="button" data-open-model="${model.name}" aria-label="Lihat detail Proton ${model.name}">↗</button>
      </div>
    </article>
  `).join("");

  emptyState.hidden = visibleModels.length > 0;
  qsa("[data-open-model]").forEach((button) => button.addEventListener("click", () => openModel(button.dataset.openModel)));
}

function buildWhatsappUrl(modelName = "") {
  const text = modelName
    ? `Hi ${SALES_NAME}, saya nak tahu lebih lanjut pasal Proton ${modelName}.`
    : `Hi ${SALES_NAME}, saya nak tanya pasal Proton dan promo semasa.`;
  const normalizedNumber = WHATSAPP_NUMBER.replace(/\D/g, "");
  return `https://wa.me/${normalizedNumber}?text=${encodeURIComponent(text)}`;
}

function showToast(message) {
  const toast = qs("[data-toast]");
  toast.textContent = message;
  toast.classList.add("is-visible");
  window.clearTimeout(showToast.timer);
  showToast.timer = window.setTimeout(() => toast.classList.remove("is-visible"), 4000);
}

function prepareWhatsappLinks() {
  qsa(".js-whatsapp").forEach((link) => {
    link.href = buildWhatsappUrl(link.dataset.model || "");
    link.addEventListener("click", (event) => {
      if (WHATSAPP_NUMBER === "YOUR_WHATSAPP_NUMBER") {
        event.preventDefault();
        showToast("Tukar YOUR_WHATSAPP_NUMBER dalam script.js dengan nombor WhatsApp kau dulu.");
      }
    });
  });
}

function openModel(name) {
  const model = models.find((item) => item.name === name);
  if (!model) return;
  const modal = qs("[data-modal]");
  qs("[data-modal-title]").textContent = `Proton ${model.name}`;
  qs("[data-modal-description]").textContent = model.description;
  qs("[data-modal-status]").textContent = model.label.toUpperCase();
  qs("[data-modal-highlights]").innerHTML = model.highlights.map((item) => `<span>${item}</span>`).join("");
  qs("[data-modal-visual]").innerHTML = carVisual(model);
  qs("[data-modal-visual]").style.setProperty("--model-color", model.color);
  const modalWhatsapp = qs("[data-modal-whatsapp]");
  modalWhatsapp.dataset.model = model.name;
  modalWhatsapp.href = buildWhatsappUrl(model.name);
  modalWhatsapp.onclick = (event) => {
    if (WHATSAPP_NUMBER === "YOUR_WHATSAPP_NUMBER") {
      event.preventDefault();
      showToast("Tukar YOUR_WHATSAPP_NUMBER dalam script.js dengan nombor WhatsApp kau dulu.");
    }
  };
  modal.classList.add("is-open");
  modal.setAttribute("aria-hidden", "false");
  document.body.classList.add("modal-open");
  qs(".modal-close").focus();
}

function closeModel() {
  const modal = qs("[data-modal]");
  modal.classList.remove("is-open");
  modal.setAttribute("aria-hidden", "true");
  document.body.classList.remove("modal-open");
}

function initFilters() {
  qsa("[data-filter]").forEach((button) => button.addEventListener("click", () => {
    qsa("[data-filter]").forEach((item) => item.classList.remove("is-active"));
    button.classList.add("is-active");
    renderModels(button.dataset.filter);
  }));
}

function initScrollEffects() {
  const header = qs("[data-header]");
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: .12 });
  qsa(".reveal").forEach((element) => revealObserver.observe(element));
  window.addEventListener("scroll", () => header.classList.toggle("is-scrolled", window.scrollY > 30), { passive: true });
}

function initMenu() {
  const header = qs("[data-header]");
  const toggle = qs("[data-menu-toggle]");
  toggle.addEventListener("click", () => {
    const isOpen = header.classList.toggle("menu-open");
    toggle.setAttribute("aria-expanded", String(isOpen));
  });
  qsa(".desktop-nav a").forEach((link) => link.addEventListener("click", () => {
    header.classList.remove("menu-open");
    toggle.setAttribute("aria-expanded", "false");
  }));
}

function init3DConceptViewer() {
  const canvas = qs("#car3d-canvas");
  if (!canvas) return;

  const context = canvas.getContext("2d");
  if (!context) return;

  const currentModels = models.filter((model) => model.kind === "current");
  const select = qs("[data-3d-model-select]");
  const stage = qs(".studio-stage");
  const state = {
    model: currentModels[0],
    view: "exterior",
    yaw: -0.52,
    pitch: 0.07,
    zoom: 1.18,
    dragging: false,
    lastX: 0,
    lastY: 0,
    width: 0,
    height: 0,
  };

  select.innerHTML = currentModels.map((model) => `<option value="${model.name}">Proton ${model.name}</option>`).join("");

  const palettes = {
    "X50": { length: 3.15, width: 1.28, height: 1.08, roof: 1.45, color: "#3a9a9b", body: "suv" },
    "X70": { length: 3.38, width: 1.33, height: 1.12, roof: 1.53, color: "#6778b2", body: "suv" },
    "X90": { length: 3.58, width: 1.37, height: 1.18, roof: 1.62, color: "#4e7f8c", body: "suv" },
    "S70": { length: 3.35, width: 1.3, height: .92, roof: 1.28, color: "#b36a67", body: "sedan" },
    "Saga": { length: 3.02, width: 1.22, height: .84, roof: 1.2, color: "#8b9b55", body: "sedan" },
    "e.MAS 5": { length: 3.16, width: 1.29, height: 1.03, roof: 1.39, color: "#4f9d91", body: "ev" },
    "e.MAS 7": { length: 3.48, width: 1.35, height: 1.1, roof: 1.5, color: "#6d78b7", body: "ev" },
    "e.MAS 7 PHEV": { length: 3.5, width: 1.35, height: 1.12, roof: 1.51, color: "#a17355", body: "phev" },
  };

  function hexToRgb(hex) {
    const clean = hex.replace("#", "");
    const value = clean.length === 3 ? clean.split("").map((char) => char + char).join("") : clean;
    return [parseInt(value.slice(0, 2), 16), parseInt(value.slice(2, 4), 16), parseInt(value.slice(4, 6), 16)];
  }

  function shade(hex, amount) {
    const [r, g, b] = hexToRgb(hex);
    const adjust = (channel) => Math.max(0, Math.min(255, channel + amount));
    return `rgb(${adjust(r)}, ${adjust(g)}, ${adjust(b)})`;
  }

  function project(point) {
    const [x, y, z] = point;
    const cosY = Math.cos(state.yaw);
    const sinY = Math.sin(state.yaw);
    const rotatedX = x * cosY - z * sinY;
    const rotatedZ = x * sinY + z * cosY;
    const cosP = Math.cos(state.pitch);
    const sinP = Math.sin(state.pitch);
    const rotatedY = y * cosP - rotatedZ * sinP;
    const depth = y * sinP + rotatedZ * cosP + 5.5;
    const focal = Math.min(state.width, state.height) * .74 * state.zoom;
    const scale = focal / Math.max(depth, .2);
    return { x: state.width / 2 + rotatedX * scale, y: state.height * .58 - rotatedY * scale, depth };
  }

  function drawPolygon(points, fill, stroke = "rgba(210,255,248,.25)") {
    const projected = points.map(project);
    context.beginPath();
    projected.forEach((point, index) => index ? context.lineTo(point.x, point.y) : context.moveTo(point.x, point.y));
    context.closePath();
    context.fillStyle = fill;
    context.fill();
    if (stroke) { context.strokeStyle = stroke; context.lineWidth = 1; context.stroke(); }
  }

  function drawBox(x0, x1, y0, y1, z0, z1, color) {
    drawPolygon([[x0, y0, z0], [x1, y0, z0], [x1, y1, z0], [x0, y1, z0]], shade(color, -24));
    drawPolygon([[x1, y0, z0], [x1, y0, z1], [x1, y1, z1], [x1, y1, z0]], shade(color, -4));
    drawPolygon([[x0, y0, z1], [x0, y0, z0], [x0, y1, z0], [x0, y1, z1]], shade(color, 20));
    drawPolygon([[x0, y1, z0], [x1, y1, z0], [x1, y1, z1], [x0, y1, z1]], shade(color, 34));
    drawPolygon([[x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]], shade(color, 8));
  }

  function drawCabin(profile) {
    const { length, width, height, roof, color } = profile;
    const baseWidth = width * .88;
    const roofWidth = width * .68;
    const zFront = length * .16;
    const zBack = -length * .28;
    const points = [
      [-baseWidth / 2, height, zBack], [baseWidth / 2, height, zBack], [baseWidth / 2, height, zFront], [-baseWidth / 2, height, zFront],
      [-roofWidth / 2, roof, zBack + .09], [roofWidth / 2, roof, zBack + .09], [roofWidth / 2, roof, zFront - .1], [-roofWidth / 2, roof, zFront - .1],
    ];
    drawPolygon([points[0], points[1], points[5], points[4]], "rgba(11, 31, 38, .94)");
    drawPolygon([points[1], points[2], points[6], points[5]], "rgba(17, 46, 54, .92)");
    drawPolygon([points[3], points[0], points[4], points[7]], "rgba(9, 28, 34, .94)");
    drawPolygon([points[2], points[3], points[7], points[6]], "rgba(22, 58, 64, .92)");
    drawPolygon([points[4], points[5], points[6], points[7]], shade(color, 22), "rgba(197,255,245,.45)");
    drawPolygon([[points[0][0] - .006, points[0][1] + .012, points[0][2]], [points[1][0] + .006, points[1][1] + .012, points[1][2]], [points[5][0] + .006, points[5][1] - .012, points[5][2]], [points[4][0] - .006, points[4][1] - .012, points[4][2]]], "rgba(89, 191, 190, .38)", "rgba(174,249,239,.45)");
  }

  function drawWheel(x, z, profile, far = false) {
    const wheelRadius = profile.body === "suv" || profile.body === "ev" || profile.body === "phev" ? .29 : .25;
    const center = project([x, wheelRadius + .12, z]);
    const edge = project([x, wheelRadius + .12 + wheelRadius, z]);
    const radius = Math.abs(center.y - edge.y);
    context.save();
    context.globalAlpha = far ? .58 : 1;
    context.beginPath();
    context.ellipse(center.x, center.y, radius * .46, radius, 0, 0, Math.PI * 2);
    context.fillStyle = "#060b0e";
    context.fill();
    context.strokeStyle = "rgba(198,255,245,.54)";
    context.lineWidth = 2;
    context.stroke();
    context.beginPath();
    context.ellipse(center.x, center.y, radius * .22, radius * .48, 0, 0, Math.PI * 2);
    context.fillStyle = "#466b6b";
    context.fill();
    context.restore();
  }

  function drawExterior(profile) {
    const { length, width, height, color } = profile;
    drawGround();
    drawWheel(-width / 2 - .015, length * .29, profile, true);
    drawWheel(-width / 2 - .015, -length * .28, profile, true);
    drawBox(-width / 2, width / 2, .22, height, -length / 2, length / 2, color);
    drawCabin(profile);
    drawPolygon([[-width / 2 - .008, .68, length / 2 + .006], [width / 2 + .008, .68, length / 2 + .006], [width / 2 + .008, .8, length / 2 + .006], [-width / 2 - .008, .8, length / 2 + .006]], "rgba(111,255,233,.9)", "rgba(216,255,247,.55)");
    drawPolygon([[-width / 2 - .008, .58, -length / 2 - .006], [width / 2 + .008, .58, -length / 2 - .006], [width / 2 + .008, .68, -length / 2 - .006], [-width / 2 - .008, .68, -length / 2 - .006]], "rgba(255,158,101,.84)", "rgba(255,207,174,.45)");
    drawWheel(width / 2 + .015, -length * .28, profile);
    drawWheel(width / 2 + .015, length * .29, profile);
    const front = project([0, .61, length / 2 + .015]);
    context.fillStyle = "rgba(245,255,251,.95)";
    context.font = "500 9px DM Mono, monospace";
    context.textAlign = "center";
    context.fillText("PROTON", front.x, front.y + 4);
  }

  function drawInterior(profile) {
    drawGround();
    const { length, width, color } = profile;
    drawBox(-width * .46, width * .46, .16, .24, -length * .4, length * .38, "#152b31");
    drawBox(-width * .43, -.08, .24, .7, .16, .66, "#1b3a3d");
    drawBox(.08, width * .43, .24, .7, .16, .66, "#1b3a3d");
    drawBox(-width * .43, -.08, .22, .66, -.62, -.12, "#204247");
    drawBox(.08, width * .43, .22, .66, -.62, -.12, "#204247");
    drawBox(-width * .4, width * .4, .56, .72, .72, 1.03, shade(color, 4));
    drawBox(-width * .18, width * .18, .25, .52, -.06, .48, "#0b1a20");
    drawBox(-.11, .11, .48, .78, .79, .93, "#263f44");
    const wheelCenter = project([-.38, .74, .5]);
    context.save();
    context.strokeStyle = "rgba(111,255,233,.9)";
    context.lineWidth = 4;
    context.beginPath();
    context.arc(wheelCenter.x, wheelCenter.y, 23 * state.zoom, 0, Math.PI * 2);
    context.stroke();
    context.lineWidth = 1;
    context.beginPath();
    context.moveTo(wheelCenter.x - 15, wheelCenter.y); context.lineTo(wheelCenter.x + 15, wheelCenter.y);
    context.moveTo(wheelCenter.x, wheelCenter.y - 15); context.lineTo(wheelCenter.x, wheelCenter.y + 15);
    context.stroke();
    context.restore();
    const display = project([.04, .91, .84]);
    context.fillStyle = "rgba(111,255,233,.8)";
    context.fillRect(display.x - 28 * state.zoom, display.y - 10 * state.zoom, 56 * state.zoom, 20 * state.zoom);
    context.fillStyle = "#091519";
    context.fillRect(display.x - 23 * state.zoom, display.y - 6 * state.zoom, 46 * state.zoom, 12 * state.zoom);

    // A bright top-down cabin schematic keeps the free concept view legible on every screen.
    const centerX = state.width / 2;
    const centerY = state.height * .52;
    const unit = 180 * state.zoom;
    context.save();
    context.translate(centerX, centerY);
    context.rotate(state.yaw * .34);
    context.scale(unit / 100, unit / 100);
    context.fillStyle = "rgba(3, 12, 16, .94)";
    context.strokeStyle = "rgba(111, 255, 233, .8)";
    context.lineWidth = 1.6;
    context.beginPath(); context.roundRect(-.82, -1.54, 1.64, 3.08, .28); context.fill(); context.stroke();
    context.fillStyle = "rgba(75, 142, 140, .28)";
    context.strokeStyle = "rgba(182, 255, 244, .42)";
    context.beginPath(); context.roundRect(-.64, .72, 1.28, .5, .12); context.fill(); context.stroke();
    context.beginPath(); context.roundRect(-.58, -1.28, 1.16, .38, .12); context.fill(); context.stroke();
    const drawSeat = (x, y) => {
      context.fillStyle = "rgba(37, 71, 75, .96)";
      context.strokeStyle = "rgba(111, 255, 233, .52)";
      context.beginPath(); context.roundRect(x - .23, y - .31, .46, .62, .1); context.fill(); context.stroke();
      context.fillStyle = "rgba(8, 24, 29, .82)";
      context.fillRect(x - .18, y - .02, .36, .25);
    };
    drawSeat(-.36, .12); drawSeat(.36, .12); drawSeat(-.36, -.76); drawSeat(.36, -.76);
    context.fillStyle = "rgba(111, 255, 233, .72)";
    context.fillRect(-.075, -.92, .15, 1.66);
    context.strokeStyle = "rgba(255, 158, 101, .9)";
    context.lineWidth = 3;
    context.beginPath(); context.arc(-.37, .61, .15, 0, Math.PI * 2); context.stroke();
    context.fillStyle = "rgba(111, 255, 233, .88)";
    context.font = "500 .12px DM Mono, monospace";
    context.textAlign = "center";
    context.fillText("CABIN", 0, 1.83);
    context.restore();

    const label = project([0, 1.35, 0]);
    context.fillStyle = "rgba(221,255,246,.8)";
    context.font = "500 10px DM Mono, monospace";
    context.textAlign = "center";
    context.fillText("INTERIOR CONCEPT", label.x, label.y);
  }

  function drawGround() {
    const horizon = project([0, 0, -3]);
    const floorGradient = context.createLinearGradient(0, horizon.y - 20, 0, state.height);
    floorGradient.addColorStop(0, "rgba(10, 30, 34, .1)");
    floorGradient.addColorStop(1, "rgba(4, 12, 16, .72)");
    context.fillStyle = floorGradient;
    context.fillRect(0, horizon.y - 20, state.width, state.height - horizon.y + 20);
    for (let index = -7; index <= 7; index += 1) {
      const near = project([index * .55, 0, 2.6]);
      const far = project([index * .55, 0, -3]);
      context.beginPath(); context.moveTo(near.x, near.y); context.lineTo(far.x, far.y); context.strokeStyle = "rgba(111,255,233,.08)"; context.lineWidth = 1; context.stroke();
    }
    for (let index = 0; index < 8; index += 1) {
      const z = 2.5 - index * .7;
      const left = project([-4, 0, z]);
      const right = project([4, 0, z]);
      context.beginPath(); context.moveTo(left.x, left.y); context.lineTo(right.x, right.y); context.strokeStyle = "rgba(111,255,233,.08)"; context.lineWidth = 1; context.stroke();
    }
    const shadowCenter = project([0, .02, 0]);
    context.save(); context.globalAlpha = .38; context.filter = "blur(12px)"; context.beginPath(); context.ellipse(shadowCenter.x, shadowCenter.y + 12, 150 * state.zoom, 27 * state.zoom, 0, 0, Math.PI * 2); context.fillStyle = "#020709"; context.fill(); context.restore();
  }

  function draw() {
    context.clearRect(0, 0, state.width, state.height);
    const background = context.createRadialGradient(state.width * .5, state.height * .42, 20, state.width * .5, state.height * .55, state.width * .7);
    background.addColorStop(0, "rgba(35, 107, 108, .22)"); background.addColorStop(1, "rgba(5, 14, 19, 0)");
    context.fillStyle = background; context.fillRect(0, 0, state.width, state.height);
    const profile = palettes[state.model.name] || palettes.X50;
    if (state.view === "exterior") drawExterior(profile); else drawInterior(profile);
    const angle = Math.round(((state.yaw * 180 / Math.PI) % 360 + 360) % 360).toString().padStart(3, "0");
    qs("[data-studio-angle]").textContent = `ANGLE ${angle}°`;
  }

  function resize() {
    const rect = canvas.getBoundingClientRect();
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    state.width = rect.width; state.height = rect.height;
    canvas.width = Math.max(1, Math.floor(rect.width * ratio)); canvas.height = Math.max(1, Math.floor(rect.height * ratio));
    context.setTransform(ratio, 0, 0, ratio, 0, 0);
    draw();
  }

  function updateModel(name) {
    state.model = currentModels.find((model) => model.name === name) || currentModels[0];
    const profile = palettes[state.model.name] || palettes.X50;
    qs("[data-studio-title]").textContent = `Proton ${state.model.name}`;
    qs("[data-studio-description]").textContent = state.model.descriptor;
    qs("[data-studio-kind]").textContent = state.model.label.toUpperCase();
    qs("[data-studio-whatsapp]").dataset.model = state.model.name;
    qs("[data-studio-whatsapp]").href = buildWhatsappUrl(state.model.name);
    qs("[data-studio-stage-label]")?.style.setProperty("--model-color", profile.color);
    draw();
  }

  function updateView(view) {
    state.view = view;
    qsa("[data-3d-view]").forEach((button) => button.classList.toggle("is-active", button.getAttribute("data-3d-view") === view));
    qs("[data-studio-view-label]").textContent = view.toUpperCase();
    draw();
  }

  select.addEventListener("change", () => updateModel(select.value));
  qsa("[data-3d-view]").forEach((button) => button.addEventListener("click", () => updateView(button.getAttribute("data-3d-view"))));
  canvas.addEventListener("pointerdown", (event) => { state.dragging = true; state.lastX = event.clientX; state.lastY = event.clientY; stage.classList.add("is-dragging"); canvas.setPointerCapture(event.pointerId); });
  canvas.addEventListener("pointermove", (event) => { if (!state.dragging) return; state.yaw += (event.clientX - state.lastX) * .012; state.pitch = Math.max(-.3, Math.min(.32, state.pitch + (event.clientY - state.lastY) * .005)); state.lastX = event.clientX; state.lastY = event.clientY; draw(); });
  canvas.addEventListener("pointerup", (event) => { state.dragging = false; stage.classList.remove("is-dragging"); canvas.releasePointerCapture(event.pointerId); });
  canvas.addEventListener("pointercancel", () => { state.dragging = false; stage.classList.remove("is-dragging"); });
  canvas.addEventListener("wheel", (event) => { event.preventDefault(); state.zoom = Math.max(.72, Math.min(1.35, state.zoom - event.deltaY * .001)); draw(); }, { passive: false });
  window.addEventListener("resize", resize, { passive: true });
  updateModel(state.model.name);
  resize();
}

renderModels();
prepareWhatsappLinks();
initFilters();
initScrollEffects();
initMenu();
init3DConceptViewer();
qsa("[data-modal-close]").forEach((element) => element.addEventListener("click", closeModel));
document.addEventListener("keydown", (event) => { if (event.key === "Escape") closeModel(); });
qs("[data-year]").textContent = new Date().getFullYear();
