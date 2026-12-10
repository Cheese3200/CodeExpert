"use strict";
// ---------- Data ----------
const SNIPPETS = [
    {
        "tier": "basic",
        "code": "let x = 5;",
        "meaning": "Makes a variable called x that holds 5."
    },
    {
        "tier": "basic",
        "code": "x++;",
        "meaning": "Adds 1 to x."
    },
    {
        "tier": "basic",
        "code": "x += 2;",
        "meaning": "Adds 2 to x."
    },
    {
        "tier": "basic",
        "code": "let y = x * 2;",
        "meaning": "Stores x times 2 in y."
    },
    {
        "tier": "basic",
        "code": "let on = true;",
        "meaning": "A boolean is either true or false."
    },
    {
        "tier": "basic",
        "code": "let list = [];",
        "meaning": "Makes an empty list (an array)."
    },
    {
        "tier": "basic",
        "code": "console.log(x);",
        "meaning": "Prints the value of x."
    },
    {
        "tier": "basic",
        "code": "const pi = 3.14;",
        "meaning": "const makes a value that never changes."
    },
    {
        "tier": "basic",
        "code": "let pet = \"cat\";",
        "meaning": "Text in quotes is called a string."
    },
    {
        "tier": "basic",
        "code": "x = x - 1;",
        "meaning": "Takes 1 away from x."
    },
    {
        "tier": "basic",
        "code": "let z = x + y;",
        "meaning": "Adds x and y and stores the result in z."
    },
    {
        "tier": "basic",
        "code": "x > 3",
        "meaning": "Checks whether x is bigger than 3."
    },
    {
        "tier": "medium",
        "code": "if (x > 3) { x = 0; }",
        "meaning": "Only runs the code inside when x is bigger than 3."
    },
    {
        "tier": "medium",
        "code": "list.push(4);",
        "meaning": "Adds 4 to the end of the list."
    },
    {
        "tier": "medium",
        "code": "let n = list.length;",
        "meaning": "Counts how many items are in the list."
    },
    {
        "tier": "medium",
        "code": "function add(a, b) {}",
        "meaning": "Defines a function that takes two inputs."
    },
    {
        "tier": "medium",
        "code": "return a + b;",
        "meaning": "Sends a result back out of a function."
    },
    {
        "tier": "medium",
        "code": "while (x < 10) x++;",
        "meaning": "Repeats until x reaches 10."
    },
    {
        "tier": "medium",
        "code": "let first = list[0];",
        "meaning": "Lists start counting at 0."
    },
    {
        "tier": "medium",
        "code": "x === 5",
        "meaning": "Checks that x is exactly 5."
    },
    {
        "tier": "medium",
        "code": "let user = { age: 12 };",
        "meaning": "An object groups named values together."
    },
    {
        "tier": "medium",
        "code": "for (let i = 0; i < 5; i++) {}",
        "meaning": "A loop that runs 5 times."
    },
    {
        "tier": "medium",
        "code": "if (on && x > 0) {}",
        "meaning": "&& means both sides must be true."
    },
    {
        "tier": "medium",
        "code": "else { x = 1; }",
        "meaning": "Runs when the if check was false."
    },
    {
        "tier": "complex",
        "code": "const sq = (n) => n * n;",
        "meaning": "An arrow function that squares a number."
    },
    {
        "tier": "complex",
        "code": "list.map((n) => n * 2);",
        "meaning": "Makes a new list with every item doubled."
    },
    {
        "tier": "complex",
        "code": "list.filter((n) => n > 2);",
        "meaning": "Keeps only the items bigger than 2."
    },
    {
        "tier": "complex",
        "code": "const { age } = user;",
        "meaning": "Pulls age out of an object (destructuring)."
    },
    {
        "tier": "complex",
        "code": "const copy = [...list];",
        "meaning": "Copies a list with the spread operator."
    },
    {
        "tier": "complex",
        "code": "await fetch(url);",
        "meaning": "Waits for data to arrive from the internet."
    },
    {
        "tier": "complex",
        "code": "try { run(); } catch (e) {}",
        "meaning": "Catches an error instead of crashing."
    },
    {
        "tier": "complex",
        "code": "list.reduce((a, b) => a + b, 0);",
        "meaning": "Adds up every item in the list."
    },
    {
        "tier": "complex",
        "code": "class Cat extends Pet {}",
        "meaning": "A class that inherits from another class."
    },
    {
        "tier": "complex",
        "code": "JSON.parse(text);",
        "meaning": "Turns JSON text into a real object."
    },
    {
        "tier": "complex",
        "code": "setTimeout(go, 1000);",
        "meaning": "Runs go after one second."
    },
    {
        "tier": "complex",
        "code": "list.forEach((n) => print(n));",
        "meaning": "Runs a function once for every item."
    }
];
const DIFFICULTIES = {
    easy: { label: "Easy", blurb: "Slow asteroids with basic code.", multiplier: 1, fallSeconds: 16, spawnEvery: 5, tiers: ["basic"] },
    medium: { label: "Medium", blurb: "Faster asteroids, loops and functions. Double points.", multiplier: 2, fallSeconds: 15, spawnEvery: 4.5, tiers: ["basic", "medium"] },
    hard: { label: "Hard", blurb: "Complex code and little time. Triple points.", multiplier: 3, fallSeconds: 15, spawnEvery: 4, tiers: ["medium", "complex"] },
};
const THEMES = [["deep-space", "Deep Space"], ["nebula", "Nebula"], ["aurora", "Aurora"], ["sunset", "Sunset"]];
const SKINS = [
    { id: "cyan", name: "Classic Cyan", price: 0, fill: "oklch(0.85 0.14 200)" },
    { id: "lime", name: "Lime Zap", price: 100, fill: "oklch(0.88 0.22 135)" },
    { id: "magenta", name: "Magenta Pop", price: 250, fill: "oklch(0.7 0.26 345)" },
    { id: "violet", name: "Violet Void", price: 400, fill: "oklch(0.68 0.22 300)" },
    { id: "gold", name: "Solid Gold", price: 600, fill: "oklch(0.87 0.17 92)" },
    { id: "crimson", name: "Crimson Core", price: 900, fill: "oklch(0.62 0.24 25)" },
    { id: "rainbow", name: "Rainbow", price: 1500, fill: "linear-gradient(135deg, oklch(0.7 0.24 25), oklch(0.87 0.17 92), oklch(0.86 0.19 160), oklch(0.7 0.16 250), oklch(0.68 0.22 300))" },
];
const RULES = [
    ["You are the cube", "You stand on your planet at the bottom of the screen. Asteroids fall toward it from the top."],
    ["Read the code", "Every asteroid carries a small line of real JavaScript code."],
    ["Type it to blast it", "Type the line into the box at the bottom exactly as you see it — capital letters, brackets and semicolons all count. Extra spaces don't. The asteroid explodes the moment you finish."],
    ["Score points", "Each destroyed asteroid gives 1 point per character, multiplied by your difficulty. Longer code is worth more."],
    ["Protect your planet", "You have 3 lives. Every asteroid that reaches the planet costs one. Lose them all and the game is over."],
    ["Learn as you go", "After each hit, a short note under the game explains what that line of code does."],
    ["Spend your points", "Points you earn are saved. Use them in the Shop to unlock new cube colors."],
];
const START_LIVES = 3;
const $ = (id) => document.getElementById(id);

