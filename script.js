/* =====================================================================
   LÓGICA PRINCIPAL v2:
   - Pantalla de carga de Hollow Knight
   - Reproductor MP3 real (cancion1.mp3 ... cancion20.mp3)
   - Poemas completos (poemas.txt)
   - Frasco 3D (Three.js) con 100 estrellas y notas de voz (frase1..100.m4a)
   - Flor de Loto 3D (Three.js) giratoria con «te amo» en 18 idiomas
   - Tulipanes, brillitos y mini esmeraldas/píxeles (Minecraft)
   ===================================================================== */

const STORAGE_KEY_JAR = "regalo_hernan_frasco_100_v2";

const state = {
  activeTab: "inicio",
  currentTrackIndex: 0,
  isPlaying: false,
  isMuted: false,
  volume: 0.75,
  openedIndices: [],
  lotusOpen: false,
  lotusAutoRotate: false,
  selectedLotusIdx: 0,
  activeVoiceIdx: null,
  resumeMusicAfterVoice: false
};

// Cargar progreso del frasco (100 estrellas sin repetir)
try {
  const saved = JSON.parse(localStorage.getItem(STORAGE_KEY_JAR) || "[]");
  if (Array.isArray(saved)) {
    state.openedIndices = saved.filter(
      (i) => Number.isInteger(i) && i >= 0 && i < FRASES_ESTRELLAS.length
    );
  }
} catch (_) {
  state.openedIndices = [];
}

function saveJarState() {
  try {
    localStorage.setItem(STORAGE_KEY_JAR, JSON.stringify(state.openedIndices));
  } catch (_) {}
}

/* =====================================================================
   UTILIDADES (Toast, Modal, formato de tiempo y texto negrita)
   ===================================================================== */
let toastTimeout = null;
function showToast(msg) {
  const el = document.getElementById("toast");
  if (!el) return;
  el.textContent = msg;
  el.classList.add("show");
  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => el.classList.remove("show"), 3200);
}

function formatTime(sec) {
  if (!Number.isFinite(sec) || sec < 0) return "0:00";
  const s = Math.floor(sec);
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
}

