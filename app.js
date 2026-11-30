// ==========================================
// 1. TUS 40 ENLACES ÚNICOS VERIFICADOS (DÍAS 21 AL 60)
// ==========================================
const DEFAULT_URLS = {
  "21": "https://youtu.be/3O0Y0rI0nr4?si=vv_iVEdaKYZukNhL",
  "22": "https://youtu.be/MikzoR6PUG8?si=L6jQRV17aEpQ8p5R",
  "23": "https://youtu.be/pxirUyAVBkY?si=eIYf0M2KEiT26X6-",
  "24": "https://youtu.be/Z2nsPZU399I?si=vOXpMnASoHlJdcC_",
  "25": "https://youtu.be/IJVBXjEbxAE?si=qyaEl-fQLJ2Z8ZDz",
  "26": "https://youtu.be/DzSamLWMmNU?si=s83_88U_o5PGIMYe",
  "27": "https://youtu.be/2pRH0RHebNE?si=ta4-s2dNVhMOetoM",
  "28": "https://youtu.be/FFmDm8K_TjU?si=xJfSl5B-ZOVWpkrD",
  "29": "https://youtu.be/FMS0J56Ey6Q?si=byY-llBSs2oLEOkM",
  "30": "https://youtu.be/5OKI2PD6xKc?si=88yYfAtslUA09EKa",
  "31": "https://youtu.be/xVS_olMWpJw?si=UogURQyPIaOUgw1T",
  "32": "https://youtu.be/9V08z8mMBog?si=dpzxzVXlvEvgRQyy",
  "33": "https://youtu.be/Kry2y-MxENc?si=N3YK_MVtKWE7be0h",
  "34": "https://youtu.be/MlQRdP52KVo?si=nch0OESOz0dvn7Ig",
  "35": "https://youtu.be/7jSzWsAUA2k?si=U7E0dPIQScKwtVIx",
  "36": "https://youtu.be/78a1KnEgF0o?si=-M0A5S-IHctpU4Sb",
  "37": "https://youtu.be/Rx5-n2cxszg?si=Ed15ZrnEnevISC5L",
  "38": "https://www.youtube.com/watch?v=FYbuhSYBWMw",
  "39": "https://www.youtube.com/watch?v=sX896q1VwhQ",
  "40": "https://youtu.be/aHefqzylRGE?si=4hv6vH6q_0-4lZp1",
  "41": "https://youtu.be/M62spZ1CUOI?si=DKMVgiBpqJGJue9_",
  "42": "https://youtu.be/7-5d6GiZnas?si=8mdlKyuz1kXNQ7Hd",
  "43": "https://youtu.be/TccyNuYQksI?si=Jp5JD8ke0fpnLzKo",
  "44": "https://youtu.be/e7yA-_dJa4o?si=K5YsgCUG7mPzbZdz",
  "45": "https://youtu.be/jtuDCGpsrYI?si=x0u7kk9kuMxB1oSm",
  "46": "https://youtu.be/opf_RF15CD0?si=mAc3Zaaee8or9WOa",
  "47": "https://youtu.be/ACjmuSqGxOg?si=3SCTATcT2L8PjNko",
  "48": "https://youtu.be/uwLuBJsXp7I?si=apmppJFjQB2oEZmx",
  "49": "https://youtu.be/knLNoJ_woVM?si=4hYl4LCfzI56o4E6",
  "50": "https://youtu.be/gYVJRGmtJTM?si=pzWmNeX_r4_DlLsb",
  "51": "https://youtu.be/tHCI6OMCbiQ?si=h6XMruKDzybNaF66",
  "52": "https://youtu.be/HIZzptHjGkY?si=Hun56-QnfhnGgMJL",
  "53": "https://youtu.be/bJ2_eooSp3k?si=RSQv7oGpK-aqeP5f",
  "54": "https://youtu.be/ej-jGw2DsiU?si=lF-WxIpX-2VqG9cY",
  "55": "https://youtu.be/dOJX4mSmd9c?si=fP_J397YRf1S6DH0",
  "56": "https://youtu.be/FaeC6zpQcqA?si=VLWzolezzQFAFY4n",
  "57": "https://youtu.be/wAXcNFyRd50?si=liFYpSLEKfQBKj4v",
  "58": "https://youtu.be/nRCEnsQ-H80?si=wCw4e4WNUFSWq2YR",
  "59": "https://youtu.be/e-1HgIGc32g?si=-TRZ92BYCcaYh9Zt",
  "60": "https://youtu.be/DwmV8_ot_Go?si=UlCRVVHLYEsoy8QT"
};