// ---------- Saved progress ----------
const SAVE_KEY = "codeexpert-save-v1";
let save = { music: true, theme: "deep-space", difficulty: "easy", points: 0, best: 0, owned: ["cyan"], skin: "cyan" };
try { Object.assign(save, JSON.parse(localStorage.getItem(SAVE_KEY)) || {}); } catch { }
if (!DIFFICULTIES[save.difficulty]) save.difficulty = "easy";
function persist() {
    try { localStorage.setItem(SAVE_KEY, JSON.stringify(save)); } catch { }
    render();
}

// ---------- Music (made with Web Audio, no file needed) ----------
const MELODY = [440, 523.25, 659.25, 523.25, 392, 493.88, 587.33, 493.88, 349.23, 440, 523.25, 440, 392, 493.88, 587.33, 659.25];
const BASS = [110, 98, 87.31, 98];
let audio = null, master = null, musicTimer = null, step = 0;
function blip(freq, type, length, volume) {
    const osc = audio.createOscillator(), gain = audio.createGain(), now = audio.currentTime;
    osc.type = type; osc.frequency.value = freq;
    gain.gain.setValueAtTime(volume, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + length);
    osc.connect(gain); gain.connect(master); osc.start(now); osc.stop(now + length);
}
function startMusic() {
    if (!save.music || !window.AudioContext) return;
    if (!audio) { audio = new AudioContext(); master = audio.createGain(); master.gain.value = 0.06; master.connect(audio.destination); }
    if (audio.state === "suspended") audio.resume().catch(() => { });
    if (musicTimer === null) musicTimer = setInterval(() => {
        if (audio.state !== "running") return;
        blip(MELODY[step % MELODY.length], "square", 0.2, 0.5);
        if (step % 4 === 0) blip(BASS[Math.floor(step / 4) % BASS.length], "triangle", 0.8, 1);
        step++;
    }, 230);
}
function stopMusic() { clearInterval(musicTimer); musicTimer = null; }
addEventListener("pointerdown", startMusic);
addEventListener("keydown", startMusic);