function escapeHTML(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function formatPoemHTML(text) {
  let safe = escapeHTML(text);
  // Negritas **texto** y cursivas *texto*
  safe = safe.replace(/\*\*([\s\S]+?)\*\*/g, "<strong>$1</strong>");
  safe = safe.replace(/\*([^*\n]+?)\*/g, "<em>$1</em>");
  return safe;
}

/* =====================================================================
   PANTALLA DE CARGA: Caballero de Hollow Knight corriendo
   ===================================================================== */
let loaderDone = false;
function initLoader() {
  const screen = document.getElementById("loader-screen");
  const runner = document.getElementById("knight-runner");
  const bar = document.getElementById("loader-bar-fill");
  const status = document.getElementById("loader-status");
  const btnEnter = document.getElementById("btn-enter");
  const btnSkip = document.getElementById("btn-skip-loader");

  const msgs = [
    "Cruzando Senderos Verdes...",
    "Encendiendo las luces de Pandora...",
    "Guardando 120 estrellas en el frasco...",
    "Preparando todo para Hernan, Herni, mi amor...",
    "Todo listo ♡"
  ];

  let pct = 0;
  const timer = setInterval(() => {
    pct = Math.min(100, pct + 4);
    runner.style.left = `${10 + pct * 0.8}%`;
    bar.style.width = `${pct}%`;
    const msgIdx = Math.min(msgs.length - 1, Math.floor(pct / 24));
    status.textContent = msgs[msgIdx];

    if (pct >= 100) {
      clearInterval(timer);
      btnEnter.classList.remove("hidden");
      btnSkip.classList.add("hidden");
    }
  }, 85);

  function closeLoader(tryStartMusic) {
    if (loaderDone) return;
    loaderDone = true;
    clearInterval(timer);
    screen.classList.add("done");
    if (tryStartMusic) {
      // Intenta iniciar cancion1.mp3 si ya existe; si no, avisa discretamente sin molestar
      playTrack(0, true, true);
    }
  }

  btnEnter.addEventListener("click", () => closeLoader(true));
  btnSkip.addEventListener("click", () => closeLoader(false));
}

/* =====================================================================
   NAVEGACIÓN POR PESTAÑAS (La música nunca se corta)
   ===================================================================== */
let jarSceneRef = null;
let lotusSceneRef = null;

function switchTab(tabName) {
  state.activeTab = tabName;
  document.querySelectorAll(".nav-btn").forEach((b) => {
    b.classList.toggle("active", b.dataset.tab === tabName);
  });
  document.querySelectorAll(".tab-panel").forEach((p) => {
    p.classList.toggle("active", p.id === `tab-${tabName}`);
  });
  // Ajusta el tamaño del renderizador 3D al mostrar su pestaña
  setTimeout(() => {
    if (tabName === "frasco" && jarSceneRef) jarSceneRef.resize();
    if (tabName === "loto" && lotusSceneRef) lotusSceneRef.resize();
  }, 40);
  window.scrollTo({ top: 0, behavior: "smooth" });
}

/* =====================================================================
   REPRODUCTOR MP3 REAL (musica/cancion1.mp3 ... cancion20.mp3)
   ===================================================================== */
const audioEl = new Audio();
audioEl.preload = "metadata";

function updatePlayerUI() {
  const track = CANCIONES[state.currentTrackIndex];
  document.getElementById("player-title").textContent = track.titulo;
  document.getElementById("player-artist").textContent = track.artista;
  document.getElementById("icon-play").classList.toggle("hidden", state.isPlaying);
  document.getElementById("icon-pause").classList.toggle("hidden", !state.isPlaying);
  document.getElementById("player-disc").classList.toggle("spinning", state.isPlaying);
  document.getElementById("icon-vol").classList.toggle("hidden", state.isMuted || state.volume === 0);
  document.getElementById("icon-muted").classList.toggle("hidden", !(state.isMuted || state.volume === 0));

  document.querySelectorAll(".song-card").forEach((card, idx) => {
    card.classList.toggle("playing", idx === state.currentTrackIndex && state.isPlaying);
  });
}

function playTrack(index, reset = true, silentIfMissing = false) {
  state.currentTrackIndex = (index + CANCIONES.length) % CANCIONES.length;
  const track = CANCIONES[state.currentTrackIndex];
  audioEl.volume = state.isMuted ? 0 : state.volume;

  if (reset || audioEl.datasetSrc !== track.src) {
    audioEl.src = track.src;
    audioEl.datasetSrc = track.src;
  }

  audioEl.play().then(() => {
    state.isPlaying = true;
    updatePlayerUI();
  }).catch(() => {
    state.isPlaying = false;
    updatePlayerUI();
    if (!silentIfMissing) {
      showToast(`Sube tu archivo en ${track.src} para reproducir esta canción.`);
    }
  });
}

function togglePlay() {
  if (state.isPlaying) {
    audioEl.pause();
    state.isPlaying = false;
    updatePlayerUI();
  } else {
    playTrack(state.currentTrackIndex, false, false);
  }
}

audioEl.addEventListener("timeupdate", () => {
  const cur = audioEl.currentTime || 0;
  const dur = audioEl.duration || 0;
  document.getElementById("time-current").textContent = formatTime(cur);
  document.getElementById("time-total").textContent = formatTime(dur);
  document.getElementById("progress-slider").value = dur > 0 ? (cur / dur) * 100 : 0;
});

audioEl.addEventListener("ended", () => playTrack(state.currentTrackIndex + 1, true, true));

audioEl.addEventListener("error", () => {
  if (state.isPlaying) {
    state.isPlaying = false;
    updatePlayerUI();
  }
});

const SONG_LOVE_PHRASES = [
  "Te amo · Español",
  "Oel ngati kameie · Na'vi",
  "Munakuyki · Quechua",
  "I love you · Inglés",
  "Je t'aime · Francés",
  "Ti amo · Italiano",
  "Eu te amo · Portugués",
  "Ich liebe dich · Alemán",
  "愛してる · Japonés",
  "사랑해 · Coreano",
  "我爱你 · Chino mandarín",
  "Σ' αγαπώ · Griego",
  "أحبك · Árabe",
  "Я тебя люблю · Ruso",
  "Ik hou van jou · Neerlandés",
  "Jag älskar dig · Sueco",
  "Seni seviyorum · Turco",
  "Nakupenda · Suajili",
  "Kocham cię · Polaco",
  "Te iubesc · Rumano"
];

function renderSongs() {
  const grid = document.getElementById("songs-grid");
  grid.innerHTML = "";
  CANCIONES.forEach((song, idx) => {
    const card = document.createElement("article");
    card.className = "song-card";
    card.innerHTML = `
      <div class="song-top">
        <span class="song-num">#${String(song.id).padStart(2, "0")}</span>
        <div class="song-eq" aria-hidden="true"><span></span><span></span><span></span></div>
      </div>
      <div>
        <h3 class="song-title">${escapeHTML(song.titulo)}</h3>
        <p class="song-artist">${escapeHTML(song.artista)}</p>
      </div>
      <p class="song-memory">${escapeHTML(song.nota)}</p>
      <div class="song-file song-love-lang">${escapeHTML(SONG_LOVE_PHRASES[idx % SONG_LOVE_PHRASES.length])}</div>
    `;
    card.addEventListener("click", () => {
      if (state.currentTrackIndex === idx && state.isPlaying) {
        togglePlay();
      } else {
        playTrack(idx, true, false);
      }
    });
    grid.appendChild(card);
  });
  updatePlayerUI();
}

/* =====================================================================
   NOTAS DE VOZ DE LAS 100 ESTRELLAS (con pausa automática de música)
   ===================================================================== */
const voiceEl = new Audio();
voiceEl.preload = "none";

function stopVoiceAudio() {
  voiceEl.pause();
  voiceEl.currentTime = 0;
  document.getElementById("voice-icon-play").classList.remove("hidden");
  document.getElementById("voice-icon-pause").classList.add("hidden");
  document.getElementById("voice-bar-fill").style.width = "0%";
  if (state.resumeMusicAfterVoice) {
    state.resumeMusicAfterVoice = false;
    audioEl.play().then(() => {
      state.isPlaying = true;
      updatePlayerUI();
    }).catch(() => {});
  }
}

function toggleVoicePlayback() {
  if (state.activeVoiceIdx === null) return;
  const frase = FRASES_ESTRELLAS[state.activeVoiceIdx];
  if (!voiceEl.paused) {
    voiceEl.pause();
    document.getElementById("voice-icon-play").classList.remove("hidden");
    document.getElementById("voice-icon-pause").classList.add("hidden");
    if (state.resumeMusicAfterVoice) {
      state.resumeMusicAfterVoice = false;
      audioEl.play().then(() => {
        state.isPlaying = true;
        updatePlayerUI();
      }).catch(() => {});
    }
    return;
  }

  // Pausa suavemente la canción de fondo para que se escuche tu voz clara
  if (state.isPlaying) {
    state.resumeMusicAfterVoice = true;
    audioEl.pause();
    state.isPlaying = false;
    updatePlayerUI();
  }

  voiceEl.src = frase.audio;
  voiceEl.play().then(() => {
    document.getElementById("voice-icon-play").classList.add("hidden");
    document.getElementById("voice-icon-pause").classList.remove("hidden");
    document.getElementById("voice-label").textContent = "Reproduciendo mi voz...";
  }).catch(() => {
    showToast(`Aún no se encontró ${frase.audio}. Graba tu voz y súbela en audios/.`);
    if (state.resumeMusicAfterVoice) {
      state.resumeMusicAfterVoice = false;
      audioEl.play().then(() => {
        state.isPlaying = true;
        updatePlayerUI();
      }).catch(() => {});
    }
  });
}

voiceEl.addEventListener("timeupdate", () => {
  const dur = voiceEl.duration || 0;
  const pct = dur > 0 ? (voiceEl.currentTime / dur) * 100 : 0;
  document.getElementById("voice-bar-fill").style.width = `${pct}%`;
});

voiceEl.addEventListener("ended", () => {
  document.getElementById("voice-label").textContent = "Escuchar de nuevo";
  stopVoiceAudio();
});

/* =====================================================================
   MODAL (Poemas o Estrellas)
   ===================================================================== */
function openModal({ badge, title, htmlBody, footerNote = "", voiceIdx = null }) {
  document.getElementById("modal-badge").textContent = badge;
  document.getElementById("modal-title").textContent = title;
  document.getElementById("modal-body").innerHTML = htmlBody;
  document.getElementById("modal-footer-note").textContent = footerNote;

  const vp = document.getElementById("voice-player");
  if (voiceIdx !== null) {
    state.activeVoiceIdx = voiceIdx;
    const f = FRASES_ESTRELLAS[voiceIdx];
    vp.classList.remove("hidden");
    document.getElementById("voice-label").textContent = "Escucha mi voz <3";
    document.getElementById("voice-file-hint").textContent = "♡";
    document.getElementById("voice-bar-fill").style.width = "0%";
    document.getElementById("voice-icon-play").classList.remove("hidden");
    document.getElementById("voice-icon-pause").classList.add("hidden");
  } else {
    state.activeVoiceIdx = null;
    vp.classList.add("hidden");
  }

  const ov = document.getElementById("modal-overlay");
  ov.classList.add("open");
  ov.setAttribute("aria-hidden", "false");
}

function closeModal() {
  const wasStar = state.activeVoiceIdx !== null && lastOpenedStarModal;
  lastOpenedStarModal = false;
  stopVoiceAudio();
  state.activeVoiceIdx = null;
  const ov = document.getElementById("modal-overlay");
  ov.classList.remove("open");
  ov.setAttribute("aria-hidden", "true");

  if (wasStar && state.activeTab === "frasco") {
    const list = document.getElementById("opened-stars-list");
    const targetCard = list ? list.lastElementChild : null;
    const targetRect = targetCard ? targetCard.getBoundingClientRect() : (list ? list.getBoundingClientRect() : null);
    const toX = targetRect ? targetRect.left + Math.min(targetRect.width / 2, 120) : window.innerWidth / 2;
    const toY = targetRect ? targetRect.top + Math.min(targetRect.height / 2, 40) : window.innerHeight * 0.78;
    animateFlyingStar(window.innerWidth / 2, window.innerHeight / 2, toX, toY, 1.35, 0.35, 640, () => {
      if (targetCard) {
        targetCard.classList.remove("just-added");
        void targetCard.offsetWidth;
        targetCard.classList.add("just-added");
      }
    });
  }
}

/* =====================================================================
   POEMAS (Los 10 poemas exactos de poemas.txt)
   ===================================================================== */
function renderPoems() {
  const grid = document.getElementById("poems-grid");
  grid.innerHTML = "";
  POEMAS.forEach((poema, idx) => {
    const cleanExcerpt = poema.cuerpo
      .replace(/\*\*/g, "")
      .replace(/\*/g, "")
      .split("\n")
      .filter((l) => l.trim() !== "")
      .slice(0, 3)
      .join("\n") + "…";

    const card = document.createElement("article");
    card.className = "poem-card";
    card.innerHTML = `
      <div class="poem-top">
        <span class="poem-num">Poema ${String(idx + 1).padStart(2, "0")}</span>
        <span class="poem-tag">${escapeHTML(poema.tag)}</span>
      </div>
      <h3 class="poem-title">${escapeHTML(poema.titulo)}</h3>
      <p class="poem-excerpt">${escapeHTML(cleanExcerpt)}</p>
      <span class="poem-read-more">Leer completo →</span>
    `;
    card.addEventListener("click", () => {
      openModal({
        badge: poema.tag,
        title: poema.titulo,
        htmlBody: formatPoemHTML(poema.cuerpo),
        footerNote: "Con todo mi amor, para Hernan, Herni, mi amor."
      });
    });
    grid.appendChild(card);
  });
}

/* =====================================================================
   FRASCO DE 100 ESTRELLAS — UI + Lógica sin repeticiones
   ===================================================================== */
function renderJarUI() {
  const total = FRASES_ESTRELLAS.length;
  const opened = state.openedIndices.length;
  const remaining = total - opened;

  document.getElementById("jar-remaining").textContent = remaining;
  document.getElementById("jar-opened-text").textContent = `${opened} de ${total} abiertas`;
  document.getElementById("jar-progress-fill").style.width = `${(opened / total) * 100}%`;

  if (jarSceneRef) jarSceneRef.syncStars(state.openedIndices);

  const list = document.getElementById("opened-stars-list");
  list.innerHTML = "";
  if (opened === 0) {
    list.innerHTML = `<p class="empty-state">Aún no has sacado ninguna estrella. Pulsa «Sacar una estrella» para empezar.</p>`;
    return;
  }

  state.openedIndices.forEach((starIdx, order) => {
    const f = FRASES_ESTRELLAS[starIdx];
    const card = document.createElement("div");
    card.className = "opened-star-card";
    card.innerHTML = `
      <span class="opened-star-icon" aria-hidden="true">★</span>
      <p class="opened-star-text">${escapeHTML(f.texto)}</p>
    `;
    card.addEventListener("click", () => {
      openModal({
        badge: `Estrella #${f.id} · Abierta ${order + 1}`,
        title: "Un recordatorio para ti",
        htmlBody: escapeHTML(f.texto),
        footerNote: "Puedes volver a escuchar mi nota de voz cuando quieras.",
        voiceIdx: starIdx
      });
    });
    list.appendChild(card);
  });
}


/* =====================================================================
   ANIMACIÓN DE ESTRELLA VOLADORA (Frasco -> Pantalla -> Descubiertas)
   ===================================================================== */
let lastOpenedStarModal = false;
function animateFlyingStar(fromX, fromY, toX, toY, startScale, endScale, durationMs, onDone) {
  const el = document.getElementById("flying-star-fx");
  if (!el || !el.animate) {
    if (onDone) onDone();
    return;
  }
  const midX = (fromX + toX) / 2;
  const midY = Math.min(fromY, toY) - 65;

  const anim = el.animate([
    { transform: `translate(${fromX}px, ${fromY}px) translate(-50%, -50%) scale(${startScale}) rotate(0deg)`, opacity: 0.95 },
    { transform: `translate(${midX}px, ${midY}px) translate(-50%, -50%) scale(${Math.max(startScale, endScale) * 1.15}) rotate(140deg)`, opacity: 1, offset: 0.55 },
    { transform: `translate(${toX}px, ${toY}px) translate(-50%, -50%) scale(${endScale}) rotate(290deg)`, opacity: 0.15 }
  ], {
    duration: durationMs,
    easing: "cubic-bezier(0.22, 1, 0.36, 1)",
    fill: "forwards"
  });
  anim.onfinish = () => {
    el.style.opacity = "0";
    if (onDone) onDone();
  };
}

function drawNextStar() {
  const openedSet = new Set(state.openedIndices);
  const available = [];
  for (let i = 0; i < FRASES_ESTRELLAS.length; i++) {
    if (!openedSet.has(i)) available.push(i);
  }

  if (available.length === 0) {
    openModal({
      badge: "Frasco completo",
      title: "Abriste las 120 estrellas ♡",
      htmlBody: "Ya descubriste todas las frases sin que se repitiera ninguna. Puedes pulsar «Llenar de nuevo» para empezar otra vez.",
      footerNote: "Te amo infinito, Herni, mi amor."
    });
    return;
  }

  const chosenIdx = available[Math.floor(Math.random() * available.length)];
  state.openedIndices.push(chosenIdx);
  saveJarState();
  if (jarSceneRef) jarSceneRef.pulseBurst();

  const jarWrap = document.getElementById("jar-3d-wrap");
  const jarRect = jarWrap ? jarWrap.getBoundingClientRect() : null;
  const fromX = jarRect ? jarRect.left + jarRect.width / 2 : window.innerWidth / 2;
  const fromY = jarRect ? jarRect.top + jarRect.height * 0.45 : window.innerHeight * 0.4;
  const toX = window.innerWidth / 2;
  const toY = window.innerHeight / 2;

  animateFlyingStar(fromX, fromY, toX, toY, 0.35, 1.85, 620, () => {
    renderJarUI();
    lastOpenedStarModal = true;
    const f = FRASES_ESTRELLAS[chosenIdx];
    openModal({
      badge: `Estrella #${f.id} (${state.openedIndices.length}/${FRASES_ESTRELLAS.length})`,
      title: "Para Hernan, Herni, mi amor",
      htmlBody: escapeHTML(f.texto),
      footerNote: `Quedan ${FRASES_ESTRELLAS.length - state.openedIndices.length} estrellas distintas en el frasco.`,
      voiceIdx: chosenIdx
    });
  });
}

function resetJar() {
  state.openedIndices = [];
  saveJarState();
  renderJarUI();
  showToast("Las 120 estrellas volvieron al frasco");
}

/* =====================================================================
   ESCENA 3D #1: Frasco de cristal 3D con 100 estrellas + órbita Kurona
   ===================================================================== */
function initJar3D() {
  const container = document.getElementById("jar-3d-wrap");
  if (!window.THREE || !container) return null;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(42, Math.max(1, container.clientWidth) / Math.max(1, container.clientHeight), 0.1, 100);
  camera.position.set(0, 0.4, 7.2);

  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setSize(Math.max(1, container.clientWidth), Math.max(1, container.clientHeight));
  container.appendChild(renderer.domElement);

  const ambient = new THREE.AmbientLight(0xd8f3ff, 0.85);
  scene.add(ambient);
  const keyLight = new THREE.PointLight(0x7dd3fc, 2.1, 24);
  keyLight.position.set(3, 4, 4);
  scene.add(keyLight);
  const rimLight = new THREE.PointLight(0xe0f2fe, 1.35, 22);
  rimLight.position.set(-4, -1, 3);
  scene.add(rimLight);
  const innerStarLight = new THREE.PointLight(0xffe066, 1.85, 9);
  innerStarLight.position.set(0, -0.3, 0);
  scene.add(innerStarLight);

  const group = new THREE.Group();
  scene.add(group);

  // Material de vidrio celeste translúcido
  const glassMat = new THREE.MeshPhysicalMaterial({
    color: 0x8be2ff,
    emissive: 0x075985,
    emissiveIntensity: 0.1,
    transparent: true,
    opacity: 0.17,
    roughness: 0.08,
    metalness: 0.08,
    side: THREE.DoubleSide,
    depthWrite: false
  });

  // Cuerpo del frasco
  const body = new THREE.Mesh(new THREE.CylinderGeometry(1.42, 1.48, 3.1, 40, 1, false), glassMat);
  body.position.y = -0.25;
  group.add(body);

  // Aros de borde luminoso (estilo HUD sutil)
  const rimMat = new THREE.MeshBasicMaterial({ color: 0xbae6fd, transparent: true, opacity: 0.68 });
  const topRim = new THREE.Mesh(new THREE.TorusGeometry(1.41, 0.025, 12, 48), rimMat);
  topRim.rotation.x = Math.PI / 2;
  topRim.position.y = 1.28;
  group.add(topRim);

  const botRim = new THREE.Mesh(new THREE.TorusGeometry(1.47, 0.03, 12, 48), rimMat);
  botRim.rotation.x = Math.PI / 2;
  botRim.position.y = -1.78;
  group.add(botRim);

  // Cuello y tapa
  const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.96, 1.25, 0.42, 32), glassMat);
  neck.position.y = 1.48;
  group.add(neck);

  const lid = new THREE.Mesh(
    new THREE.CylinderGeometry(1.02, 1.02, 0.36, 32),
    new THREE.MeshStandardMaterial({ color: 0x0c4a6e, emissive: 0x0284c7, emissiveIntensity: 0.35, roughness: 0.3, metalness: 0.55 })
  );
  lid.position.y = 1.84;
  group.add(lid);

  // Órbita Planet Hotline (guiño a Kurona de Blue Lock)
  const orbitRing = new THREE.Mesh(
    new THREE.TorusGeometry(2.15, 0.015, 8, 72),
    new THREE.MeshBasicMaterial({ color: 0xbae6fd, transparent: true, opacity: 0.46 })
  );
  orbitRing.rotation.x = Math.PI * 0.42;
  orbitRing.rotation.y = Math.PI * 0.14;
  group.add(orbitRing);

  const comet = new THREE.Mesh(
    new THREE.SphereGeometry(0.085, 14, 14),
    new THREE.MeshBasicMaterial({ color: 0xffb3d1 })
  );
  group.add(comet);

  // Geometría real de estrella de 5 puntas en 3D
  function createStar3DGeometry(outerR = 0.145, innerR = 0.064, depth = 0.048) {
    const shape = new THREE.Shape();
    const spikes = 5;
    for (let i = 0; i < spikes * 2; i++) {
      const r = i % 2 === 0 ? outerR : innerR;
      const a = (i / (spikes * 2)) * Math.PI * 2 - Math.PI / 2;
      const x = Math.cos(a) * r;
      const y = Math.sin(a) * r;
      if (i === 0) shape.moveTo(x, y);
      else shape.lineTo(x, y);
    }
    shape.closePath();
    const geo = new THREE.ExtrudeGeometry(shape, {
      depth,
      bevelEnabled: true,
      bevelThickness: 0.015,
      bevelSize: 0.012,
      bevelSegments: 2
    });
    geo.center();
    return geo;
  }

  // Textura de halo dorado suave para que cada estrella realmente brille
  function createYellowGlowTexture() {
    const c = document.createElement("canvas");
    c.width = 128;
    c.height = 128;
    const ctx = c.getContext("2d");
    const g = ctx.createRadialGradient(64, 64, 4, 64, 64, 62);
    g.addColorStop(0, "rgba(255, 248, 170, 0.95)");
    g.addColorStop(0.28, "rgba(255, 215, 40, 0.58)");
    g.addColorStop(0.62, "rgba(255, 190, 0, 0.18)");
    g.addColorStop(1, "rgba(255, 180, 0, 0)");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 128, 128);
    return new THREE.CanvasTexture(c);
  }
  const glowTex = createYellowGlowTexture();

  // 100 estrellas 3D reales — TODAS amarillas brillantes con halo luminoso
  const starGeo = createStar3DGeometry(0.145, 0.064, 0.05);
  const starMat = new THREE.MeshBasicMaterial({
    color: 0xffe44d,
    toneMapped: false
  });
  const glowMat = new THREE.SpriteMaterial({
    map: glowTex,
    color: 0xffdc3b,
    transparent: true,
    opacity: 0.78,
    blending: THREE.AdditiveBlending,
    depthWrite: false
  });

  const starMeshes = [];
  for (let i = 0; i < FRASES_ESTRELLAS.length; i++) {
    const r = Math.sqrt((i + 0.5) / FRASES_ESTRELLAS.length) * 1.1;
    const angle = i * 2.39996;
    const y = -1.5 + ((i * 0.188) % 2.45);

    const starWrap = new THREE.Group();
    const m = new THREE.Mesh(starGeo, starMat);
    m.rotation.set((i * 0.5) % 0.6 - 0.3, angle, (i * 0.3) % 0.5);
    starWrap.add(m);

    const halo = new THREE.Sprite(glowMat.clone());
    halo.scale.set(0.46, 0.46, 1);
    starWrap.add(halo);

    starWrap.position.set(Math.cos(angle) * r, y, Math.sin(angle) * r);
    starWrap.userData = {
      baseY: y,
      phase: i * 0.41,
      speed: 0.85 + (i % 5) * 0.2,
      mesh: m,
      halo
    };
    group.add(starWrap);
    starMeshes.push(starWrap);
  }

  // Arrastre con mouse o dedo para rotar el frasco en 3D
  let isDragging = false;
  let prevX = 0;
  let prevY = 0;
  let targetRotY = 0.2;
  let targetRotX = 0.12;
  let burstTimer = 0;

  const dom = renderer.domElement;
  dom.addEventListener("pointerdown", (e) => {
    isDragging = true;
    prevX = e.clientX;
    prevY = e.clientY;
  });
  window.addEventListener("pointerup", () => { isDragging = false; });
  window.addEventListener("pointermove", (e) => {
    if (!isDragging) return;
    targetRotY += (e.clientX - prevX) * 0.011;
    targetRotX = Math.max(-0.55, Math.min(0.55, targetRotX + (e.clientY - prevY) * 0.008));
    prevX = e.clientX;
    prevY = e.clientY;
  });

  function syncStars(openedArr) {
    const openedSet = new Set(openedArr);
    starMeshes.forEach((m, i) => {
      m.visible = !openedSet.has(i);
    });
  }

  function pulseBurst() {
    burstTimer = 1.0;
  }

  function resize() {
    const w = Math.max(1, container.clientWidth);
    const h = Math.max(1, container.clientHeight);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h);
  }
  window.addEventListener("resize", resize);

  syncStars(state.openedIndices);

  const clock = new THREE.Clock();
  function animate() {
    requestAnimationFrame(animate);
    const t = clock.getElapsedTime();

    if (!isDragging) targetRotY += 0.004;
    group.rotation.y += (targetRotY - group.rotation.y) * 0.08;
    group.rotation.x += (targetRotX - group.rotation.x) * 0.08;

    // Cometa en órbita
    comet.position.set(
      Math.cos(t * 1.15) * 2.15,
      Math.sin(t * 1.15) * 0.55,
      Math.sin(t * 1.15) * 2.08
    );

    // Estrellas amarillas titilando con brillo suave
    for (const m of starMeshes) {
      if (!m.visible) continue;
      const pulse = Math.sin(t * m.userData.speed + m.userData.phase);
      m.position.y = m.userData.baseY + pulse * 0.055;
      m.userData.mesh.rotation.y = t * 0.85 + m.userData.phase;
      const hs = 0.42 + (pulse * 0.5 + 0.5) * 0.16;
      m.userData.halo.scale.set(hs, hs, 1);
      m.userData.halo.material.opacity = 0.58 + (pulse * 0.5 + 0.5) * 0.34;
    }

    if (burstTimer > 0) {
      burstTimer = Math.max(0, burstTimer - 0.025);
      const s = 1 + Math.sin(burstTimer * Math.PI) * 0.07;
      group.scale.set(s, s, s);
      keyLight.intensity = 2.2 + burstTimer * 2.5;
    } else {
      group.scale.set(1, 1, 1);
      keyLight.intensity = 2.2;
    }

    renderer.render(scene, camera);
  }
  animate();

  return { syncStars, pulseBurst, resize };
}