// ==========================================
// 2. CICLO DE 8 SEMANAS INTERCALADAS
// Orden: [Sem 5, Sem 9, Sem 6, Sem 10, Sem 7, Sem 11, Sem 8, Sem 12]
// ==========================================
const TRAINING_BLOCKS = [
  {
    id: 1,
    title: "Semana 5 HR (Fuerza)",
    workouts: [
      { day: 21, name: "Glutes & Hamstrings" },
      { day: 22, name: "Chest & Back + Sprint" },
      { day: 23, name: "Pilates Total Core" },
      { day: 24, name: "Quads & Calves + Sprint" },
      { day: 25, name: "Bi's, Tri's & Shoulders" }
    ]
  },
  {
    id: 2,
    title: "Semana 9 HR (Power)",
    workouts: [
      { day: 41, name: "Upper Body Strength" },
      { day: 42, name: "Leg Strength & Power" },
      { day: 43, name: "No Repeats Full Body Circuit" },
      { day: 44, name: "Pilates Core" },
      { day: 45, name: "Full Body Strength + Sprint" }
    ]
  },
  {
    id: 3,
    title: "Semana 6 HR (Fuerza)",
    workouts: [
      { day: 26, name: "Glutes & Hamstrings" },
      { day: 27, name: "Chest & Shoulders + Sprint" },
      { day: 28, name: "Core Strength" },
      { day: 29, name: "Lunges For Leg Strength" },
      { day: 30, name: "Back, Biceps & Triceps" }
    ]
  },
  {
    id: 4,
    title: "Semana 10 HR (Power)",
    workouts: [
      { day: 46, name: "Arm Strength & Core" },
      { day: 47, name: "Lower Body Strength" },
      { day: 48, name: "Calisthenics HIIT" },
      { day: 49, name: "Power Pilates" },
      { day: 50, name: "Full Body MetCon" }
    ]
  },
  {
    id: 5,
    title: "Semana 7 HR (Fuerza)",
    workouts: [
      { day: 31, name: "Chest & Back + Sprint" },
      { day: 32, name: "Glutes & Hamstrings" },
      { day: 33, name: "Pilates All Abs" },
      { day: 34, name: "Quads & Calves + Sprint" },
      { day: 35, name: "Bi's, Tri's & Shoulders" }
    ]
  },
  {
    id: 6,
    title: "Semana 11 HR (Power)",
    workouts: [
      { day: 51, name: "Upper Body Strength" },
      { day: 52, name: "Lower Body Strength" },
      { day: 53, name: "No Repeats Full Body Circuit" },
      { day: 54, name: "Pilates Glute Shaper" },
      { day: 55, name: "Full Body Strength + Sprint" }
    ]
  },
  {
    id: 7,
    title: "Semana 8 HR (Fuerza)",
    workouts: [
      { day: 36, name: "Glutes & Hamstrings" },
      { day: 37, name: "Chest & Shoulders + Sprint" },
      { day: 38, name: "Pilates Core Strength" },
      { day: 39, name: "Quads & Calves + Sprint" },
      { day: 40, name: "Back, Biceps & Triceps" }
    ]
  },
  {
    id: 8,
    title: "Semana 12 HR (Power)",
    workouts: [
      { day: 56, name: "Lower Body Strength & Power" },
      { day: 57, name: "Upper Body Strength" },
      { day: 58, name: "HIIT Cardio & Core" },
      { day: 59, name: "Power Pilates" },
      { day: 60, name: "Full Body Power" }
    ]
  }
];

const CARDIO_SESSIONS = [
  { id: "c1", title: "Cardio 1: Tempo", subtitle: "Ritmo sostenido moderado-alto, 30-45 min" },
  { id: "c2", title: "Cardio 2: Intervalos", subtitle: "Cambios de ritmo cortos de alta intensidad" },
  { id: "c3", title: "Cardio 3: Intervalos", subtitle: "Segunda sesión de intervalos de la semana" },
  { id: "c4", title: "Cardio 4: Protocolo 4x4", subtitle: "4 min esfuerzo máximo + 3 min suave x 4 rondas" }
];

// ==========================================
// 3. PERSISTENCIA EN localStorage
// ==========================================
const STORAGE_KEY = "hr12_cardio_tracker_v2";

let appState = {
  currentBlockIndex: 0,
  completedStrength: {},
  completedCardio: {},
  customUrls: { ...DEFAULT_URLS },
  history: []
};

function loadState() {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (saved) {
    try {
      const parsed = JSON.parse(saved);
      appState = {
        ...appState,
        ...parsed,
        customUrls: { ...DEFAULT_URLS, ...(parsed.customUrls || {}) }
      };
    } catch (e) {
      console.error("Error leyendo estado guardado:", e);
    }
  }
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(appState));
}