// ---------- Screens ----------
function go(name) {
    document.querySelectorAll(".screen").forEach((s) => s.classList.toggle("active", s.id === name));
    if (name === "play") startGame(); else stopGame();
    scrollTo(0, 0);
}
document.querySelectorAll("[data-go]").forEach((b) => b.addEventListener("click", () => go(b.dataset.go)));

function choices(box, options, current, pick) {
    box.replaceChildren(...options.map(([value, label]) => {
        const b = document.createElement("button");
        b.className = "choice"; b.type = "button"; b.textContent = label;
        b.setAttribute("aria-pressed", String(value === current));
        b.onclick = () => pick(value);
        return b;
    }));
}

function render() {
    document.body.dataset.theme = save.theme;
    document.querySelectorAll(".points").forEach((el) => (el.textContent = save.points));
    const fill = (SKINS.find((s) => s.id === save.skin) || SKINS[0]).fill;
    document.querySelectorAll("[data-cube]").forEach((el) => (el.style.background = fill));
    $("best").textContent = save.best;

    choices($("musicChoices"), [[true, "On"], [false, "Off"]], save.music, (v) => { save.music = v; v ? startMusic() : stopMusic(); persist(); });
    choices($("themeChoices"), THEMES, save.theme, (v) => { save.theme = v; persist(); });
    choices($("diffChoices"), Object.entries(DIFFICULTIES).map(([id, d]) => [id, d.label]), save.difficulty, (v) => { save.difficulty = v; persist(); });
    $("diffBlurb").textContent = DIFFICULTIES[save.difficulty].blurb;

    $("shopList").replaceChildren(...SKINS.map((item) => {
        const li = document.createElement("li");
        li.className = "panel item";
        const owned = save.owned.includes(item.id), missing = item.price - save.points;
        li.innerHTML = '<div class="cube"></div><h2></h2><p class="display gold" style="font-size:18px;margin:0"></p>';
        li.querySelector(".cube").style.background = item.fill;
        li.querySelector("h2").textContent = item.name;
        li.querySelector("p").textContent = item.price === 0 ? "Free" : item.price + " points";
        if (save.skin === item.id) {
            const p = document.createElement("div"); p.className = "inuse"; p.textContent = "✓ In use"; li.append(p);
        } else {
            const b = document.createElement("button");
            b.type = "button"; b.className = owned ? "btn" : "btn accent"; b.textContent = owned ? "Use" : "Buy";
            b.setAttribute("aria-label", (owned ? "Use " : "Buy ") + item.name);
            b.disabled = !owned && missing > 0;
            b.onclick = () => {
                if (!owned) { if (save.points < item.price) return; save.points -= item.price; save.owned.push(item.id); }
                save.skin = item.id; persist();
            };
            li.append(b);
            if (!owned && missing > 0) { const s = document.createElement("small"); s.className = "muted"; s.textContent = missing + " more points needed"; li.append(s); }
        }
        return li;
    }));
}

$("rules").replaceChildren(...RULES.map(([title, text], i) => {
    const li = document.createElement("li");
    li.className = "panel rule";
    li.innerHTML = "<b></b><div><h2></h2><p></p></div>";
    li.querySelector("b").textContent = i + 1;
    li.querySelector("h2").textContent = title;
    li.querySelector("p").textContent = text;
    return li;
}));

// ---------- The game ----------
const normalize = (text) => text.trim().replace(/\s+/g, " ");
const pointsFor = (code) => code.replace(/\s/g, "").length * DIFFICULTIES[save.difficulty].multiplier;
let game = null, frameId = 0;
const sky = $("sky"), typed = $("typed");

function startGame() {
    stopGame();
    sky.querySelectorAll(".asteroid,.boom").forEach((el) => el.remove());
    $("lasers").replaceChildren();
    const cfg = DIFFICULTIES[save.difficulty];
    game = { cfg, pool: SNIPPETS.filter((s) => cfg.tiers.includes(s.tier)), asteroids: [], spawnIn: 0.6, elapsed: 0, lives: START_LIVES, score: 0, status: "playing", last: performance.now() };
    $("level").textContent = cfg.label + " x" + cfg.multiplier;
    $("learned").textContent = "Type the code on an asteroid exactly as you see it to blast it.";
    typed.value = ""; typed.disabled = false;
    $("pausedBox").classList.remove("show"); $("overBox").classList.remove("show");
    $("pause").hidden = false;
    hud();
    typed.focus();
    frameId = requestAnimationFrame(frame);
}
function stopGame() { cancelAnimationFrame(frameId); if (game) game.status = "stopped"; }