/* =====================================================================
   ESCENA 3D #2: Flor de Loto 3D giratoria con pétalos que se abren
   ===================================================================== */
function initLotus3D() {
  const container = document.getElementById("lotus-3d-wrap");
  if (!window.THREE || !container) return null;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(
    36,
    Math.max(1, container.clientWidth) / Math.max(1, container.clientHeight),
    0.1,
    120
  );
  // Cámara fija (sin moverse en lugar de los pétalos) para apreciar la apertura física real
  let targetCamDist = 7.1;
  let camDist = 7.1;
  camera.position.set(0, 2.35, camDist);
  camera.lookAt(0, 0.18, 0);

  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setSize(Math.max(1, container.clientWidth), Math.max(1, container.clientHeight));
  container.appendChild(renderer.domElement);

  scene.add(new THREE.AmbientLight(0xd1fae5, 0.9));
  const stemLight = new THREE.DirectionalLight(0xffffff, 0.7);
  stemLight.position.set(2, 4, 3);
  scene.add(stemLight);

  const lotusGroup = new THREE.Group();
  lotusGroup.position.y = -0.78;
  scene.add(lotusGroup);

  const EXACT_PHRASES = IDIOMAS_LOTO.map((item) => item.texto);
  const fontStack = "'Segoe UI', 'Noto Sans', 'Cormorant Garamond', sans-serif";

  function isRTL(text) {
    return /[\u0591-\u07FF\uFB1D-\uFDFD\uFE70-\uFEFC]/.test(text);
  }
  function easeInOutCubic(x) {
    return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
  }
  function clamp01(v) {
    return Math.max(0, Math.min(1, v));
  }

  // Superficie tipográfica continua y densa en forma de pétalo de loto
  function createPetalTextTexture(phraseIdx, paletteStops) {
    const W = 512, H = 768;
    const c = document.createElement("canvas");
    c.width = W; c.height = H;
    const ctx = c.getContext("2d");
    ctx.clearRect(0, 0, W, H);

    ctx.save();
    ctx.beginPath();
    const steps = 64;
    for (let i = 0; i <= steps; i++) {
      const v = i / steps;
      const hw = Math.sin(Math.pow(v, 0.58) * Math.PI) * (W * 0.465);
      const x = W / 2 + hw;
      const y = H - v * (H - 16) - 6;
      if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    for (let i = steps; i >= 0; i--) {
      const v = i / steps;
      const hw = Math.sin(Math.pow(v, 0.58) * Math.PI) * (W * 0.465);
      const x = W / 2 - hw;
      const y = H - v * (H - 16) - 6;
      ctx.lineTo(x, y);
    }
    ctx.closePath();
    ctx.clip();

    const ao = ctx.createLinearGradient(0, H, 0, 0);
    ao.addColorStop(0.0, "rgba(110, 10, 48, 0.5)");
    ao.addColorStop(0.32, "rgba(190, 24, 93, 0.16)");
    ao.addColorStop(0.72, "rgba(249, 168, 212, 0.08)");
    ao.addColorStop(1.0, "rgba(255, 248, 236, 0.14)");
    ctx.fillStyle = ao;
    ctx.fillRect(0, 0, W, H);

    const tGrad = ctx.createLinearGradient(0, H, 0, 0);
    paletteStops.forEach(([s, col]) => tGrad.addColorStop(s, col));
    ctx.fillStyle = tGrad;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";

    const rows = 28;
    const rowH = H / rows;
    for (let r = 0; r < rows; r++) {
      const phrase = EXACT_PHRASES[(phraseIdx + r) % EXACT_PHRASES.length];
      const rtl = isRTL(phrase);
      if ("direction" in ctx) ctx.direction = rtl ? "rtl" : "ltr";
      let fs = 24;
      ctx.font = `700 ${fs}px ${fontStack}`;
      const line = `${phrase}  ·  ${phrase}  ·  ${phrase}  ·  ${phrase}`;
      const tw = ctx.measureText(line).width;
      if (tw > W * 1.48) {
        fs = Math.max(15, Math.floor(fs * ((W * 1.48) / tw)));
        ctx.font = `700 ${fs}px ${fontStack}`;
      }
      ctx.fillText(line, W / 2 + (r % 2 === 0 ? -12 : 12), r * rowH + rowH * 0.5);
    }
    ctx.restore();

    const tex = new THREE.CanvasTexture(c);
    tex.anisotropy = 4;
    tex.needsUpdate = true;
    return tex;
  }

  const palettes = [
    [[0.0, "#7a0e36"], [0.3, "#c2185b"], [0.68, "#f472b6"], [1.0, "#fff8eb"]],
    [[0.0, "#881337"], [0.32, "#db2777"], [0.7, "#f9a8d4"], [1.0, "#fffdf7"]],
    [[0.0, "#86198f"], [0.32, "#e879f9"], [0.72, "#fbcfe8"], [1.0, "#fff6e5"]]
  ];

  function createMorphPetalGeo(width, height, cupDepth) {
    const segU = 14, segV = 20;
    const geo = new THREE.BufferGeometry();
    const pos = new Float32Array((segU + 1) * (segV + 1) * 3);
    const uv = new Float32Array((segU + 1) * (segV + 1) * 2);
    const idx = [];
    let p = 0;
    for (let iv = 0; iv <= segV; iv++) {
      const v = iv / segV;
      for (let iu = 0; iu <= segU; iu++) {
        const u = (iu / segU) * 2 - 1;
        pos[p * 3] = u * width;
        pos[p * 3 + 1] = v * height;
        pos[p * 3 + 2] = -(1 - u * u) * cupDepth * (1 - v * 0.25);
        uv[p * 2] = iu / segU;
        uv[p * 2 + 1] = v;
        p++;
      }
    }
    for (let iv = 0; iv < segV; iv++) {
      for (let iu = 0; iu < segU; iu++) {
        const a = iv * (segU + 1) + iu, b = a + 1;
        const c = (iv + 1) * (segU + 1) + iu, d = c + 1;
        idx.push(a, b, d, a, d, c);
      }
    }
    geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    geo.setAttribute("uv", new THREE.BufferAttribute(uv, 2));
    geo.setIndex(idx);
    geo.computeVertexNormals();
    return { geo, segU, segV };
  }

  // 32 pétalos en 4 capas concéntricas bien separadas (sin cruzarse ni atravesarse)
  const layers = [
    // Exteriores (10): más bajas y abiertas, espacio radial amplio
    {
      count: 10, width: 0.90, height: 2.36, closedR: 0.36, openR: 0.62, y: -0.04,
      cup: 0.24, closedTilt: -0.10, openTilt: 1.06,
      closedBend: -0.26, openBend: 0.34,
      rotOff: 0, startPhase: 0.0, endPhase: 0.42
    },
    // Medio-exteriores (8): escalonadas en el hueco entre las exteriores
    {
      count: 8, width: 0.80, height: 2.22, closedR: 0.29, openR: 0.48, y: 0.04,
      cup: 0.22, closedTilt: -0.11, openTilt: 0.78,
      closedBend: -0.22, openBend: 0.26,
      rotOff: Math.PI / 8, startPhase: 0.18, endPhase: 0.60
    },
    // Medio-interiores (8): claramente por encima y más erguidas
    {
      count: 8, width: 0.68, height: 2.04, closedR: 0.22, openR: 0.34, y: 0.12,
      cup: 0.18, closedTilt: -0.11, openTilt: 0.50,
      closedBend: -0.18, openBend: 0.18,
      rotOff: Math.PI / 16, startPhase: 0.38, endPhase: 0.80
    },
    // Interiores (6): rodean el centro sin chocar con las demás
    {
      count: 6, width: 0.56, height: 1.82, closedR: 0.15, openR: 0.20, y: 0.20,
      cup: 0.15, closedTilt: -0.10, openTilt: 0.24,
      closedBend: -0.14, openBend: 0.10,
      rotOff: Math.PI / 6, startPhase: 0.58, endPhase: 1.0
    }
  ];

  const petalObjects = [];
  let gIdx = 0;
  layers.forEach((L, lIdx) => {
    for (let i = 0; i < L.count; i++) {
      const angle = L.rotOff + (i / L.count) * Math.PI * 2;
      const angleGroup = new THREE.Group();
      angleGroup.rotation.y = angle;
      angleGroup.position.y = L.y;

      const pivot = new THREE.Group();
      pivot.position.z = L.closedR;
      angleGroup.add(pivot);

      const tex = createPetalTextTexture(gIdx, palettes[lIdx % palettes.length]);
      const mat = new THREE.MeshBasicMaterial({
        map: tex,
        transparent: true,
        opacity: 0.96,
        side: THREE.DoubleSide,
        alphaTest: 0.14,
        depthWrite: true
      });

      const { geo, segU, segV } = createMorphPetalGeo(L.width, L.height, L.cup);
      const mesh = new THREE.Mesh(geo, mat);
      mesh.renderOrder = lIdx + 1;
      pivot.add(mesh);
      lotusGroup.add(angleGroup);

      const indivOffset = (i / L.count) * 0.06;
      const tiltVar = ((i % 3) - 1) * 0.01;
      petalObjects.push({
        pivot, mesh, mat,
        width: L.width, height: L.height, cup: L.cup,
        closedR: L.closedR, openR: L.openR,
        closedTilt: L.closedTilt, openTilt: L.openTilt + tiltVar,
        closedBend: L.closedBend, openBend: L.openBend + tiltVar * 0.6,
        startPhase: Math.max(0, L.startPhase + indivOffset),
        endPhase: Math.min(1, L.endPhase + indivOffset * 0.65),
        curTilt: L.closedTilt,
        curBend: L.closedBend,
        segU, segV, langIdx: gIdx
      });
      gIdx++;
    }
  });

  // Centro (receptáculo tipográfico) + estambres
  const podCanvas = document.createElement("canvas");
  podCanvas.width = 512; podCanvas.height = 512;
  const pctx = podCanvas.getContext("2d");
  pctx.clearRect(0, 0, 512, 512);
  pctx.textAlign = "center";
  pctx.textBaseline = "middle";
  [200, 152, 105, 58].forEach((rad, ri) => {
    const str = "Te amo · Munakuyki · I love you · ";
    pctx.fillStyle = ri % 2 === 0 ? "#ffe58f" : "#fff8df";
    pctx.font = `700 ${20 - ri * 2}px ${fontStack}`;
    for (let k = 0; k < str.length; k++) {
      const a = (k / str.length) * Math.PI * 2;
      pctx.save();
      pctx.translate(256 + Math.cos(a) * rad, 256 + Math.sin(a) * rad);
      pctx.rotate(a + Math.PI / 2);
      pctx.fillText(str[k], 0, 0);
      pctx.restore();
    }
  });
  const podMesh = new THREE.Mesh(
    new THREE.CircleGeometry(0.42, 32),
    new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(podCanvas), transparent: true, alphaTest: 0.08, side: THREE.DoubleSide })
  );
  podMesh.rotation.x = -Math.PI / 2;
  podMesh.position.y = 0.86;
  lotusGroup.add(podMesh);

  const stamCanvas = document.createElement("canvas");
  stamCanvas.width = 96; stamCanvas.height = 220;
  const sctx = stamCanvas.getContext("2d");
  sctx.clearRect(0, 0, 96, 220);
  sctx.fillStyle = "#fff1b8";
  sctx.font = `700 22px ${fontStack}`;
  sctx.textAlign = "center";
  sctx.save();
  sctx.translate(48, 110);
  sctx.rotate(-Math.PI / 2);
  sctx.fillText("Te amo · Ti amo", 0, 0);
  sctx.restore();
  const stamMat = new THREE.MeshBasicMaterial({
    map: new THREE.CanvasTexture(stamCanvas),
    transparent: true,
    alphaTest: 0.08,
    side: THREE.DoubleSide
  });
  const stamensGroup = new THREE.Group();
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * Math.PI * 2;
    const sm = new THREE.Mesh(new THREE.PlaneGeometry(0.18, 0.54), stamMat);
    sm.position.set(Math.cos(a) * 0.4, 1.04, Math.sin(a) * 0.4);
    sm.rotation.y = -a + Math.PI / 2;
    sm.rotation.x = 0.14;
    stamensGroup.add(sm);
  }
  lotusGroup.add(stamensGroup);

  // Brillo volumétrico cálido en el corazón de la flor (se intensifica al abrirse)
  function createHeartGlowTex() {
    const c = document.createElement("canvas");
    c.width = 256; c.height = 256;
    const ctx = c.getContext("2d");
    const g = ctx.createRadialGradient(128, 128, 8, 128, 128, 124);
    g.addColorStop(0.0, "rgba(255, 244, 210, 0.92)");
    g.addColorStop(0.28, "rgba(255, 175, 215, 0.56)");
    g.addColorStop(0.62, "rgba(236, 72, 153, 0.2)");
    g.addColorStop(1.0, "rgba(236, 72, 153, 0)");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 256, 256);
    return new THREE.CanvasTexture(c);
  }
  const heartGlow = new THREE.Sprite(
    new THREE.SpriteMaterial({
      map: createHeartGlowTex(),
      transparent: true,
      opacity: 0.45,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    })
  );
  heartGlow.position.set(0, 1.0, 0);
  heartGlow.scale.set(2.4, 2.4, 1);
  lotusGroup.add(heartGlow);

  // Polen / destellos luminosos que suben suavemente desde el centro al florecer
  const polCount = 46;
  const polPos = new Float32Array(polCount * 3);
  const polCol = new Float32Array(polCount * 3);
  const polSpeed = [];
  const cpIvory = new THREE.Color("#fff3c4");
  const cpRose = new THREE.Color("#f9a8d4");
  for (let i = 0; i < polCount; i++) {
    const r = Math.random() * 1.15;
    const a = Math.random() * Math.PI * 2;
    polPos[i * 3] = Math.cos(a) * r;
    polPos[i * 3 + 1] = 0.65 + Math.random() * 2.2;
    polPos[i * 3 + 2] = Math.sin(a) * r;
    const c = i % 2 === 0 ? cpIvory : cpRose;
    polCol[i * 3] = c.r; polCol[i * 3 + 1] = c.g; polCol[i * 3 + 2] = c.b;
    polSpeed.push(0.004 + Math.random() * 0.007);
  }
  const polGeo = new THREE.BufferGeometry();
  polGeo.setAttribute("position", new THREE.BufferAttribute(polPos, 3));
  polGeo.setAttribute("color", new THREE.BufferAttribute(polCol, 3));
  const polDotCanvas = document.createElement("canvas");
  polDotCanvas.width = 64; polDotCanvas.height = 64;
  const pdctx = polDotCanvas.getContext("2d");
  const pdg = pdctx.createRadialGradient(32, 32, 2, 32, 32, 30);
  pdg.addColorStop(0, "rgba(255,255,255,1)");
  pdg.addColorStop(0.5, "rgba(255,220,235,0.5)");
  pdg.addColorStop(1, "rgba(255,180,220,0)");
  pdctx.fillStyle = pdg; pdctx.fillRect(0, 0, 64, 64);
  const polMat = new THREE.PointsMaterial({
    size: 0.14,
    map: new THREE.CanvasTexture(polDotCanvas),
    vertexColors: true,
    transparent: true,
    opacity: 0.65,
    blending: THREE.AdditiveBlending,
    depthWrite: false
  });
  const pollen = new THREE.Points(polGeo, polMat);
  lotusGroup.add(pollen);

  // Aplica movimiento físico de apertura a cada pétalo (ángulo, posición radial y curvatura)
  const slider = document.getElementById("lotus-bloom-slider");
  function applyPhysicalBloom(t) {
    const clamped = clamp01(t);
    for (const obj of petalObjects) {
      const localRaw = clamp01((clamped - obj.startPhase) / (obj.endPhase - obj.startPhase));
      const k = easeInOutCubic(localRaw);

      // 1) Ángulo individual de apertura desde la base del pétalo
      obj.curTilt = obj.closedTilt + (obj.openTilt - obj.closedTilt) * k;
      obj.pivot.rotation.x = obj.curTilt;
      // 2) Separación física radial desde el centro
      obj.pivot.position.z = obj.closedR + (obj.openR - obj.closedR) * k;
      // 3) Curvatura física (doblado hacia adentro cerrado -> hacia afuera abierto)
      const bend = obj.closedBend + (obj.openBend - obj.closedBend) * k;
      obj.curBend = bend;
      const posAttr = obj.mesh.geometry.attributes.position;
      let p = 0;
      for (let iv = 0; iv <= obj.segV; iv++) {
        const v = iv / obj.segV;
        for (let iu = 0; iu <= obj.segU; iu++) {
          const u = (iu / obj.segU) * 2 - 1;
          const concave = -(1 - u * u) * obj.cup * (1 - v * 0.25);
          posAttr.setXYZ(p, u * obj.width, v * obj.height, concave + Math.pow(v, 1.85) * bend);
          p++;
        }
      }
      posAttr.needsUpdate = true;
    }

    const reveal = easeInOutCubic(clamp01((clamped - 0.52) / 0.44));
    podMesh.scale.set(0.5 + reveal * 0.5, 0.5 + reveal * 0.5, 1);
    stamensGroup.scale.set(0.45 + reveal * 0.55, 0.2 + reveal * 0.8, 0.45 + reveal * 0.55);

    if (slider) slider.value = Math.round(clamped * 100);
  }

  let isDragging = false;
  let prevX = 0, prevY = 0;
  let targetY = 0, targetX = 0;
  let globalBloom = 0;
  let targetBloom = 0;
  let isAnimatingBloom = false;
  let manualScrub = false;

  const btnToggle = document.getElementById("btn-toggle-lotus");
  function replayBloom() {
    manualScrub = false;
    globalBloom = 0;
    targetBloom = 1;
    state.lotusOpen = true;
    isAnimatingBloom = true;
    applyPhysicalBloom(0);
    if (btnToggle) btnToggle.textContent = "Cerrar capullo";
  }

  if (slider) {
    slider.addEventListener("input", (e) => {
      manualScrub = true;
      isAnimatingBloom = false;
      globalBloom = Number(e.target.value) / 100;
      targetBloom = globalBloom;
      state.lotusOpen = globalBloom > 0.5;
      applyPhysicalBloom(globalBloom);
      if (btnToggle) btnToggle.textContent = state.lotusOpen ? "Cerrar capullo" : "▶ Ver florecer";
    });
  }

  const dom = renderer.domElement;
  dom.addEventListener("pointerdown", (e) => { isDragging = true; prevX = e.clientX; prevY = e.clientY; });
  window.addEventListener("pointerup", () => { isDragging = false; });
  window.addEventListener("pointermove", (e) => {
    if (!isDragging) return;
    targetY += (e.clientX - prevX) * 0.012;
    targetX = Math.max(-0.14, Math.min(0.45, targetX + (e.clientY - prevY) * 0.005));
    prevX = e.clientX; prevY = e.clientY;
  });
  dom.addEventListener("wheel", (e) => {
    e.preventDefault();
    targetCamDist = Math.max(4.0, Math.min(10.5, targetCamDist + e.deltaY * 0.006));
  }, { passive: false });

  function highlightIndex(idx) {
    petalObjects.forEach((obj) => { obj.mat.opacity = obj.langIdx === idx ? 1.0 : 0.72; });
  }

  function setOpen(open) {
    manualScrub = false;
    state.lotusOpen = open;
    if (open) {
      if (globalBloom > 0.96) globalBloom = 0; // si ya está abierta, repite desde capullo
      targetBloom = 1;
    } else {
      targetBloom = 0;
    }
    isAnimatingBloom = true;
    if (btnToggle) btnToggle.textContent = open ? "Cerrar capullo" : "▶ Ver florecer";
  }

  function resize() {
    const w = Math.max(1, container.clientWidth);
    const h = Math.max(1, container.clientHeight);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h);
    if (!manualScrub && globalBloom < 0.02) {
      setTimeout(() => replayBloom(), 900);
    }
  }
  window.addEventListener("resize", resize);

  applyPhysicalBloom(0);

  function animate() {
    requestAnimationFrame(animate);

    camDist += (targetCamDist - camDist) * 0.08;
    camera.position.set(0, 2.35, camDist);
    camera.lookAt(0, 0.18, 0);

    if (isAnimatingBloom && Math.abs(targetBloom - globalBloom) > 0.001) {
      const step = targetBloom > globalBloom ? 0.0042 : 0.0085;
      globalBloom += Math.sign(targetBloom - globalBloom) * Math.min(step, Math.abs(targetBloom - globalBloom));
      applyPhysicalBloom(globalBloom);
      const allAtTarget = petalObjects.every((obj) => {
        const goalTilt = targetBloom >= 0.5 ? obj.openTilt : obj.closedTilt;
        return Math.abs(obj.curTilt - goalTilt) < 0.002;
      });
      if (Math.abs(targetBloom - globalBloom) <= 0.0005 && allAtTarget) {
        globalBloom = targetBloom;
        applyPhysicalBloom(globalBloom);
        isAnimatingBloom = false;
      }
    }

    // Luz interior que se derrama a medida que se abre el loto
    const nowSec = performance.now() * 0.001;
    const gs = 1.9 + globalBloom * 2.1 + Math.sin(nowSec * 1.8) * 0.14;
    heartGlow.scale.set(gs, gs, 1);
    heartGlow.material.opacity = 0.25 + globalBloom * 0.52 + Math.sin(nowSec * 1.8) * 0.06;

    // Polen luminoso subiendo suavemente desde el centro
    const pArr = polGeo.attributes.position.array;
    for (let i = 0; i < polCount; i++) {
      pArr[i * 3 + 1] += polSpeed[i];
      if (pArr[i * 3 + 1] > 3.2) {
        const r = Math.random() * 0.9;
        const a = Math.random() * Math.PI * 2;
        pArr[i * 3] = Math.cos(a) * r;
        pArr[i * 3 + 1] = 0.65;
        pArr[i * 3 + 2] = Math.sin(a) * r;
      }
    }
    polGeo.attributes.position.needsUpdate = true;
    polMat.opacity = 0.22 + globalBloom * 0.56;

    if (!isDragging && state.lotusAutoRotate) targetY += 0.004;
    lotusGroup.rotation.y += (targetY - lotusGroup.rotation.y) * 0.08;
    lotusGroup.rotation.x += (targetX - lotusGroup.rotation.x) * 0.08;
    // Respiración muy sutil del loto flotante
    lotusGroup.position.y = -0.78 + Math.sin(nowSec * 1.1) * 0.05;

    renderer.render(scene, camera);
  }
  animate();

  return { highlightIndex, resize, setOpen, replayBloom };
}