function getWorkoutUrl(workout) {
  if (appState.customUrls[workout.day]) {
    return appState.customUrls[workout.day];
  }
  const query = encodeURIComponent(`Heather Robertson HR12WEEK 5.0 Day ${workout.day} ${workout.name}`);
  return `https://www.youtube.com/results?search_query=${query}`;
}

// ==========================================
// 4. RENDERIZADO DE INTERFAZ
// ==========================================
let editingDay = null;

function renderAll() {
  renderHeaderAndProgress();
  renderCurrentWeek();
  renderFullPlan();
  renderHistory();
}

function renderHeaderAndProgress() {
  const block = TRAINING_BLOCKS[appState.currentBlockIndex];
  document.getElementById("cycle-badge").textContent = `Bloque ${appState.currentBlockIndex + 1} de 8`;
  document.getElementById("week-title").textContent = block.title;

  const strengthDone = block.workouts.filter(w => appState.completedStrength[w.day]).length;
  const cardioDone = CARDIO_SESSIONS.filter(c => appState.completedCardio[c.id]).length;
  const totalTasks = block.workouts.length + CARDIO_SESSIONS.length;
  const totalDone = strengthDone + cardioDone;

  const percent = Math.round((totalDone / totalTasks) * 100);
  document.getElementById("progress-percent").textContent = `${percent}%`;
  document.getElementById("progress-bar-fill").style.width = `${percent}%`;
  document.getElementById("strength-count").textContent = `${strengthDone}/5`;
  document.getElementById("cardio-count").textContent = `${cardioDone}/4`;
}

function renderCurrentWeek() {
  const block = TRAINING_BLOCKS[appState.currentBlockIndex];
  const strengthContainer = document.getElementById("strength-list");
  strengthContainer.innerHTML = "";

  block.workouts.forEach(workout => {
    const isDone = !!appState.completedStrength[workout.day];
    const url = getWorkoutUrl(workout);

    const card = document.createElement("div");
    card.className = `workout-card ${isDone ? "completed" : ""}`;
    card.innerHTML = `
      <div class="card-main-row" data-day="${workout.day}">
        <div class="custom-checkbox">${isDone ? "✓" : ""}</div>
        <div class="card-info">
          <div class="card-day">Day ${workout.day}</div>
          <div class="card-title">${workout.name}</div>
        </div>
      </div>
      <div class="card-actions">
        <a href="${url}" target="_blank" rel="noopener noreferrer" class="btn-video">
          ▶️ Abrir Video
        </a>
        <button class="btn-edit-url" data-edit-day="${workout.day}" title="Editar enlace">
          ✏️
        </button>
      </div>
    `;

    card.querySelector(".card-main-row").addEventListener("click", () => {
      appState.completedStrength[workout.day] = !appState.completedStrength[workout.day];
      saveState();
      renderAll();
    });

    card.querySelector(".btn-edit-url").addEventListener("click", () => {
      openUrlModal(workout);
    });

    strengthContainer.appendChild(card);
  });

  const cardioContainer = document.getElementById("cardio-list");
  cardioContainer.innerHTML = "";

  CARDIO_SESSIONS.forEach(session => {
    const isDone = !!appState.completedCardio[session.id];
    const card = document.createElement("div");
    card.className = `workout-card ${isDone ? "completed" : ""}`;
    card.innerHTML = `
      <div class="card-main-row">
        <div class="custom-checkbox">${isDone ? "✓" : ""}</div>
        <div class="card-info">
          <div class="card-title">${session.title}</div>
          <div class="card-subtitle">${session.subtitle}</div>
        </div>
      </div>
    `;

    card.addEventListener("click", () => {
      appState.completedCardio[session.id] = !appState.completedCardio[session.id];
      saveState();
      renderAll();
    });

    cardioContainer.appendChild(card);
  });
}

function renderFullPlan() {
  const planContainer = document.getElementById("plan-list");
  planContainer.innerHTML = "";

  TRAINING_BLOCKS.forEach((block, index) => {
    const isActive = index === appState.currentBlockIndex;
    const card = document.createElement("div");
    card.className = `plan-card ${isActive ? "active-block" : ""}`;
    const daysSummary = block.workouts.map(w => `D${w.day}: ${w.name}`).join(" • ");

    card.innerHTML = `
      <div class="plan-card-header">
        <span>${index + 1}. ${block.title}</span>
        <span>${isActive ? "🟢 Activa" : "Seleccionar"}</span>
      </div>
      <div class="plan-card-days">${daysSummary}</div>
    `;

    card.addEventListener("click", () => {
      if (confirm(`¿Cambiar la semana activa a "${block.title}"?`)) {
        appState.currentBlockIndex = index;
        appState.completedStrength = {};
        appState.completedCardio = {};
        saveState();
        switchTab("view-week");
        renderAll();
      }
    });

    planContainer.appendChild(card);
  });
}