function hud() {
    $("score").textContent = game.score;
    $("hearts").innerHTML = "♥".repeat(game.lives) + "<i>" + "♥".repeat(START_LIVES - game.lives) + "</i>";
    $("hearts").setAttribute("aria-label", game.lives + " lives left");
}

function paint(a) {
    const text = typed.value;
    const matched = text !== "" && a.code.startsWith(text) ? text.length : 0;
    a.el.style.left = a.x + "%";
    a.el.style.top = a.y * 100 + "%";
    a.el.style.transform = "translate(-" + a.x + "%, -100%)";
    a.rock.classList.toggle("near", a.y > 0.7);
    a.hit.textContent = a.code.slice(0, matched);
    a.rest.textContent = a.code.slice(matched);
}

function spawn() {
    const onScreen = new Set(game.asteroids.map((a) => a.code));
    const options = game.pool.filter((s) => !onScreen.has(s.code));
    const pick = options[Math.floor(Math.random() * options.length)];
    if (!pick) return;
    const el = document.createElement("div"); el.className = "asteroid";
    const rock = document.createElement("div"); rock.className = "rock";
    const code = document.createElement("code"), hit = document.createElement("span"), rest = document.createTextNode("");
    code.append(hit, rest); rock.append(code); el.append(rock); sky.append(el);
    const a = { ...pick, x: 4 + Math.random() * 92, y: 0, speed: 1 / game.cfg.fallSeconds, el, rock, hit, rest };
    game.asteroids.push(a);
    paint(a);
}

function frame(now) {
    if (!game || game.status !== "playing") return;
    const dt = Math.min(0.05, (now - game.last) / 1000);
    game.last = now;
    game.elapsed += dt;
    const ramp = Math.min(1.6, 1 + game.elapsed / 150); // slowly speeds up
    game.spawnIn -= dt;
    if (game.spawnIn <= 0) { spawn(); game.spawnIn = game.cfg.spawnEvery / ramp; }
    game.asteroids = game.asteroids.filter((a) => {
        a.y += a.speed * dt * ramp;
        if (a.y < 1) { paint(a); return true; }
        a.el.remove(); game.lives = Math.max(0, game.lives - 1); return false;
    });
    hud();
    if (game.lives === 0) return gameOver();
    frameId = requestAnimationFrame(frame);
}

function gameOver() {
    game.status = "over";
    typed.disabled = true; $("pause").hidden = true;
    if (game.score > save.best) save.best = game.score;
    persist();
    $("finalScore").textContent = game.score;
    $("overBest").textContent = save.best;
    $("overBox").classList.add("show");
}

typed.addEventListener("input", () => {
    if (!game || game.status !== "playing") return;
    const wanted = normalize(typed.value);
    let target = null;
    if (wanted) for (const a of game.asteroids) if (normalize(a.code) === wanted && (!target || a.y > target.y)) target = a;
    if (!target) { game.asteroids.forEach(paint); return; }
    const points = pointsFor(target.code);
    game.asteroids = game.asteroids.filter((a) => a !== target);
    target.el.remove();
    game.score += points; save.points += points; persist(); hud();
    // laser + floating points
    const line = document.createElementNS("http://www.w3.org/2000/svg", "line");
    line.setAttribute("x1", "50%"); line.setAttribute("y1", "100%");
    line.setAttribute("x2", target.x + "%"); line.setAttribute("y2", target.y * 100 + "%");
    line.addEventListener("animationend", () => line.remove());
    $("lasers").append(line);
    const boom = document.createElement("div");
    boom.className = "boom"; boom.textContent = "+" + points;
    boom.style.left = target.x + "%"; boom.style.top = target.y * 100 + "%";
    boom.addEventListener("animationend", () => boom.remove());
    sky.append(boom);
    const learned = $("learned"), code = document.createElement("code");
    code.textContent = target.code;
    learned.replaceChildren(code, " — " + target.meaning);
    typed.value = "";
    game.asteroids.forEach(paint);
});

function setPaused(paused) {
    if (!game || (game.status !== "playing" && game.status !== "paused")) return;
    game.status = paused ? "paused" : "playing";
    $("pausedBox").classList.toggle("show", paused);
    typed.disabled = paused;
    if (!paused) { game.last = performance.now(); typed.focus(); frameId = requestAnimationFrame(frame); }
}
$("pause").onclick = () => setPaused(game.status === "playing");
$("resume").onclick = () => setPaused(false);
$("again").onclick = startGame;
$("field").addEventListener("pointerdown", (e) => { if (game && game.status === "playing" && e.target.tagName !== "BUTTON") setTimeout(() => typed.focus()); });

render();