function renderLotusPills() {
  const wrap = document.getElementById("lotus-pills");
  wrap.innerHTML = "";
  IDIOMAS_LOTO.forEach((item, idx) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "lotus-pill" + (idx === state.selectedLotusIdx ? " active" : "");
    btn.textContent = item.texto;
    btn.addEventListener("click", () => {
      state.selectedLotusIdx = idx;
      if (!state.lotusOpen) {
        state.lotusOpen = true;
        document.getElementById("btn-toggle-lotus").textContent = "Cerrar la flor 3D";
      }
      document.getElementById("lotus-phrase").textContent = item.texto;
      document.getElementById("lotus-meta").textContent = `${item.idioma} — ${item.nota}`;
      document.querySelectorAll(".lotus-pill").forEach((el, i) => {
        el.classList.toggle("active", i === idx);
      });
      if (lotusSceneRef) lotusSceneRef.highlightIndex(idx);
    });
    wrap.appendChild(btn);
  });
}

/* =====================================================================
   LLUVIA DE TULIPANES, BRILLITOS Y MINI PÍXELES VERDES (Minecraft)
   ===================================================================== */
function initAmbientCanvas() {
  const canvas = document.getElementById("ambient-canvas");
  const ctx = canvas.getContext("2d");
  let w = 0;
  let h = 0;
  const tulips = [];
  const sparkles = [];

  function resize() {
    w = canvas.width = window.innerWidth;
    h = canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener("resize", resize);

  for (let i = 0; i < Math.min(18, Math.max(9, Math.floor(window.innerWidth / 82))); i++) {
    tulips.push({
      x: Math.random() * w,
      y: Math.random() * h,
      size: 10 + Math.random() * 10,
      speedY: 0.42 + Math.random() * 0.6,
      drift: Math.random() * Math.PI * 2,
      driftSpeed: 0.008 + Math.random() * 0.012,
      angle: (Math.random() - 0.5) * 0.7,
      spin: (Math.random() - 0.5) * 0.008,
      alpha: 0.24 + Math.random() * 0.36,
      hue: Math.random() > 0.3 ? "rgba(110, 255, 175," : "rgba(218, 255, 232,"
    });
  }

  for (let i = 0; i < Math.min(54, Math.max(24, Math.floor(window.innerWidth / 25))); i++) {
    sparkles.push({
      x: Math.random() * w,
      y: Math.random() * h,
      r: 0.9 + Math.random() * 2.2,
      speedY: 0.16 + Math.random() * 0.4,
      phase: Math.random() * Math.PI * 2,
      twinkle: 0.02 + Math.random() * 0.03,
      isPixel: i % 5 === 0 // Guiño sutil a Minecraft (esmeralda/XP)
    });
  }

  function drawTulip(t) {
    ctx.save();
    ctx.translate(t.x, t.y);
    ctx.rotate(t.angle);
    const s = t.size;

    ctx.strokeStyle = `rgba(57, 255, 136, ${t.alpha * 0.7})`;
    ctx.lineWidth = 1.3;
    ctx.beginPath();
    ctx.moveTo(0, s * 0.3);
    ctx.quadraticCurveTo(s * 0.15, s * 0.9, 0, s * 1.38);
    ctx.stroke();

    ctx.fillStyle = `${t.hue}${t.alpha})`;
    ctx.shadowColor = "rgba(57, 255, 136, 0.5)";
    ctx.shadowBlur = 9;
    ctx.beginPath();
    ctx.moveTo(0, s * 0.45);
    ctx.bezierCurveTo(-s * 0.52, s * 0.2, -s * 0.42, -s * 0.65, 0, -s * 0.88);
    ctx.bezierCurveTo(s * 0.42, -s * 0.65, s * 0.52, s * 0.2, 0, s * 0.45);
    ctx.fill();

    ctx.beginPath();
    ctx.moveTo(-s * 0.06, s * 0.44);
    ctx.bezierCurveTo(-s * 0.66, s * 0.22, -s * 0.72, -s * 0.48, -s * 0.34, -s * 0.76);
    ctx.bezierCurveTo(-s * 0.18, -s * 0.42, -s * 0.12, 0, -s * 0.06, s * 0.44);
    ctx.fill();

    ctx.beginPath();
    ctx.moveTo(s * 0.06, s * 0.44);
    ctx.bezierCurveTo(s * 0.66, s * 0.22, s * 0.72, -s * 0.48, s * 0.34, -s * 0.76);
    ctx.bezierCurveTo(s * 0.18, -s * 0.42, s * 0.12, 0, s * 0.06, s * 0.44);
    ctx.fill();
    ctx.restore();
  }

  function animate() {
    ctx.clearRect(0, 0, w, h);

    for (const sp of sparkles) {
      sp.y += sp.speedY;
      sp.phase += sp.twinkle;
      if (sp.y > h + 10) {
        sp.y = -10;
        sp.x = Math.random() * w;
      }
      const alpha = 0.22 + 0.72 * Math.abs(Math.sin(sp.phase));
      ctx.save();
      ctx.fillStyle = sp.isPixel
        ? `rgba(57, 255, 136, ${alpha * 0.85})`
        : `rgba(195, 255, 222, ${alpha})`;
      ctx.shadowColor = "rgba(57, 255, 136, 0.8)";
      ctx.shadowBlur = 7;
      if (sp.isPixel) {
        const sz = sp.r * 2.2;
        ctx.fillRect(sp.x, sp.y, sz, sz);
      } else {
        ctx.beginPath();
        ctx.arc(sp.x, sp.y, sp.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }

    for (const t of tulips) {
      t.y += t.speedY;
      t.drift += t.driftSpeed;
      t.x += Math.sin(t.drift) * 0.45;
      t.angle += t.spin;
      if (t.y > h + 40) { t.y = -40; t.x = Math.random() * w; }
      drawTulip(t);
    }

    requestAnimationFrame(animate);
  }
  animate();
}

/* =====================================================================
   INICIALIZACIÓN
   ===================================================================== */
function init() {
  initLoader();
  initAmbientCanvas();
  renderPoems();
  renderSongs();
  renderLotusPills();

  jarSceneRef = initJar3D();
  lotusSceneRef = initLotus3D();
  renderJarUI();

  // Tabs
  document.querySelectorAll(".nav-btn").forEach((btn) => {
    btn.addEventListener("click", () => switchTab(btn.dataset.tab));
  });
  document.querySelectorAll("[data-go-tab]").forEach((btn) => {
    btn.addEventListener("click", () => switchTab(btn.dataset.goTab));
  });

  // Frasco 3D
  document.getElementById("btn-draw-star").addEventListener("click", drawNextStar);
  document.getElementById("btn-reset-jar").addEventListener("click", resetJar);

  // Loto 3D
  document.getElementById("btn-toggle-lotus").addEventListener("click", () => {
    if (lotusSceneRef) lotusSceneRef.setOpen(!state.lotusOpen);
  });

  document.getElementById("btn-lotus-auto").addEventListener("click", () => {
    state.lotusAutoRotate = !state.lotusAutoRotate;
    document.getElementById("btn-lotus-auto").textContent =
      `Auto-giro: ${state.lotusAutoRotate ? "Sí" : "No"}`;
  });

  // Reproductor de música
  document.getElementById("btn-play").addEventListener("click", togglePlay);
  document.getElementById("btn-next").addEventListener("click", () => playTrack(state.currentTrackIndex + 1, true, false));
  document.getElementById("btn-prev").addEventListener("click", () => playTrack(state.currentTrackIndex - 1, true, false));

  document.getElementById("progress-slider").addEventListener("input", (e) => {
    const dur = audioEl.duration || 0;
    if (dur > 0) audioEl.currentTime = (Number(e.target.value) / 100) * dur;
  });

  document.getElementById("btn-mute").addEventListener("click", () => {
    state.isMuted = !state.isMuted;
    audioEl.volume = state.isMuted ? 0 : state.volume;
    updatePlayerUI();
  });

  document.getElementById("volume-slider").addEventListener("input", (e) => {
    state.volume = Number(e.target.value);
    state.isMuted = state.volume === 0;
    audioEl.volume = state.volume;
    updatePlayerUI();
  });

  // Nota de voz
  document.getElementById("btn-voice-play").addEventListener("click", toggleVoicePlayback);

  // Easter egg Kirby
  document.getElementById("kirby-easter").addEventListener("click", () => {
    showToast("★ Te amo más de lo que Kirby ama sus pasteles, Herni, mi amor ♡");
  });

  // Modal
  document.getElementById("modal-close").addEventListener("click", closeModal);
  document.getElementById("modal-overlay").addEventListener("click", (e) => {
    if (e.target.id === "modal-overlay") closeModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeModal();
  });
}

window.addEventListener("load", init);
