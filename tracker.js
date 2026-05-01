(function () {
'use strict';

const STORAGE_KEY = "tracker_accounts_structured";
const THEME_KEY = "tracker_theme_structured";
const NOTI_KEY = "tracker_notifications_structured";
const DEFAULT_SOUND = "https://www.soundjay.com/buttons/sounds/button-16.mp3";

const COLOR_MAP = {
    green:"#22c55e",
    red:"#ef4444",
    blue:"#3b82f6",
    pink:"#ec4899",
    purple:"#a855f7",
    yellow:"#eab308",
    cyan:"#06b6d4"
};

const THEMES = {
    "Neon Purple": {
        primary: "#a855f7",
        secondary: "#d946ef",
        bg: "#050816",
        panel: "#0b1022",
        card: "#111633",
        text: "#e9d5ff",
        glow: "rgba(168,85,247,0.45)"
    },
    "Cyber Blue": {
        primary: "#00e5ff",
        secondary: "#0077ff",
        bg: "#06121a",
        panel: "#0b1f2a",
        card: "#0d2230",
        text: "#d9faff",
        glow: "rgba(0,229,255,0.45)"
    },
    "Neon Green": {
        primary: "#39ff14",
        secondary: "#00c853",
        bg: "#050b06",
        panel: "#0b1a0f",
        card: "#102416",
        text: "#d4ffd4",
        glow: "rgba(57,255,20,0.45)"
    },
    "Sunset Blaze": {
        primary: "#ff6b35",
        secondary: "#ff2e63",
        bg: "#120a08",
        panel: "#1c0f10",
        card: "#2a1416",
        text: "#ffe1d6",
        glow: "rgba(255,107,53,0.45)"
    },
    "Crimson Night": {
        primary: "#ff0033",
        secondary: "#990000",
        bg: "#0a0003",
        panel: "#160006",
        card: "#22000a",
        text: "#ffd6dc",
        glow: "rgba(255,0,51,0.45)"
    },
    "Matrix Dark": {
        primary: "#00ff41",
        secondary: "#008f11",
        bg: "#000a00",
        panel: "#001400",
        card: "#002200",
        text: "#ccffcc",
        glow: "rgba(0,255,65,0.35)"
    },
    "Aurora Dream": {
        primary: "#7f5af0",
        secondary: "#2cb67d",
        bg: "#050510",
        panel: "#0b0b1a",
        card: "#12122a",
        text: "#eaeaff",
        glow: "rgba(127,90,240,0.45)"
    }
};

let currentTheme = localStorage.getItem(THEME_KEY) || "Neon Purple";

// ================= STORAGE =================
function getNotifications(){
    try{return JSON.parse(localStorage.getItem(NOTI_KEY)||"{}")}
    catch{return{}}
}

function saveNotifications(n){
    localStorage.setItem(NOTI_KEY, JSON.stringify(n));
}

// ================= SAVE / LOAD =================
function saveAccounts() {
    const data = [...document.querySelectorAll("#tracker-panel .account")]
        .map(x => x.dataset.name);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

function loadAccounts(addFn) {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (!saved) return;
    try { JSON.parse(saved).forEach(addFn); } catch {}
}

// ================= THEME =================
function applyTheme() {
    const t = THEMES[currentTheme];

    document.getElementById("tracker-style").innerHTML = `
    #tracker-panel {
        position: fixed;
        top: 120px;
        left: 120px;
        width: 340px;
        background: ${t.bg};
        border: 1px solid ${t.primary};
        border-radius: 14px;
        box-shadow: 0 0 30px ${t.glow};
        color: ${t.text};
        font-family: Inter, sans-serif;
        z-index: 999999;
        overflow: hidden;
    }
    #tracker-panel .header {
        background: linear-gradient(90deg, ${t.primary}, ${t.secondary});
        padding: 10px 12px;
        display: flex;
        justify-content: space-between;
        align-items: center;
        font-family: Orbitron, sans-serif;
        font-size: 13px;
        cursor: move;
    }
    #tracker-panel .body { padding: 12px; }
    #tracker-panel .section {
        font-weight: 700;
        font-size: 10px;
        letter-spacing: 1.4px;
        margin: 10px 0 6px;
        opacity: 0.85;
    }
    #tracker-panel select,
    #tracker-panel .search {
        width: 100%;
        padding: 8px;
        border-radius: 8px;
        border: 1px solid ${t.primary};
        background: ${t.panel};
        color: ${t.text};
        margin-bottom: 10px;
        outline: none;
    }
    #tracker-panel .row { display:flex; gap:6px; margin-bottom:10px; }
    #tracker-panel .btn {
        flex:1; padding:8px; border-radius:8px;
        border:1px solid ${t.primary};
        background:transparent; color:${t.text}; cursor:pointer;
    }
    #tracker-panel .accountList {
        max-height:170px; overflow-y:auto; margin-bottom:10px;
    }
    #tracker-panel .account {
        background:${t.card};
        border:1px solid ${t.primary};
        padding:7px 8px;
        border-radius:8px;
        margin-bottom:6px;
        display:flex;
        justify-content:space-between;
        font-size:12px;
    }
    #tracker-panel .account button {
        background:transparent;
        border:1px solid ${t.primary};
        color:${t.text};
        border-radius:5px;
        cursor:pointer;
        padding:1px 6px;
    `;
}

// ================= INIT =================
function initTracker() {
if (document.getElementById("tracker-panel")) return;

const panel = document.createElement("div");
panel.id = "tracker-panel";

panel.innerHTML = `
<div class="header"><span>🐦 Skylines Tracker</span><div><button class="min">–</button><button class="close">×</button></div></div>
<div class="body">
<div class="section">TOOLS</div>
<select class="themeSelect"></select>
<div class="row">
<button class="btn add">+ Add</button>
<button class="btn clear">Clear List</button>
</div>
<div class="section">TRACKED ACCOUNTS</div>
<input class="search" placeholder="Search accounts..." />
<div class="accountList"></div>
<div class="section">IMPORT / EXPORT</div>
<div class="row">
<button class="btn import">Import</button>
<button class="btn export">Export</button>
</div>
<div class="row">
<button class="btn importNoti">Import Alerts</button>
</div>
</div>`;

document.body.appendChild(panel);

const style = document.createElement("style");
style.id = "tracker-style";
document.head.appendChild(style);

applyTheme();

const select = panel.querySelector(".themeSelect");
Object.keys(THEMES).forEach(name => {
    const o = document.createElement("option");
    o.value = name;
    o.textContent = name;
    if (name === currentTheme) o.selected = true;
    select.appendChild(o);
});

select.onchange = () => {
    currentTheme = select.value;
    localStorage.setItem(THEME_KEY, currentTheme);
    applyTheme();
};

const list = panel.querySelector(".accountList");

panel.querySelector(".search").oninput = (e) => {
    const val = e.target.value.toLowerCase();
    document.querySelectorAll("#tracker-panel .account").forEach(el => {
        el.style.display = el.dataset.name.toLowerCase().includes(val) ? "flex" : "none";
    });
};

function add(name) {
    if (!name) return;
    const clean = name.replace(/[^a-zA-Z0-9_]/g, "");
    if (!clean) return;
    if (list.querySelector(`[data-name="${clean}"]`)) return;

    const div = document.createElement("div");
    div.className = "account";
    div.dataset.name = clean;

    const notis = getNotifications();
    if (notis[clean]) {
        div.style.borderColor = COLOR_MAP[notis[clean].color] || "#fff";
    }

    div.innerHTML = `${clean} <button>x</button>`;
    div.querySelector("button").onclick = () => {
        div.remove();
        saveAccounts();
    };

    list.appendChild(div);
    saveAccounts();
}

panel.querySelector(".add").onclick = () => {
    const n = prompt("Account:");
    if (n) add(n);
};

panel.querySelector(".clear").onclick = () => {
    list.innerHTML = "";
    saveAccounts();
};

panel.querySelector(".export").onclick = () => {
    const data = [...list.children].map(x => x.dataset.name);
    prompt("Copy:", JSON.stringify(data));
};

panel.querySelector(".close").onclick = () => panel.remove();

panel.querySelector(".min").onclick = () => {
    const body = panel.querySelector(".body");
    body.style.display = body.style.display === "none" ? "block" : "none";
};

loadAccounts(add);
}

// ================= LIVE =================
const SEEN = new Map();
const NITTER = "https://nitter.net";

function getAccounts() {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (!saved) return [];
    try { return JSON.parse(saved); } catch { return []; }
}

function playSound(src){
    try{
        const a = new Audio(src || DEFAULT_SOUND);
        a.play().catch(()=>{});
    }catch{}
}

function popup(tweet) {
    const notis = getNotifications();
    const n = notis[tweet.user];

    const el = document.createElement("div");
    const color = n ? (COLOR_MAP[n.color] || "#a855f7") : "#a855f7";

    el.style.cssText = `
        position:fixed; bottom:30px; right:30px; width:320px;
        background:#0b1022; border:1px solid ${color};
        border-radius:12px; box-shadow:0 0 25px rgba(168,85,247,0.5);
        color:white; font-family:Inter; z-index:999999; padding:10px;
    `;

    el.innerHTML = `<b>@${tweet.user}</b><br><br>${tweet.text}<br><br><small>${tweet.time}</small><br><br><button>Go to Tweet</button>`;

    document.body.appendChild(el);

    el.querySelector("button").onclick = () => window.open(tweet.url,"_blank");

    if (n) playSound(n.sound);

    setTimeout(()=>el.remove(),15000);
}

async function fetchTweets(user) {
    try {
        const res = await fetch(`${NITTER}/${user}/rss`);
        if (!res.ok) return [];
        const text = await res.text();
        const xml = new DOMParser().parseFromString(text, "text/xml");

        return [...xml.querySelectorAll("item")].slice(0,2).map(i => ({
            id: i.querySelector("link")?.textContent,
            user,
            text: i.querySelector("title")?.textContent,
            time: new Date(i.querySelector("pubDate")?.textContent).toLocaleTimeString(),
            url: i.querySelector("link")?.textContent
        }));
    } catch { return []; }
}

async function tick() {
    const accounts = getAccounts();
    for (const u of accounts) {
        const tweets = await fetchTweets(u);
        for (const t of tweets) {
            if (SEEN.get(u) === t.id) continue;
            SEEN.set(u,t.id);
            popup(t);
        }
    }
}

setInterval(tick,8000);

// HOTKEY
document.addEventListener("keydown", (e) => {
    if (e.altKey && e.shiftKey && e.key.toLowerCase() === "y") {
        const existing = document.getElementById("tracker-panel");
        if (existing) existing.remove();
        else initTracker();
    }
}, true);

})();