function renderHistory() {
  const list = document.getElementById("history-list");
  document.getElementById("history-count").textContent = appState.history.length;
  list.innerHTML = "";

  if (appState.history.length === 0) {
    list.innerHTML = "<li>Aún no hay semanas completadas.</li>";
    return;
  }

  [...appState.history].reverse().forEach(item => {
    const li = document.createElement("li");
    li.textContent = `✅ ${item.blockTitle} — ${item.date}`;
    list.appendChild(li);
  });
}

// ==========================================
// 5. NAVEGACIÓN Y EVENTOS
// ==========================================
function switchTab(targetId) {
  document.querySelectorAll(".view").forEach(v => v.classList.remove("active"));
  document.querySelectorAll(".nav-btn").forEach(b => b.classList.remove("active"));

  document.getElementById(targetId).classList.add("active");
  document.querySelector(`.nav-btn[data-target="${targetId}"]`).classList.add("active");
}

function advanceToNextWeek(recordInHistory = true) {
  const currentBlock = TRAINING_BLOCKS[appState.currentBlockIndex];

  if (recordInHistory) {
    const today = new Date().toLocaleDateString("es-ES", {
      year: "numeric",
      month: "short",
      day: "numeric"
    });
    appState.history.push({ blockTitle: currentBlock.title, date: today });
  }

  appState.currentBlockIndex = (appState.currentBlockIndex + 1) % TRAINING_BLOCKS.length;
  appState.completedStrength = {};
  appState.completedCardio = {};
  saveState();
  renderAll();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function openUrlModal(workout) {
  editingDay = workout.day;
  document.getElementById("modal-workout-title").textContent = `Day ${workout.day}: ${workout.name}`;
  document.getElementById("modal-url-input").value = appState.customUrls[workout.day] || "";
  document.getElementById("url-modal").classList.remove("hidden");
}

function closeUrlModal() {
  editingDay = null;
  document.getElementById("url-modal").classList.add("hidden");
}

document.addEventListener("DOMContentLoaded", () => {
  loadState();
  renderAll();

  document.querySelectorAll(".nav-btn").forEach(btn => {
    btn.addEventListener("click", () => switchTab(btn.dataset.target));
  });

  document.getElementById("btn-complete-week").addEventListener("click", () => {
    if (confirm("¿Marcar semana como completada y avanzar al siguiente bloque?")) {
      advanceToNextWeek(true);
    }
  });

  document.getElementById("btn-reset-week").addEventListener("click", () => {
    if (confirm("¿Desmarcar todos los entrenamientos de esta semana?")) {
      appState.completedStrength = {};
      appState.completedCardio = {};
      saveState();
      renderAll();
    }
  });

  document.getElementById("btn-next-week").addEventListener("click", () => {
    if (confirm("¿Saltar al siguiente bloque semanal?")) {
      advanceToNextWeek(false);
      switchTab("view-week");
    }
  });

  document.getElementById("btn-modal-cancel").addEventListener("click", closeUrlModal);
  document.getElementById("btn-modal-save").addEventListener("click", () => {
    const val = document.getElementById("modal-url-input").value.trim();
    if (val) {
      appState.customUrls[editingDay] = val;
    } else {
      appState.customUrls[editingDay] = DEFAULT_URLS[editingDay];
    }
    saveState();
    closeUrlModal();
    renderAll();
  });

  document.getElementById("btn-export").addEventListener("click", () => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(appState, null, 2));
    const downloadAnchor = document.createElement("a");
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", `hr12-backup-${new Date().toISOString().slice(0, 10)}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  });

  document.getElementById("input-import").addEventListener("change", (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const imported = JSON.parse(event.target.result);
        if (typeof imported.currentBlockIndex === "number") {
          appState = {
            ...appState,
            ...imported,
            customUrls: { ...DEFAULT_URLS, ...(imported.customUrls || {}) }
          };
          saveState();
          renderAll();
          alert("✅ Respaldo restaurado correctamente.");
        } else {
          alert("⚠️ El archivo JSON no tiene el formato válido.");
        }
      } catch (err) {
        alert("❌ Error al leer el archivo JSON.");
      }
    };
    reader.readAsText(file);
  });

  if ("serviceWorker" in navigator) {
    navigator.serviceWorker.register("./sw.js").catch(err => {
      console.warn("SW no registrado:", err);
    });
  }
});
