
/* ===================================
   WHAT LIES BEYOND?
   INTERACTIVE WEBSITE
=================================== */


/* 1. GET PAGE ELEMENTS */

const opening = document.getElementById("opening");
const worldMap = document.getElementById("world-map");
const worldDetail = document.getElementById("world-detail");
const loadingScreen = document.getElementById("loading-screen");

const enterBtn = document.getElementById("enter-btn");
const backBtn = document.getElementById("back-btn");

const worldTitle = document.getElementById("world-title");
const worldDescription = document.getElementById("world-description");

const continentButtons = document.querySelectorAll(".continent");
const loadingProgress = document.querySelector(".loading-progress");


/* 2. OPENING DIALOGUE + EXPRESSIONS */

const dialogueLines =
  document.querySelectorAll("#opening-dialogue .dialogue-line");

const dialogueFace =
  document.getElementById("dialogue-face");

const faceImages = [
  "images/expression-sleepy-new.png",
  "images/expression-surprised-new.png",
  "images/expression-happy-new.png"
];

let currentDialogue = 0;

// Change text and expression together
function showDialogue(index) {

  dialogueLines.forEach(line => {
    line.style.display = "none";
  });

  if (dialogueLines[index]) {
    dialogueLines[index].style.display = "block";
  }

  if (dialogueFace && faceImages[index]) {
    dialogueFace.src = faceImages[index];
  }
}

// First dialogue
showDialogue(0);

// Change dialogue every 2 seconds
const dialogueTimer = setInterval(() => {

  currentDialogue++;

  if (currentDialogue < dialogueLines.length) {
    showDialogue(currentDialogue);
  } else {
    clearInterval(dialogueTimer);
  }

}, 2000);


/* 3. SIX WORLDS DATA */

const worlds = {

  rebirth: {
    title: "REBIRTH",
    description:
      "What if death is the beginning of another adventure?"
  },

  divine: {
    title: "DIVINE WORLD",
    description:
      "A world of light, angels, and eternal peace."
  },

  parallel: {
    title: "PARALLEL WORLD",
    description:
      "What if another version of you exists somewhere?"
  },

  reincarnation: {
    title: "REINCARNATION",
    description:
      "Life ends, but perhaps another life begins."
  },

  nothingness: {
    title: "NOTHINGNESS",
    description:
      "What if there is nothing after death?"
  },

  data: {
    title: "DIGITAL AFTERLIFE",
    description:
      "Could memories and consciousness become data?"
  }

};


/* 4. SCREEN SWITCHING */

function showScreen(screen) {

  opening.classList.add("hidden");
  worldMap.classList.add("hidden");
  worldDetail.classList.add("hidden");

  screen.classList.remove("hidden");

  window.scrollTo(0, 0);
}


/* 5. ENTER BUTTON */

enterBtn.addEventListener("click", () => {
  showScreen(worldMap);
});


/* 6. WORLD SELECTION */

continentButtons.forEach(button => {

  button.addEventListener("click", () => {

    const worldId = button.dataset.world;
    const selectedWorld = worlds[worldId];

    if (!selectedWorld) return;

    // Show loading transition
    loadingScreen.classList.remove("hidden");

    loadingProgress.style.transition = "none";
    loadingProgress.style.width = "0%";

    // Animate progress bar
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        loadingProgress.style.transition =
          "width 0.8s linear";

        loadingProgress.style.width = "100%";
      });
    });

    // Enter selected world
    setTimeout(() => {

      worldTitle.textContent = selectedWorld.title;

      worldDescription.textContent =
        selectedWorld.description;

      showScreen(worldDetail);

      loadingScreen.classList.add("hidden");

    }, 900);

  });

});


/* 7. BACK TO MAP */

backBtn.addEventListener("click", () => {
  showScreen(worldMap);
});

/* WORLD-SPECIFIC ADVENTURE LOGS */

const worldLogs = {
  rebirth: [
    "A SECOND BEGINNING",
    "What if death is only the beginning of a new adventure?",
    "In another world, an entirely different life may be waiting."
  ],

  divine: [
    "BEYOND THE CLOUDS",
    "Some imagine a peaceful world beyond death, filled with divine light.",
    "Could there be a place where suffering finally ends?"
  ],

  parallel: [
    "ANOTHER VERSION OF YOU",
    "What if another reality continues after this life?",
    "Somewhere, another version of your story might be unfolding."
  ],

  reincarnation: [
    "THE CYCLE OF LIFE",
    "Perhaps life does not end, but begins again in another form.",
    "Every ending could become the start of another journey."
  ],

  nothingness: [
    "THE SILENCE AFTER",
    "What if death leads to complete nothingness?",
    "No time, no memories, no awareness. Only the unknown."
  ],

  data: [
    "LIFE AFTER THE BODY",
    "Could human memories and consciousness survive as digital information?",
    "Perhaps technology will change what it means to live forever."
  ]
};

const logHeading =
  document.querySelector(".world-story h3");

const logParagraphs =
  document.querySelectorAll(
    ".world-story > p:not(.small-title)"
  );

continentButtons.forEach(button => {
  button.addEventListener("click", () => {
    const log = worldLogs[button.dataset.world];

    if (!log) return;

    logHeading.textContent = log[0];

    logParagraphs[0].textContent = log[1];
    logParagraphs[1].textContent = log[2];
  });
});

/* WORLD EXPLORATION PROGRESS */

const exploredWorlds = new Set();

const progressDisplay = document.createElement("div");

progressDisplay.textContent = "EXPLORED 0 / 6";

progressDisplay.style.cssText = `
  position: absolute;
  top: 20px;
  left: 20px;
  z-index: 10;
  background: #F7F5ED;
  color: #29346E;
  border: 2px solid #29346E;
  padding: 10px 16px;
  font-size: 18px;
  font-weight: bold;
  pointer-events: none;
`;

document.querySelector(".map-wrapper").appendChild(progressDisplay);


/* COUNT PROGRESS AFTER WORLD ARCHIVE */

let selectedWorldForProgress = null;

continentButtons.forEach(button => {
  button.addEventListener("click", () => {
    selectedWorldForProgress = button.dataset.world;
  });
});

document.addEventListener("click", event => {
  const clickedButton = event.target.closest("button");

  if (
    !clickedButton ||
    !clickedButton.textContent.includes("READ WORLD ARCHIVE") ||
    worldDetail.classList.contains("hidden")
  ) return;

  const worldId = selectedWorldForProgress;

  if (!worldId || exploredWorlds.has(worldId)) return;

  exploredWorlds.add(worldId);

  progressDisplay.textContent =
    `EXPLORED ${exploredWorlds.size} / 6`;

  const mapButton = [...continentButtons].find(
    button => button.dataset.world === worldId
  );

  if (mapButton) {
    const visitedMark = document.createElement("span");

    visitedMark.textContent = "✓ VISITED";

    visitedMark.style.cssText = `
      position: absolute;
      top: 8px;
      right: 8px;
      z-index: 5;
      display: block;
      background: #F9D65E;
      color: #29346E;
      border: 2px solid #29346E;
      padding: 5px 9px;
      font-size: 14px;
      font-weight: bold;
      pointer-events: none;
    `;

    mapButton.appendChild(visitedMark);
  }

  if (exploredWorlds.size === 6) {
    document.getElementById("eye-launch")
      ?.classList.remove("hidden");
  }
});

/* SIX-WORLD EYE PUZZLE — put at the END of script.js */

(() => {
  const map = document.querySelector(".map-wrapper");
  if (!map || typeof exploredWorlds === "undefined") return;

  // Unlock button
  const launch = document.createElement("button");
  launch.id = "eye-launch";
  launch.className = "hidden";
  launch.textContent = "✦ ASSEMBLE THE SIX WORLDS";
  map.appendChild(launch);

  // Draw the pixel eye
  const pixels = [];

  for (let row = 0; row < 24; row++) {
    for (let col = 0; col < 48; col++) {
      const x = col + 0.5 - 24;
      const y = row + 0.5 - 12;
      const taper = Math.max(
        0,
        1 - Math.pow(Math.abs(x) / 20.5, 1.55)
      );
      const height = 7.3 * Math.pow(taper, 0.68);

      if (Math.abs(y) > height || Math.abs(x) >= 20.5) {
        continue;
      }

      const distance = Math.hypot(x, y);
      let color = "#FFFDF5";

      if (Math.abs(y) >= height - 1.25 || Math.abs(x) > 19) {
        color = "#29346E";
      }
      if (distance < 6.1) color = "#29346E";
      if (distance < 5.1) color = "#486BDC";
      if (distance < 3.1) color = "#182352";

      if (
        x > -3.5 && x < -1.2 &&
        y > -4 && y < -1.6
      ) {
        color = "#FFFDF5";
      }

      pixels.push(
        `<rect x="${col * 20}" y="${row * 20}"
         width="20.4" height="20.4"
         fill="${color}"/>`
      );
    }
  }

  // Create six interlocking puzzle shapes
  function puzzlePath(col, row) {
    const x = col * 320;
    const y = row * 240;
    const points = [[x, y]];

    const edge = (ax, ay, bx, by, sign) => {
      if (!sign) {
        points.push([bx, by]);
        return;
      }

      const dx = bx - ax;
      const dy = by - ay;
      const length = Math.hypot(dx, dy);
      const nx = dy / length;
      const ny = -dx / length;

      const p = t => [
        ax + dx * t,
        ay + dy * t
      ];

      const a = p(0.35);
      const b = p(0.65);

      points.push(
        a,
        [a[0] + nx * 42 * sign, a[1] + ny * 42 * sign],
        [b[0] + nx * 42 * sign, b[1] + ny * 42 * sign],
        b,
        [bx, by]
      );
    };

    const right = col < 2
      ? ((row + col) % 2 ? -1 : 1)
      : 0;

    const bottom = row < 1
      ? (col % 2 ? -1 : 1)
      : 0;

    const left = col > 0
      ? -((row + col - 1) % 2 ? -1 : 1)
      : 0;

    const top = row > 0
      ? -(col % 2 ? -1 : 1)
      : 0;

    edge(x, y, x + 320, y, top);
    edge(x + 320, y, x + 320, y + 240, right);
    edge(x + 320, y + 240, x, y + 240, bottom);
    edge(x, y + 240, x, y, left);

    return "M" +
      points.map(pt => pt.join(",")).join(" L") +
      " Z";
  }

  const colors = [
    "#D9E2FF",
    "#FFF0BB",
    "#F8D9E1",
    "#DAEADB",
    "#E7DDF5",
    "#D6E9ED"
  ];

  const offsets = [
    [-205, -100],
    [0, -165],
    [205, -100],
    [-205, 125],
    [0, 175],
    [205, 125]
  ];

  let clips = "";
  let pieces = "";

  for (let i = 0; i < 6; i++) {
    const c = i % 3;
    const r = Math.floor(i / 3);
    const path = puzzlePath(c, r);

    clips += `
      <clipPath id="eye-clip-${i}">
        <path d="${path}"/>
      </clipPath>
    `;

    pieces += `
      <g class="eye-part"
         style="
           --dx:${offsets[i][0]}px;
           --dy:${offsets[i][1]}px;
           transition-delay:${i * 115}ms
         ">
        <g clip-path="url(#eye-clip-${i})">
          <rect width="960" height="480"
                fill="${colors[i]}"/>
          <use href="#eye-pixels"/>
        </g>
        <path d="${path}"
              fill="none"
              stroke="#29346E"
              stroke-width="5"/>
      </g>
    `;
  }

  // Create ending screen
  const ending = document.createElement("section");
  ending.id = "eye-ending";
  ending.className = "hidden";

  ending.innerHTML = `
    <div class="eye-header">
      <span>WLB / 07</span>
      <span>ALL SIX WORLDS FOUND</span>
    </div>

    <div class="eye-center">
      <p class="eye-kicker">
        SIX WORLDS. ONE QUESTION.
      </p>

      <h2>EVERY END IS A NEW BEGINNING.</h2>

      <svg class="eye-artwork"
           viewBox="0 0 960 480"
           aria-label="Six puzzle pieces forming an eye">

        <defs>
          ${clips}
          <g id="eye-pixels">
            ${pixels.join("")}
          </g>
        </defs>

        <g class="eye-pieces">
          ${pieces}
        </g>

        <g class="eye-complete">
          <use href="#eye-pixels"/>
        </g>
      </svg>

      <p class="eye-hint">
        SIX STORIES. ONE UNKNOWN.
      </p>

      <p class="eye-message">
        If I open my eyes again,<br>
        what world will I see?
      </p>

      <div class="eye-actions">
        <button type="button" id="eye-back">
          ← BACK TO MAP
        </button>

        <button type="button" id="eye-restart">
          ↻ OPEN YOUR EYES AGAIN
        </button>
      </div>
    </div>

    <div class="eye-footer">
      <span>WHAT LIES BEYOND?</span>
      <span>THE END / ?</span>
    </div>
  `;

  document.body.appendChild(ending);

  // Ending screen styles
  const css = document.createElement("style");

  css.textContent = `
    #eye-launch {
      position: absolute;
      z-index: 50;
      left: 50%;
      bottom: 5%;
      transform: translateX(-50%);
      padding: 13px 19px;
      background: #F9D65E;
      color: #29346E;
      border: 3px solid #29346E;
      box-shadow: 5px 5px 0 #29346E;
      font-family: inherit;
      font-size: clamp(13px, 1.7vw, 19px);
      font-weight: 700;
      white-space: nowrap;
      cursor: pointer;
    }

    #eye-launch:hover {
      background: #F2A2AE;
    }

    #eye-ending {
      position: fixed;
      inset: 0;
      z-index: 200;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      overflow: auto;
      padding: 25px 6%;
      background: #F7F5ED;
      color: #29346E;
      text-align: center;
    }

    #eye-ending.hidden {
      display: none !important;
    }

    #eye-ending .eye-header,
    #eye-ending .eye-footer {
      display: flex;
      justify-content: space-between;
      gap: 12px;
      border-bottom: 2px solid #29346E;
      padding-bottom: 11px;
      font-size: 12px;
      letter-spacing: 1.5px;
    }

    #eye-ending .eye-footer {
      border-top: 2px solid #29346E;
      border-bottom: 0;
      padding-top: 11px;
      padding-bottom: 0;
    }

    #eye-ending .eye-center {
      width: min(820px, 100%);
      margin: 20px auto 35px;
    }

    #eye-ending .eye-kicker {
      font-size: 13px;
      letter-spacing: 2px;
      color: #52609C;
    }

    #eye-ending h2 {
      font-size: clamp(27px, 4.5vw, 53px);
      line-height: 1.08;
      margin: 8px auto 10px;
      max-width: 770px;
    }

    #eye-ending .eye-artwork {
      display: block;
      width: min(700px, 100%);
      margin: 0 auto;
      overflow: visible;
      shape-rendering: crispEdges;
    }

    #eye-ending .eye-part {
      transform: translate(var(--dx), var(--dy));
      transition:
        transform .95s cubic-bezier(.16,.9,.18,1),
        opacity .25s;
    }

    #eye-ending.assembling .eye-part {
      transform: translate(0, 0);
    }

    #eye-ending .eye-complete {
      opacity: 0;
      transform-origin: center;
      transform-box: fill-box;
    }

    #eye-ending.complete .eye-part {
      opacity: 0;
      transition-delay: 0ms;
    }

    #eye-ending.complete .eye-complete {
      opacity: 1;
      animation: eye-open 1s ease-out both;
    }

    @keyframes eye-open {
      0% {
        transform: scaleY(1);
      }
      30% {
        transform: scaleY(.05);
      }
      65% {
        transform: scaleY(1.05);
      }
      100% {
        transform: scaleY(1);
      }
    }

    #eye-ending .eye-hint {
      font-size: 13px;
      letter-spacing: 2px;
      color: #63709A;
      margin: 0;
    }

    #eye-ending .eye-message {
      font-size: clamp(19px, 2.3vw, 27px);
      line-height: 1.4;
      opacity: 0;
      transform: translateY(9px);
      transition:
        opacity .6s .3s,
        transform .6s .3s;
    }

    #eye-ending.complete .eye-message {
      opacity: 1;
      transform: translateY(0);
    }

    #eye-ending .eye-actions {
      display: flex;
      justify-content: center;
      gap: 14px;
      flex-wrap: wrap;
      opacity: 0;
      pointer-events: none;
      transition: opacity .4s .7s;
    }

    #eye-ending.complete .eye-actions {
      opacity: 1;
      pointer-events: auto;
    }

    #eye-ending .eye-actions button {
      background: #FFFDF8;
      border: 2px solid #29346E;
      box-shadow: 4px 4px 0 #29346E;
      color: #29346E;
      padding: 12px 16px;
      font-family: inherit;
      font-size: 16px;
      font-weight: 700;
      cursor: pointer;
    }

    #eye-ending #eye-restart {
      background: #F9D65E;
    }

    @media (max-width: 680px) {
      #eye-ending {
        padding: 18px 5%;
      }

      #eye-ending .eye-header,
      #eye-ending .eye-footer {
        font-size: 9px;
      }

      #eye-ending .eye-center {
        margin: 30px auto;
      }

      #eye-ending .eye-actions button {
        font-size: 12px;
      }

      #eye-launch {
        bottom: 2%;
        max-width: 90%;
        white-space: normal;
      }
    }
  `;

  document.head.appendChild(css);

  // Unlock when all worlds have been explored
  continentButtons.forEach(button => {
    button.addEventListener("click", () => {
      if (exploredWorlds.size === 6) {
        launch.classList.remove("hidden");
      }
    });
  });

  let finishTimer;

  // Start assembling
  launch.addEventListener("click", () => {
    ending.classList.remove(
      "hidden",
      "assembling",
      "complete"
    );

    clearTimeout(finishTimer);

    void ending.offsetWidth;

    requestAnimationFrame(() => {
      ending.classList.add("assembling");
    });

    finishTimer = setTimeout(() => {
      ending.classList.add("complete");
    }, 2000);
  });

  // Back to map
  document.getElementById("eye-back")
    .addEventListener("click", () => {
      ending.classList.add("hidden");
      clearTimeout(finishTimer);
      showScreen(worldMap);
    });

  // Restart the adventure
  document.getElementById("eye-restart")
    .addEventListener("click", () => {
      ending.classList.add("hidden");
      clearTimeout(finishTimer);

      exploredWorlds.clear();
      progressDisplay.textContent = "EXPLORED 0 / 6";

      continentButtons.forEach(button => {
        button.querySelectorAll("span").forEach(mark => {
          if (mark.textContent.trim() === "✓ VISITED") {
            mark.remove();
          }
        });
      });

      launch.classList.add("hidden");
      showScreen(opening);
    });
})();

/* =====================================
   WORLD 01 — REBIRTH PIXEL RPG
   ===================================== */

(() => {
  const artwork = document.querySelector(
    "#world-detail .world-artwork"
  );

  const worldDialogue = document.querySelector(
    "#world-detail .world-dialogue"
  );

  const scrollHint = document.querySelector(
    "#world-detail .world-scroll-hint"
  );

  if (!artwork) return;

  const originalArtwork = artwork.innerHTML;
  let typingTimer = null;
  let sceneTimer = null;
  let rebirthTimer = null;
  let frame = 0;

  // PIXEL GAME STYLES
  const style = document.createElement("style");

  style.textContent = `
    #world-detail .world-artwork.rb-active {
      display: block;
      aspect-ratio: auto;
      height: auto;
      padding: 0;
      background: #111B3B;
      border: 5px solid #F9D65E;
      box-shadow: 8px 8px 0 #080E29;
      overflow: hidden;
    }

    .rb-game {
      width: 100%;
      color: #FFFFFF;
      text-align: left;
      font-family: 'Pixelify Sans', monospace;
    }

    .rb-stage {
      position: relative;
      width: 100%;
      aspect-ratio: 16 / 9;
      overflow: hidden;
      background: #263C72;
    }

    .rb-canvas {
      display: block;
      width: 100%;
      height: 100%;
      image-rendering: pixelated;
    }

    .rb-character {
      position: absolute;
      left: 40%;
      bottom: 14%;
      width: 80px;
      height: 80px;
      background-image:
        url("images/character-walk-ready.png");
      background-size: 320px 320px;
      background-repeat: no-repeat;
      image-rendering: pixelated;
      animation: rb-walk .65s steps(4) infinite;
      filter: drop-shadow(3px 4px 0 #101832);
    }

    @keyframes rb-walk {
      from { background-position: 0 0; }
      to { background-position: -320px 0; }
    }

    .rb-status {
      position: absolute;
      top: 12px;
      left: 12px;
      padding: 6px 10px;
      background: #111B3B;
      border: 2px solid #F9D65E;
      color: #F9D65E;
      font-size: 14px;
      letter-spacing: 1px;
    }

    .rb-life {
      position: absolute;
      top: 12px;
      right: 12px;
      padding: 6px 10px;
      background: #111B3B;
      border: 2px solid #FFFFFF;
      color: #F2A2AE;
      font-size: 14px;
    }

    .rb-flash {
      position: absolute;
      inset: 0;
      background: #FFFFFF;
      opacity: 0;
      pointer-events: none;
    }

    .rb-stage.rb-restarting .rb-flash {
      animation: rb-flash .75s steps(3) both;
    }

    @keyframes rb-flash {
      0% { opacity: 0; }
      20% { opacity: 1; }
      45% { opacity: 0; }
      65% { opacity: 1; }
      100% { opacity: 0; }
    }

    .rb-stage.rb-restarting .rb-character {
      animation:
        rb-walk .65s steps(4) infinite,
        rb-respawn .8s steps(4);
    }

    @keyframes rb-respawn {
      0% { opacity: 0; transform: translateY(18px); }
      50% { opacity: 0; }
      100% { opacity: 1; transform: translateY(0); }
    }

    .rb-dialogue {
      padding: 18px 20px 22px;
      background: #101936;
      border-top: 5px solid #F9D65E;
      box-shadow: inset 0 0 0 3px #2D417B;
    }

    .rb-speaker {
      color: #F9D65E;
      font-size: 14px;
      letter-spacing: 2px;
      margin: 0 0 10px;
    }

    .rb-text {
      min-height: 58px;
      margin: 0 0 16px;
      font-size: clamp(17px, 2vw, 24px);
      color: #FFFFFF;
      line-height: 1.45;
    }

    .rb-actions {
      display: flex;
      flex-direction: column;
      align-items: flex-start;
      gap: 8px;
    }

    .rb-option {
      display: block;
      width: min(440px, 100%);
      padding: 9px 14px;
      border: 2px solid #6174A3;
      background: #1E305F;
      color: #FFFFFF;
      text-align: left;
      font: inherit;
      font-size: clamp(15px, 1.8vw, 21px);
      cursor: pointer;
      box-shadow: 3px 3px 0 #090F2A;
    }

    .rb-option:hover,
    .rb-option:focus-visible {
      background: #F9D65E;
      border-color: #FFFFFF;
      color: #182450;
      outline: none;
    }

    .rb-option:active {
      transform: translate(2px, 2px);
      box-shadow: 1px 1px 0 #090F2A;
    }

    .rb-bottom {
      display: flex;
      justify-content: space-between;
      gap: 12px;
      padding: 8px 14px;
      background: #243A72;
      color: #D5DEF7;
      font-size: 12px;
      letter-spacing: 1px;
    }

    @media (max-width: 650px) {
      .rb-character {
        left: 36%;
        bottom: 10%;
        transform: scale(.75);
        transform-origin: bottom center;
      }

      .rb-status,
      .rb-life {
        font-size: 10px;
        padding: 4px 6px;
      }

      .rb-dialogue {
        padding: 14px;
      }

      .rb-text {
        min-height: 75px;
      }

      .rb-bottom {
        font-size: 9px;
      }
    }
  `;

  document.head.appendChild(style);

  // DRAW THE PIXEL RESPAWN STATION
  function drawScene(canvas) {
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    ctx.imageSmoothingEnabled = false;

    const block = (x, y, w, h, color) => {
      ctx.fillStyle = color;
      ctx.fillRect(x, y, w, h);
    };

    // Background
    block(0, 0, 320, 180, "#192752");
    block(0, 0, 320, 105, "#2B427B");

    // Pixel stone walls
    for (let y = 8; y < 105; y += 16) {
      for (let x = 0; x < 320; x += 32) {
        const shift = Math.floor(y / 16) % 2 ? 14 : 0;
        block(x + shift, y, 27, 12, "#304A83");
        block(x + shift + 2, y + 2, 19, 2, "#39558F");
      }
    }

    // Side columns
    [18, 270].forEach(x => {
      block(x, 25, 32, 112, "#101D44");
      block(x + 5, 31, 22, 102, "#51669E");
      block(x + 8, 39, 5, 84, "#7687BA");
      block(x - 5, 21, 42, 12, "#7587BC");
      block(x - 5, 125, 42, 11, "#17254D");
    });

    // Stone ground
    block(0, 127, 320, 53, "#233A6F");

    for (let y = 128; y < 180; y += 11) {
      for (let x = 0; x < 320; x += 24) {
        const shift = Math.floor(y / 11) % 2 ? 12 : 0;
        block(x + shift, y, 21, 9, "#34518B");
        block(x + shift + 2, y + 1, 10, 2, "#3D5C96");
      }
    }

    // Respawn gate structure
    block(93, 33, 134, 101, "#111B3C");
    block(101, 25, 118, 105, "#6C81B8");
    block(108, 32, 104, 98, "#273C71");
    block(117, 41, 86, 89, "#111B3C");

    // Glowing gate
    const pulse = frame % 4;
    block(123, 47, 74, 80, "#325A99");
    block(128, 49, 64, 76,
      pulse < 2 ? "#59A5D1" : "#78B6DB");
    block(136, 54, 48, 68, "#9BCFDF");
    block(147, 60, 26, 58, "#D6EBE1");

    // Pixel energy streaks
    block(135, 63 + pulse * 3, 6, 18, "#E5F7E9");
    block(179, 88 - pulse * 2, 5, 16, "#E5F7E9");
    block(159, 50 + pulse * 2, 4, 9, "#FFF3C7");

    // Gate lintel
    block(98, 23, 124, 14, "#121C42");
    block(104, 26, 112, 6, "#F9D65E");
    block(151, 20, 18, 16, "#F2A2AE");

    // Steps leading into gate
    block(111, 126, 98, 8, "#7185B8");
    block(102, 133, 116, 9, "#536DA8");
    block(92, 142, 136, 9, "#3D578F");

    // Pixel lamps
    [68, 244].forEach(x => {
      block(x, 94, 7, 37, "#121D45");
      block(x - 5, 91, 17, 10, "#F9D65E");
      block(x - 2, 87, 11, 6, "#FFF0AF");
      block(x - 7, 101, 21, 3, "#A77B68");
    });

    // Floating pixel particles
    for (let i = 0; i < 11; i++) {
      const x = 117 + ((i * 23) % 86);
      const y = 42 + ((i * 19 + frame * 5) % 78);
      block(x, y, 2 + (i % 2), 2, "#FFF4C7");
    }

    frame++;
  }

  // GAME SCREEN HTML
  const gameHTML = `
    <div class="rb-game">
      <div class="rb-stage">
        <canvas class="rb-canvas"
                width="320"
                height="180"></canvas>

        <div class="rb-character"></div>

        <div class="rb-status">
          WORLD 01 / RESPAWN
        </div>

        <div class="rb-life">
          ♥ LIFE 02
        </div>

        <div class="rb-flash"></div>
      </div>

      <div class="rb-dialogue">
        <p class="rb-speaker"></p>
        <p class="rb-text"></p>
        <div class="rb-actions"></div>
      </div>

      <div class="rb-bottom">
        <span>◀ RESPAWN STATION</span>
        <span>MEMORY SYSTEM / ONLINE</span>
      </div>
    </div>
  `;

  // TYPEWRITER TEXT EFFECT
  function typeText(element, message) {
    clearInterval(typingTimer);

    let index = 0;
    element.textContent = "";

    typingTimer = setInterval(() => {
      element.textContent += message[index];
      index++;

      if (index >= message.length) {
        clearInterval(typingTimer);
      }
    }, 25);
  }

  // DISPLAY GAME OPTIONS
  function showOptions(options) {
    const container =
      artwork.querySelector(".rb-actions");

    if (!container) return;

    container.innerHTML = "";

    options.forEach(option => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "rb-option";
      button.textContent = option.label;
      button.addEventListener("click", option.action);
      container.appendChild(button);
    });
  }

  // DISPLAY CHARACTER DIALOGUE
  function say(speaker, message) {
    const name = artwork.querySelector(".rb-speaker");
    const text = artwork.querySelector(".rb-text");

    if (!name || !text) return;

    name.textContent = speaker;
    typeText(text, message);
  }

  // GAME STEP 1
  function startRebirth() {
    clearTimeout(rebirthTimer);

    const stage = artwork.querySelector(".rb-stage");
    if (stage) stage.classList.remove("rb-restarting");

    say(
      "SYSTEM / RESPAWN POINT",
      "LIFE SIGNAL LOST. A NEW BEGINNING IS AVAILABLE."
    );

    showOptions([
      {
        label: "▶ CONTINUE",
        action: showMemoryChoice
      }
    ]);
  }

  // GAME STEP 2
  function showMemoryChoice() {
    say(
      "GUARDIAN / MEMORY SYSTEM",
      "YOUR NEW LIFE IS READY. WILL YOU KEEP YOUR MEMORIES?"
    );

    showOptions([
      {
        label: "▶ KEEP MEMORIES",
        action: () => beginRespawn(true)
      },
      {
        label: "  ERASE MEMORIES",
        action: () => beginRespawn(false)
      }
    ]);
  }

  // GAME STEP 3 - RESPAWN
  function beginRespawn(keepMemories) {
    const stage = artwork.querySelector(".rb-stage");

    say(
      "SYSTEM / INITIALIZING",
      "RESTARTING LIFE... PLEASE STAND BY."
    );

    showOptions([]);

    if (stage) {
      stage.classList.remove("rb-restarting");
      void stage.offsetWidth;
      stage.classList.add("rb-restarting");
    }

    rebirthTimer = setTimeout(() => {
      if (keepMemories) {
        say(
          "LIFE 02 / MEMORY PRESERVED",
          "YOU REMEMBER EVERYTHING. THE JOY RETURNS, BUT SO DOES THE PAIN."
        );
      } else {
        say(
          "LIFE 02 / MEMORY ERASED",
          "YOU REMEMBER NOTHING. BUT SOMETHING STILL FEELS FAMILIAR."
        );
      }

      showOptions([
        {
          label: "↻ TRY ANOTHER LIFE",
          action: startRebirth
        },
        {
          label: "◀ BACK TO WORLD MAP",
          action: () => {
            document.getElementById("back-btn").click();
          }
        }
      ]);
    }, 850);
  }

  // OPEN REBIRTH GAME
  function openRebirth() {
    closeRebirth();

    artwork.classList.add("rb-active");
    artwork.innerHTML = gameHTML;

    if (worldDialogue) worldDialogue.style.display = "none";
    if (scrollHint) scrollHint.style.display = "none";

    const canvas = artwork.querySelector(".rb-canvas");

    frame = 0;
    drawScene(canvas);

    sceneTimer = setInterval(() => {
      drawScene(canvas);
    }, 180);

    startRebirth();
  }

  // RESTORE OTHER WORLDS
  function closeRebirth() {
    clearInterval(typingTimer);
    clearInterval(sceneTimer);
    clearTimeout(rebirthTimer);

    if (artwork.classList.contains("rb-active")) {
      artwork.innerHTML = originalArtwork;
      artwork.classList.remove("rb-active");
    }

    if (worldDialogue) worldDialogue.style.display = "";
    if (scrollHint) scrollHint.style.display = "";
  }

  // ONLY ACTIVATE IN WORLD 01
  document.querySelectorAll(
    "#world-map .map-hotspot"
  ).forEach(button => {
    button.addEventListener("click", () => {
      if (button.dataset.world === "rebirth") {
        openRebirth();
      } else {
        closeRebirth();
      }
    });
  });
})();

/* ===================================
   REBIRTH — MEMORY COLLECTION GAME
=================================== */

(() => {
  const artwork = document.querySelector(
    "#world-detail .world-artwork"
  );

  if (!artwork) return;

  let game = null;
  let toastTimer = null;

  const memories = [
    { x: 22, y: 26, name: "HOME", id: "01" },
    { x: 72, y: 29, name: "FRIEND", id: "02" },
    { x: 49, y: 57, name: "DREAM", id: "03" }
  ];

  const styles = document.createElement("style");

  styles.textContent = `
    .rb-memory-hud {
      position: absolute;
      z-index: 6;
      top: 54px;
      left: 12px;
      padding: 7px 10px;
      background: #101936;
      border: 2px solid #F9D65E;
      color: #F9D65E;
      font-size: 15px;
      letter-spacing: 1px;
    }

    .rb-memory-item {
      position: absolute;
      z-index: 4;
      width: 20px;
      height: 20px;
      padding: 0;
      transform: translate(-50%, 50%);
      border: 3px solid #FFFFFF;
      border-radius: 0;
      background: #F9D65E;
      box-shadow:
        0 -7px 0 -2px #F9D65E,
        0 7px 0 -2px #F9D65E,
        7px 0 0 -2px #F9D65E,
        -7px 0 0 -2px #F9D65E,
        3px 4px 0 #101936;
      cursor: pointer;
      animation: rb-memory-float 1s steps(2) infinite;
    }

    .rb-memory-item:hover,
    .rb-memory-item:focus-visible {
      background: #F2A2AE;
      outline: 2px solid #FFFFFF;
    }

    @keyframes rb-memory-float {
      0%, 100% {
        margin-bottom: 0;
      }
      50% {
        margin-bottom: 6px;
      }
    }

    .rb-memory-toast {
      position: absolute;
      z-index: 9;
      top: 41%;
      left: 50%;
      width: max-content;
      max-width: 88%;
      padding: 12px 18px;
      transform: translate(-50%, 10px);
      background: #101936;
      color: #F9D65E;
      border: 3px solid #FFFFFF;
      box-shadow: 5px 5px 0 #080E29;
      font-size: clamp(12px, 2vw, 19px);
      text-align: center;
      opacity: 0;
      pointer-events: none;
      transition: opacity .2s, transform .2s;
    }

    .rb-memory-toast.show {
      opacity: 1;
      transform: translate(-50%, 0);
    }

    .rb-memory-help {
      position: absolute;
      z-index: 6;
      right: 10px;
      bottom: 10px;
      background: #101936;
      border: 2px solid #637BB4;
      padding: 5px 9px;
      color: #FFFFFF;
      font-size: 12px;
      letter-spacing: 1px;
    }

    .rb-memory-ready .rb-memory-hud {
      color: #182450;
      background: #F9D65E;
      border-color: #FFFFFF;
    }

    .rb-stage .rb-character {
      z-index: 3;
    }

    @media (max-width: 650px) {
      .rb-memory-hud {
        top: 38px;
        font-size: 10px;
        padding: 4px;
      }

      .rb-memory-help {
        font-size: 9px;
      }
    }
  `;

  document.head.appendChild(styles);

  function showMessage(message) {
    if (!game || !game.stage.isConnected) return;

    const toast = game.toast;

    clearTimeout(toastTimer);

    toast.textContent = message;
    toast.classList.add("show");

    toastTimer = setTimeout(() => {
      toast.classList.remove("show");
    }, 1500);
  }

  function updateCharacter() {
    if (!game) return;

    game.character.style.left = game.x + "%";
    game.character.style.bottom = game.y + "%";
  }

  function collectMemory(memory, button) {
    if (!game || !game.stage.isConnected) return;
    if (game.collected.has(memory.id)) return;

    game.collected.add(memory.id);
    button.remove();

    const count = game.collected.size;

    game.hud.textContent =
      "MEMORIES " + count + " / 3";

    showMessage(
      "MEMORY_" + memory.id +
      " RECOVERED: " + memory.name
    );

    if (count === 3) {
      game.stage.classList.add("rb-memory-ready");

      game.hud.textContent =
        "MEMORIES 3 / 3 — READY";

      setTimeout(() => {
        if (game && game.stage.isConnected) {
          showMessage(
            "ALL MEMORIES FOUND! PRESS CONTINUE."
          );
        }
      }, 1700);
    }
  }

  function initializeMemoryGame() {
    const stage = artwork.querySelector(".rb-stage");

    if (!stage || stage.dataset.memoryReady) return;

    stage.dataset.memoryReady = "yes";

    const character =
      stage.querySelector(".rb-character");

    if (!character) return;

    const hud = document.createElement("div");
    hud.className = "rb-memory-hud";
    hud.textContent = "MEMORIES 0 / 3";

    const help = document.createElement("div");
    help.className = "rb-memory-help";
    help.textContent = "WASD / ARROWS · E TO PICK UP";

    const toast = document.createElement("div");
    toast.className = "rb-memory-toast";

    stage.append(hud, help, toast);

    game = {
      stage,
      character,
      hud,
      toast,
      x: 40,
      y: 14,
      collected: new Set(),
      buttons: []
    };

    memories.forEach(memory => {
      const button = document.createElement("button");

      button.type = "button";
      button.className = "rb-memory-item";

      button.style.left = memory.x + "%";
      button.style.bottom = memory.y + "%";

      button.setAttribute(
        "aria-label",
        "Collect " + memory.name + " memory"
      );

      button.title = "MEMORY_" + memory.id;

      button.addEventListener("click", () => {
        collectMemory(memory, button);
      });

      stage.appendChild(button);

      game.buttons.push({ memory, button });
    });

    showMessage("FIND 3 MEMORY FRAGMENTS");
  }

  // Detect when the REBIRTH scene opens
  const observer = new MutationObserver(() => {
    if (artwork.querySelector(".rb-stage")) {
      initializeMemoryGame();
    }
  });

  observer.observe(artwork, {
    childList: true,
    subtree: true
  });

  initializeMemoryGame();

  // Keyboard movement
  window.addEventListener("keydown", event => {
    if (
      !game ||
      !game.stage.isConnected ||
      document.getElementById("world-detail")
        .classList.contains("hidden")
    ) {
      return;
    }

    const key = event.key.toLowerCase();
    const step = 3;

    const directions = [
      "arrowleft", "arrowright",
      "arrowup", "arrowdown",
      "w", "a", "s", "d", "e"
    ];

    if (!directions.includes(key)) return;

    event.preventDefault();

    if (key === "a" || key === "arrowleft") {
      game.x -= step;
    }

    if (key === "d" || key === "arrowright") {
      game.x += step;
    }

    if (key === "w" || key === "arrowup") {
      game.y += step;
    }

    if (key === "s" || key === "arrowdown") {
      game.y -= step;
    }

    game.x = Math.max(5, Math.min(84, game.x));
    game.y = Math.max(8, Math.min(55, game.y));

    updateCharacter();

    // Press E near a fragment to collect it
    if (key === "e") {
      const nearby = game.buttons.find(item => {
        if (game.collected.has(item.memory.id)) {
          return false;
        }

        const dx = Math.abs(game.x - item.memory.x);
        const dy = Math.abs(game.y - item.memory.y);

        return dx < 12 && dy < 14;
      });

      if (nearby) {
        collectMemory(nearby.memory, nearby.button);
      } else {
        showMessage("MOVE CLOSER TO A MEMORY");
      }
    }
  });

  // Require three memories before CONTINUE
  artwork.addEventListener("click", event => {
    const button = event.target.closest(".rb-option");

    if (!button || !game || !game.stage.isConnected) {
      return;
    }

    if (
      button.textContent.includes("CONTINUE") &&
      game.collected.size < 3
    ) {
      event.preventDefault();
      event.stopImmediatePropagation();

      showMessage(
        "COLLECT ALL MEMORIES FIRST: " +
        game.collected.size + " / 3"
      );
    }
  }, true);
})();

/* REBIRTH — FOUR DIRECTION WALK FIX */

(() => {
  const style = document.createElement("style");

  style.textContent = `
    @keyframes rebirthDirectionalWalk {
      from {
        background-position-x: 0;
      }
      to {
        background-position-x: -320px;
      }
    }

    /* Stand still when not moving */
    #world-detail .rb-stage:not(.rb-restarting)
    .rb-character {
      animation: none;
      background-position-x: 0;
      transition:
        left 0.1s linear,
        bottom 0.1s linear;
    }

    /* Play walking frames while moving */
    #world-detail .rb-stage:not(.rb-restarting)
    .rb-character.rb-moving {
      animation:
        rebirthDirectionalWalk
        0.5s steps(4) infinite;
    }
  `;

  document.head.appendChild(style);

  const directions = {
    ArrowRight: 0,
    d: 0,

    ArrowDown: -80,
    s: -80,

    ArrowLeft: -160,
    a: -160,

    ArrowUp: -240,
    w: -240
  };

  let stopTimer = null;

  function getCharacter() {
    return document.querySelector(
      "#world-detail:not(.hidden) " +
      ".rb-stage:not(.rb-restarting) " +
      ".rb-character"
    );
  }

  window.addEventListener("keydown", event => {
    const key = event.key.toLowerCase();
    const directionKey = event.key.startsWith("Arrow")
      ? event.key
      : key;

    if (!(directionKey in directions)) return;

    const character = getCharacter();
    if (!character) return;

    // Face the direction of movement

character.style.setProperty(
  "background-position-y",
  directions[directionKey] + "px",
  "important"
);

    // Start walking animation
    character.classList.add("rb-moving");

    clearTimeout(stopTimer);

    // Stop when movement input ends
    stopTimer = setTimeout(() => {
      character.classList.remove("rb-moving");
    }, 170);
  });

  window.addEventListener("keyup", event => {
    const key = event.key.toLowerCase();
    const directionKey = event.key.startsWith("Arrow")
      ? event.key
      : key;

    if (!(directionKey in directions)) return;

    const character = getCharacter();
    if (!character) return;

    clearTimeout(stopTimer);
    character.classList.remove("rb-moving");
  });
})();

/* ==========================================
   REBIRTH — STORY & WORLD ARCHIVE
   ========================================== */

(() => {
  const artwork = document.querySelector(
    "#world-detail .world-artwork"
  );

  const story = document.querySelector(
    "#world-detail .world-story"
  );

  if (!artwork || !story) return;

  let activeGame = null;
  let memoryObserver = null;
  let actionObserver = null;

  // THREE MEMORY STORIES

  const memoryStories = {
    MEMORY_01: {
      title: "HOME / 001",
      name: "A PLACE TO RETURN",
      text:
        "Someone is calling you home. " +
        "You cannot remember their face, " +
        "but you still remember the warmth of their voice."
    },

    MEMORY_02: {
      title: "FRIEND / 002",
      name: "A PROMISE",
      text:
        "You once promised that you would always stay together. " +
        "The years passed. The promise remained."
    },

    MEMORY_03: {
      title: "DREAM / 003",
      name: "AN UNFINISHED FUTURE",
      text:
        "There was somewhere you wanted to go, " +
        "something you wanted to become. " +
        "Your life ended before you could reach it."
    }
  };

  // CREATE THE WORLD ARCHIVE
  // Keep the original Adventure Log elements intact.

  const archive = document.createElement("div");
  archive.className = "rb-archive-page";

  archive.innerHTML = `
    <div class="rb-archive-top">
      <span>WORLD ARCHIVE / 001</span>
      <span>REBIRTH.exe</span>
    </div>

    <div class="rb-archive-banner">
      <p>RECORD 01 — A SECOND LIFE</p>
      <h3>WHY DO WE IMAGINE REBIRTH?</h3>
      <span>STATUS: MEMORY RECOVERED</span>
    </div>

    <div class="rb-archive-grid">

      <article class="rb-archive-record">
        <span>01 / THE POSSIBILITY</span>
        <h4>ONE MORE CHANCE</h4>
        <p>
          What if death did not mean that everything
          was over?
        </p>
        <p>
          A second beginning offers the possibility
          of living differently. We might return to
          moments we regret, meet someone we lost,
          or follow a dream we never completed.
        </p>
      </article>

      <article class="rb-archive-record">
        <span>02 / THE MEMORY</span>
        <h4>WHAT MAKES US WHO WE ARE?</h4>
        <p>
          Starting again sounds simple.
          But a new life raises a difficult question:
          what happens to our memories?
        </p>
        <p>
          If we keep them, we carry both love and pain.
          If we erase them, we may also lose the
          experiences that made us who we are.
        </p>
      </article>

      <article class="rb-archive-record">
        <span>03 / THE IMAGINATION</span>
        <h4>WHY A NEW BEGINNING?</h4>
        <p>
          Perhaps imagining rebirth is one way of
          responding to the things that feel unfinished.
        </p>
        <p>
          We cannot return to yesterday.
          But we can imagine another chance,
          another decision, and another version
          of the life we wanted.
        </p>
      </article>

    </div>

    <div class="rb-archive-question">
      <span>FINAL QUESTION / 001</span>
      <p>
        IF YOU COULD BEGIN AGAIN,
        WHAT WOULD YOU REFUSE TO FORGET?
      </p>
    </div>

    <div class="rb-archive-bottom">
      <span>FILE COMPLETE / 001</span>
      <button type="button" id="rb-archive-back">
        ◀ RETURN TO WORLD MAP
      </button>
    </div>
  `;

  story.appendChild(archive);

  archive.querySelector("#rb-archive-back")
    .addEventListener("click", () => {
      document.getElementById("back-btn").click();
    });

  // PIXEL RPG STYLES

  const styles = document.createElement("style");

  styles.textContent = `
    /* Narrative overlay */

    .rb-game {
      position: relative;
    }

    .rb-story-intro,
    .rb-memory-popup {
      position: absolute;
      inset: 0;
      z-index: 70;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 15px;
      background: rgba(8, 14, 34, .93);
      font-family: inherit;
    }

    .rb-story-window {
      width: min(620px, 100%);
      padding: 22px;
      background: #182752;
      border: 4px solid #F9D65E;
      box-shadow:
        7px 7px 0 #080E24,
        inset 0 0 0 3px #354D8B;
      text-align: left;
    }

    .rb-story-label {
      margin: 0 0 18px;
      font-size: 13px;
      letter-spacing: 2px;
      color: #F9D65E;
    }

    .rb-story-heading {
      margin: 0 0 18px;
      color: #FFFFFF;
      font-size: clamp(23px, 3.5vw, 36px);
      line-height: 1.15;
    }

    .rb-story-body {
      color: #E6EBFF;
      font-size: clamp(16px, 2vw, 21px);
      line-height: 1.55;
      margin: 0 0 24px;
    }

    .rb-story-next {
      display: block;
      margin-left: auto;
      padding: 11px 18px;
      background: #F9D65E;
      color: #182752;
      border: 3px solid #FFFFFF;
      box-shadow: 4px 4px 0 #0B1230;
      font: inherit;
      font-size: 17px;
      cursor: pointer;
    }

    .rb-story-next:hover {
      background: #F2A2AE;
    }

    /* World archive - locked until a rebirth result */

    #world-detail .world-story.rb-archive-locked {
      display: none;
    }

    #world-detail .world-story.rb-archive-mode {
      display: block;
      min-height: 100vh;
      padding: 45px 6% 70px;
      background: #101936;
      border-top: 5px solid #F9D65E;
      scroll-margin-top: 75px;
    }

    #world-detail .world-story.rb-archive-mode
      > .small-title,
    #world-detail .world-story.rb-archive-mode
      > h3,
    #world-detail .world-story.rb-archive-mode
      > p:not(.small-title) {
      display: none;
    }

    .rb-archive-page {
      display: none;
      max-width: 1100px;
      margin: 0 auto;
      color: #FFFFFF;
      font-family: inherit;
      text-align: left;
    }

    .rb-archive-mode .rb-archive-page {
      display: block;
    }

    .rb-archive-top,
    .rb-archive-bottom {
      display: flex;
      align-items: center;
      justify-content: space-between;
      flex-wrap: wrap;
      gap: 14px;
      border: 3px solid #52679F;
      padding: 12px 16px;
      background: #1C2C56;
      color: #DCE4FF;
      font-size: 13px;
      letter-spacing: 1px;
    }

    .rb-archive-banner {
      padding: 34px 24px;
      background: #263D76;
      border: 4px solid #F9D65E;
      margin: 18px 0;
      box-shadow: 6px 6px 0 #080E24;
    }

    .rb-archive-banner > p {
      color: #F9D65E;
      font-size: 13px;
      letter-spacing: 2px;
      margin: 0 0 15px;
    }

    .rb-archive-banner h3 {
      color: #FFFFFF;
      font-size: clamp(30px, 5vw, 61px);
      line-height: 1.08;
      margin: 0 0 25px;
    }

    .rb-archive-banner > span {
      display: inline-block;
      background: #F9D65E;
      color: #152146;
      padding: 7px 11px;
      font-size: 13px;
    }

    .rb-archive-grid {
      display: grid;
      grid-template-columns: repeat(3, minmax(0, 1fr));
      gap: 14px;
      margin: 28px 0;
    }

    .rb-archive-record {
      padding: 22px 18px;
      background: #1B2C59;
      border: 3px solid #637AB5;
      box-shadow: 4px 4px 0 #080E24;
    }

    .rb-archive-record > span {
      color: #F9D65E;
      font-size: 12px;
      letter-spacing: 1px;
    }

    .rb-archive-record h4 {
      margin: 16px 0;
      font-size: 23px;
      color: #FFFFFF;
      line-height: 1.15;
    }

    .rb-archive-record p {
      margin: 0 0 14px;
      color: #DAE4FF;
      font-size: 17px;
      line-height: 1.6;
    }

    .rb-archive-question {
      padding: 35px 24px;
      margin: 25px 0;
      border: 4px solid #F9D65E;
      background: #2A3F77;
    }

    .rb-archive-question span {
      color: #F9D65E;
      font-size: 13px;
    }

    .rb-archive-question p {
      font-size: clamp(25px, 4vw, 45px);
      line-height: 1.15;
      margin: 18px 0 0;
      color: #FFFFFF;
    }

    #rb-archive-back {
      background: #F9D65E;
      color: #182752;
      padding: 10px 16px;
      border: 2px solid #FFFFFF;
      box-shadow: 3px 3px 0 #080E24;
      font: inherit;
      font-size: 15px;
      cursor: pointer;
    }

    @media (max-width: 800px) {
      .rb-archive-grid {
        grid-template-columns: 1fr;
      }

      .rb-story-window {
        padding: 17px;
      }

      .rb-story-body {
        font-size: 15px;
      }

      .rb-story-heading {
        font-size: 24px;
      }

      .rb-archive-record p {
        font-size: 16px;
      }
    }
  `;

  document.head.appendChild(styles);

  // SHOW A MEMORY AS AN RPG STORY WINDOW

  function showMemoryStory(data) {
    if (!activeGame || !activeGame.isConnected) return;

    const oldPopup = activeGame.querySelector(
      ".rb-memory-popup"
    );

    if (oldPopup) oldPopup.remove();

    const popup = document.createElement("div");
    popup.className = "rb-memory-popup";

    popup.innerHTML = `
      <div class="rb-story-window">
        <p class="rb-story-label"></p>
        <h3 class="rb-story-heading"></h3>
        <p class="rb-story-body"></p>
        <button class="rb-story-next" type="button">
          ▶ CLOSE FILE
        </button>
      </div>
    `;

    popup.querySelector(".rb-story-label")
      .textContent = "MEMORY RECOVERED / " + data.title;

    popup.querySelector(".rb-story-heading")
      .textContent = data.name;

    popup.querySelector(".rb-story-body")
      .textContent = data.text;

    popup.querySelector("button")
      .addEventListener("click", () => popup.remove());

    activeGame.appendChild(popup);
  }

  // SET UP STORY WHEN REBIRTH OPENS

  function setupRebirthStory(game) {
    if (activeGame === game) return;

    if (memoryObserver) memoryObserver.disconnect();
    if (actionObserver) actionObserver.disconnect();

    activeGame = game;

    story.classList.add(
      "rb-archive-mode",
      "rb-archive-locked"
    );

    // INTRODUCTION: TWO SCENES

    const pages = [
      {
        label: "SYSTEM / WORLD 01",
        title: "LIFE 01: COMPLETE.",
        text:
          "What if death were not the end? " +
          "In this world, the same life can begin again. " +
          "But a second chance comes with a choice."
      },
      {
        label: "GUARDIAN / MEMORY GATE",
        title: "BEFORE YOU BEGIN AGAIN...",
        text:
          "Three memories survived your previous life: " +
          "a home, a friendship, and an unfinished dream. " +
          "Find them before deciding what to remember."
      }
    ];

    let pageIndex = 0;

    const intro = document.createElement("div");
    intro.className = "rb-story-intro";

    intro.innerHTML = `
      <div class="rb-story-window">
        <p class="rb-story-label"></p>
        <h3 class="rb-story-heading"></h3>
        <p class="rb-story-body"></p>
        <button class="rb-story-next" type="button"></button>
      </div>
    `;

    function renderPage() {
      const page = pages[pageIndex];

      intro.querySelector(".rb-story-label")
        .textContent = page.label;

      intro.querySelector(".rb-story-heading")
        .textContent = page.title;

      intro.querySelector(".rb-story-body")
        .textContent = page.text;

      intro.querySelector("button")
        .textContent =
          pageIndex === pages.length - 1
            ? "▶ BEGIN EXPLORATION"
            : "▶ NEXT";
    }

    intro.querySelector("button")
      .addEventListener("click", () => {
        pageIndex++;

        if (pageIndex >= pages.length) {
          intro.remove();
          return;
        }

        renderPage();
      });

    renderPage();
    game.appendChild(intro);

    // WATCH FOR COLLECTED MEMORY FRAGMENTS

    const stage = game.querySelector(".rb-stage");

    if (stage) {
      memoryObserver = new MutationObserver(records => {
        if (activeGame !== game) return;

        for (const record of records) {
          for (const node of record.removedNodes) {
            if (
              node.nodeType !== 1 ||
              !node.classList.contains("rb-memory-item")
            ) {
              continue;
            }

            const memoryId = node.title;
            const memory = memoryStories[memoryId];

            if (memory) showMemoryStory(memory);
          }
        }
      });

      memoryObserver.observe(stage, {
        childList: true
      });
    }

    // UNLOCK THE ARCHIVE AFTER CHOOSING A NEW LIFE

    const actions = game.querySelector(".rb-actions");

    if (actions) {
      actionObserver = new MutationObserver(() => {
        if (activeGame !== game || !game.isConnected) {
          return;
        }

        const speaker = game.querySelector(
          ".rb-speaker"
        )?.textContent || "";

        if (!speaker.startsWith("LIFE 02 /")) {
          story.classList.add("rb-archive-locked");
          return;
        }

        if (actions.querySelector(".rb-read-archive")) {
          return;
        }

        const hasResult = [...actions.querySelectorAll(
          ".rb-option"
        )].some(button =>
          button.textContent.includes("TRY ANOTHER LIFE")
        );

        if (!hasResult) return;

        story.classList.remove("rb-archive-locked");

        const archiveButton = document.createElement(
          "button"
        );

        archiveButton.type = "button";
        archiveButton.className =
          "rb-option rb-read-archive";

        archiveButton.textContent =
          "▶ READ WORLD ARCHIVE";

        archiveButton.addEventListener("click", () => {
          story.scrollIntoView({
            behavior: "smooth",
            block: "start"
          });
        });

        actions.prepend(archiveButton);
      });

      actionObserver.observe(actions, {
        childList: true
      });
    }
  }

  // DETECT REBIRTH GAME LOADING

  const observer = new MutationObserver(() => {
    const game = artwork.querySelector(".rb-game");

    if (game) {
      setupRebirthStory(game);
    } else {
      activeGame = null;
    }
  });

  observer.observe(artwork, {
    childList: true
  });

  // RESTORE NORMAL STORY IN OTHER WORLDS

  document.querySelectorAll(
    "#world-map .map-hotspot"
  ).forEach(button => {
    button.addEventListener("click", () => {
      if (button.dataset.world !== "rebirth") {
        story.classList.remove(
          "rb-archive-mode",
          "rb-archive-locked"
        );
      }
    });
  });

  // PAUSE MOVEMENT WHILE READING A MEMORY

  window.addEventListener("keydown", event => {
    if (!activeGame || !activeGame.isConnected) {
      return;
    }

    const panel = activeGame.querySelector(
      ".rb-story-intro, .rb-memory-popup"
    );

    if (!panel) return;

    const key = event.key.toLowerCase();

    if (
      key === "enter" ||
      key === "escape" ||
      key === " "
    ) {
      event.preventDefault();
      event.stopImmediatePropagation();
      panel.querySelector("button")?.click();
      return;
    }

    if (
      ["w", "a", "s", "d", "e",
       "arrowup", "arrowdown",
       "arrowleft", "arrowright"].includes(key)
    ) {
      event.preventDefault();
      event.stopImmediatePropagation();
    }
  }, true);

  // Handle a game that is already open
  const current = artwork.querySelector(".rb-game");

  if (current) setupRebirthStory(current);
})();

/* =====================================
   WORLD 02 — DIVINE JUDGMENT
===================================== */

(() => {
  const artwork = document.querySelector(
    "#world-detail .world-artwork"
  );

  const story = document.querySelector(
    "#world-detail .world-story"
  );

  const dialogue = document.querySelector(
    "#world-detail .world-dialogue"
  );

  const hint = document.querySelector(
    "#world-detail .world-scroll-hint"
  );

  if (!artwork || !story) return;

  const originalArtwork = artwork.innerHTML;

  let timer = null;
  let phase = 0;
  let tilt = 0;

  /* PIXEL RPG STYLES */

  const style = document.createElement("style");

  style.textContent = `
    #world-detail .world-artwork.dv-active {
      display: block;
      aspect-ratio: auto;
      padding: 0;
      overflow: hidden;
      background: #101936;
      border: 5px solid #F9D65E;
      box-shadow: 8px 8px 0 #080E29;
    }

    .dv-game {
      font-family: inherit;
      background: #111B3B;
      color: white;
      text-align: left;
    }

    .dv-stage {
      position: relative;
    }

    .dv-stage canvas {
      width: 100%;
      height: auto;
      display: block;
      image-rendering: pixelated;
    }

    .dv-hero {
      position: absolute;
      bottom: 8%;
      left: 12%;
      width: 80px;
      height: 80px;
      background:
        url("images/character-walk-ready.png")
        0 -240px / 320px 320px no-repeat;
      image-rendering: pixelated;
    }

    .dv-status {
      position: absolute;
      top: 12px;
      left: 12px;
      padding: 6px 10px;
      background: #111B3B;
      color: #F9D65E;
      border: 2px solid #F9D65E;
      font-size: 14px;
    }

    .dv-talk {
      padding: 20px;
      background: #101936;
      border-top: 5px solid #F9D65E;
    }

    .dv-speaker {
      color: #F9D65E;
      font-size: 14px;
      letter-spacing: 1px;
    }

    .dv-line {
      font-size: clamp(17px, 2vw, 23px);
      line-height: 1.45;
      margin: 12px 0 18px;
      min-height: 62px;
    }

    .dv-actions {
      display: flex;
      flex-wrap: wrap;
      gap: 12px;
    }

    .dv-actions button,
    .dv-archive button {
      font: inherit;
      font-size: 17px;
      padding: 10px 16px;
      background: #F9D65E;
      color: #152148;
      border: 3px solid white;
      box-shadow: 4px 4px 0 #050A20;
      cursor: pointer;
    }

    .dv-actions button:hover,
    .dv-archive button:hover {
      background: #F2A2AE;
    }

    .dv-bottom {
      padding: 9px 15px;
      display: flex;
      justify-content: space-between;
      background: #273D77;
      color: #DCE7FF;
      gap: 8px;
      font-size: 12px;
    }

    #world-detail .world-story.dv-mode {
      display: block;
      padding: 55px 7%;
      background: #0F1936;
      border-top: 5px solid #F9D65E;
    }

    #world-detail .world-story.dv-mode.dv-locked {
      display: none;
    }

    .world-story.dv-mode > .small-title,
    .world-story.dv-mode > h3,
    .world-story.dv-mode > p:not(.small-title) {
      display: none;
    }

    .dv-archive {
      display: none;
      max-width: 950px;
      margin: auto;
      color: #E5ECFF;
      text-align: left;
      background: #1D2D5B;
      border: 4px solid #F9D65E;
      box-shadow: 7px 7px 0 #080E29;
      padding: clamp(20px, 4vw, 44px);
    }

    .dv-mode .dv-archive {
      display: block;
    }

    .dv-archive-tag {
      font-size: 13px;
      color: #F9D65E;
      letter-spacing: 2px;
    }

    .dv-archive h3 {
      font-size: clamp(30px, 4.5vw, 52px);
      color: white;
      line-height: 1.1;
      margin: 18px 0 26px;
    }

    .dv-archive p {
      font-size: clamp(16px, 1.8vw, 21px);
      line-height: 1.65;
      margin: 0 0 18px;
    }

    .dv-archive-question {
      border-top: 3px dashed #7184BA;
      padding: 24px 0 5px;
      color: #F9D65E;
    }

    @media (max-width: 650px) {
      .dv-status {
        font-size: 10px;
        top: 6px;
        left: 6px;
      }

      .dv-talk {
        padding: 14px;
      }

      .dv-actions button {
        font-size: 14px;
      }

      .dv-hero {
        transform: scale(.65);
        transform-origin: left bottom;
      }

      .dv-bottom {
        font-size: 9px;
      }
    }
  `;

  document.head.appendChild(style);

  /* WORLD ARCHIVE */

  const archive = document.createElement("div");
  archive.className = "dv-archive";

  archive.innerHTML = `
    <div class="dv-archive-tag">
      WORLD ARCHIVE / 002 — DIVINE WORLD
    </div>

    <h3>
      WHY DO WE IMAGINE JUDGMENT AFTER DEATH?
    </h3>

    <p>
      In ancient Egyptian accounts of the afterlife,
      the heart was weighed against the feather of
      Ma'at, associated with truth and order.
    </p>

    <p>
      This interactive pixel-art scene is a fictional interpretation
      of that idea: perhaps the wish for judgment
      reflects a hope that our choices matter,
      even when life ends.
    </p>

    <p>
      Some people imagine an afterlife as a place
      where justice is finally possible, where
      goodness is recognized and wrongdoing is answered.
    </p>

    <p class="dv-archive-question">
      IF YOUR HEART COULD SPEAK,
      WHAT WOULD IT SAY?
    </p>

    <button type="button" class="dv-return">
      ◀ RETURN TO MAP
    </button>
  `;

  story.appendChild(archive);

  archive.querySelector(".dv-return")
    .addEventListener("click", () => {
      document.getElementById("back-btn").click();
    });

  /* GAME SCREEN */

  const gameHTML = `
    <div class="dv-game">
      <div class="dv-stage">
        <canvas width="480" height="270"></canvas>
        <div class="dv-hero"></div>
        <div class="dv-status">
          WORLD 02 / THE JUDGMENT
        </div>
      </div>

      <div class="dv-talk">
        <div class="dv-speaker">
          GUARDIAN / THE SCALES
        </div>
        <div class="dv-line"></div>
        <div class="dv-actions"></div>
      </div>

      <div class="dv-bottom">
        <span>THE HALL OF JUDGMENT</span>
        <span>SOUL RECORD / 002</span>
      </div>
    </div>
  `;

  /* DRAW PIXEL SCENE */

  function draw() {
    const canvas = artwork.querySelector(
      ".dv-stage canvas"
    );

    if (!canvas) return;

    const c = canvas.getContext("2d");
    c.imageSmoothingEnabled = false;

    const b = (x, y, w, h, color) => {
      c.fillStyle = color;
      c.fillRect(x, y, w, h);
    };

    // Stone hall
    b(0, 0, 480, 270, "#16224C");
    b(0, 0, 480, 190, "#263B72");

    for (let y = 20; y < 192; y += 30) {
      for (let x = 0; x < 480; x += 50) {
        b(
          x + (y % 60 ? 12 : 0),
          y, 45, 25, "#2F497F"
        );
      }
    }

    // Columns
    for (const x of [45, 395]) {
      b(x, 32, 40, 178, "#121E43");
      b(x + 7, 38, 26, 162, "#526AA1");
      b(x - 7, 23, 54, 16, "#F9D65E");
      b(x - 7, 194, 54, 14, "#E6C37C");
    }

    // Hall decoration
    b(110, 20, 260, 17, "#142044");
    b(128, 28, 224, 8, "#F9D65E");

    // Pixel floor
    b(0, 203, 480, 67, "#182B5B");

    for (let x = 0; x < 480; x += 48) {
      for (let y = 208; y < 270; y += 25) {
        b(
          x + (y % 50 ? 20 : 0),
          y, 43, 20, "#304B81"
        );
      }
    }

    // Golden scales
    b(230, 91, 20, 118, "#F9D65E");
    b(213, 201, 54, 10, "#EAC56B");
    b(200, 211, 80, 10, "#AD7A52");
    b(233, 76, 14, 22, "#FFF0BD");

    const leftY = Math.round(150 + tilt * 24);
    const rightY = Math.round(150 - tilt * 24);

    c.strokeStyle = "#F9D65E";
    c.lineWidth = 8;
    c.beginPath();
    c.moveTo(150, leftY - 50);
    c.lineTo(240, 91);
    c.lineTo(330, rightY - 50);
    c.stroke();

    // Two trays
    for (const [x, y] of [
      [150, leftY],
      [330, rightY]
    ]) {
      b(x - 2, y - 48, 4, 38, "#F9D65E");
      b(x - 38, y - 10, 76, 6, "#F9D65E");
      b(x - 29, y - 4, 58, 5, "#C99B58");
    }

    // Pixel heart
    if (phase >= 1) {
      b(132, leftY - 30, 14, 12, "#ED7797");
      b(152, leftY - 30, 14, 12, "#ED7797");
      b(128, leftY - 20, 42, 10, "#ED7797");
      b(137, leftY - 10, 24, 8, "#ED7797");
      b(145, leftY - 2, 8, 5, "#ED7797");
    }

    // Pixel feather
    if (phase >= 2) {
      b(323, rightY - 38, 6, 31, "#FFF8CD");
      b(314, rightY - 34, 10, 6, "#FFFFFF");
      b(328, rightY - 32, 12, 6, "#FFFFFF");
      b(317, rightY - 23, 9, 6, "#FFFFFF");
      b(328, rightY - 20, 11, 6, "#FFFFFF");
    }
  }

  /* RPG DIALOGUE */

  function say(message, options) {
    const line = artwork.querySelector(".dv-line");
    const actions = artwork.querySelector(".dv-actions");

    if (!line || !actions) return;

    line.textContent = message;
    actions.innerHTML = "";

    for (const [label, action] of options) {
      const button = document.createElement("button");

      button.type = "button";
      button.textContent = label;
      button.addEventListener("click", action);

      actions.appendChild(button);
    }
  }

  /* START JUDGMENT */

  function reset() {
    clearInterval(timer);

    phase = 0;
    tilt = 0;

    story.classList.add("dv-locked");

    draw();

    say(
      "A heart remembers what a person has done. Place it upon the scale.",
      [
        [
          "▶ PLACE THE HEART",
          () => {
            phase = 1;
            draw();

            say(
              "Your heart is placed. Now add the feather of truth.",
              [
                [
                  "▶ PLACE THE FEATHER",
                  () => {
                    phase = 2;
                    draw();

                    say(
                      "The scales are ready. Will you acknowledge your past, or hide from it?",
                      [
                        [
                          "▶ ACKNOWLEDGE THE PAST",
                          () => weigh(true)
                        ],
                        [
                          "HIDE THE PAST",
                          () => weigh(false)
                        ]
                      ]
                    );
                  }
                ]
              ]
            );
          }
        ]
      ]
    );
  }

  /* WEIGHING ANIMATION */

  function weigh(truthful) {
    phase = 3;

    say("THE SCALES ARE MOVING...", []);

    let count = 0;

    clearInterval(timer);

    timer = setInterval(() => {
      count++;

      const destination = truthful ? 0 : 0.7;

      tilt =
        Math.sin(count * 0.68) *
        Math.max(0, 1 - count / 20) +
        destination * Math.min(1, count / 20);

      draw();

      if (count >= 20) {
        clearInterval(timer);

        tilt = truthful ? 0 : 0.7;
        draw();

        if (truthful) {
          story.classList.remove("dv-locked");

          say(
            "The scales become still. The passage opens. But can any judgment truly describe an entire life?",
            [
              [
                "▶ READ WORLD ARCHIVE",
                () => story.scrollIntoView({
                  behavior: "smooth",
                  block: "start"
                })
              ],
              ["↻ TRY ANOTHER CHOICE", reset],
              [
                "◀ BACK TO MAP",
                () => document.getElementById(
                  "back-btn"
                ).click()
              ]
            ]
          );
        } else {
          say(
            "The heart grows heavy. The passage remains closed. Will you face what you carried?",
            [
              ["↻ TRY THE JUDGMENT AGAIN", reset],
              [
                "◀ BACK TO MAP",
                () => document.getElementById(
                  "back-btn"
                ).click()
              ]
            ]
          );
        }
      }
    }, 90);
  }

  /* OPEN AND CLOSE WORLD 02 */

  function openDivine() {
    clearInterval(timer);

    artwork.innerHTML = gameHTML;
    artwork.classList.add("dv-active");

    if (dialogue) dialogue.style.display = "none";
    if (hint) hint.style.display = "none";

    story.classList.add("dv-mode", "dv-locked");

    reset();
  }

  function closeDivine() {
    clearInterval(timer);

    if (!artwork.classList.contains("dv-active")) {
      return;
    }

    artwork.innerHTML = originalArtwork;
    artwork.classList.remove("dv-active");

    if (dialogue) dialogue.style.display = "";
    if (hint) hint.style.display = "";

    story.classList.remove(
      "dv-mode",
      "dv-locked"
    );
  }

  document.querySelectorAll(
    "#world-map .map-hotspot"
  ).forEach(button => {
    button.addEventListener(
      "click",
      () => {
        if (button.dataset.world !== "divine") {
          closeDivine();
        }
      },
      true
    );

    if (button.dataset.world === "divine") {
      button.addEventListener("click", openDivine);
    }
  });

  document.getElementById("back-btn")
    .addEventListener("click", closeDivine);
})();

/* =====================================
   WORLD 03 — PARALLEL WORLD
   THREE TIMELINES
===================================== */

(() => {
  const art = document.querySelector(
    "#world-detail .world-artwork"
  );

  const log = document.querySelector(
    "#world-detail .world-story"
  );

  const oldDialogue = document.querySelector(
    "#world-detail .world-dialogue"
  );

  const oldHint = document.querySelector(
    "#world-detail .world-scroll-hint"
  );

  const back = document.getElementById("back-btn");

  if (!art || !log || !back) return;

  const originalArt = art.innerHTML;

  const worlds = [
    {
      name: "STAY",
      title: "THE LIFE THAT STAYED",
      tone: "#F9D65E",
      story:
        "You stayed in the town you knew. " +
        "The streets are familiar, but you still " +
        "wonder who you might have become elsewhere.",
      record:
        "A familiar home. A future you did not leave."
    },
    {
      name: "LEAVE",
      title: "THE LIFE THAT LEFT",
      tone: "#8DD6F0",
      story:
        "You boarded the train. A new city gave you " +
        "unfamiliar faces, small victories, and a " +
        "different kind of loneliness.",
      record:
        "A distant city. A future you chose to follow."
    },
    {
      name: "SPEAK",
      title: "THE LIFE THAT SPOKE",
      tone: "#F5A5B8",
      story:
        "This time, you said the words you once " +
        "swallowed. The answer was uncertain, but " +
        "the silence no longer belonged to you.",
      record:
        "An honest conversation. A future changed " +
        "by one sentence."
    }
  ];

  let seen = new Set();
  let active = false;

  /* GAME VISUAL STYLES */

  const style = document.createElement("style");

  style.textContent = `
    #world-detail .world-artwork.pl-on {
      display: block;
      aspect-ratio: auto;
      padding: 0;
      overflow: hidden;
      background: #101936;
      border: 5px solid #F9D65E;
      box-shadow: 8px 8px 0 #080E29;
    }

    .pl-game {
      background: #101936;
      text-align: left;
      color: #FFFFFF;
      font-family: inherit;
    }

    .pl-stage {
      position: relative;
      background: #14244E;
      overflow: hidden;
    }

    .pl-stage canvas {
      display: block;
      width: 100%;
      height: auto;
      image-rendering: pixelated;
    }

    .pl-status,
    .pl-count {
      position: absolute;
      top: 12px;
      padding: 6px 9px;
      border: 2px solid #F9D65E;
      background: #101936;
      color: #F9D65E;
      font-size: clamp(10px, 1.3vw, 15px);
    }

    .pl-status {
      left: 12px;
    }

    .pl-count {
      right: 12px;
    }

    .pl-hero {
      position: absolute;
      left: 45%;
      bottom: 5%;
      width: 80px;
      height: 80px;
      background:
        url("images/character-walk-ready.png")
        0 0 / 320px 320px no-repeat;
      image-rendering: pixelated;
      pointer-events: none;
    }

    .pl-stage.pl-compare .pl-hero {
      display: none;
    }

    .pl-doors {
      position: absolute;
      inset: 0;
      pointer-events: none;
    }

    .pl-door {
      pointer-events: auto;
      position: absolute;
      top: 27%;
      height: 57%;
      width: 22%;
      background: transparent;
      border: 0;
      color: white;
      font: inherit;
      font-size: clamp(10px, 1.3vw, 17px);
      cursor: pointer;
      display: flex;
      align-items: end;
      justify-content: center;
      padding: 0 0 5px;
    }

    .pl-door:nth-child(1) {
      left: 8%;
    }

    .pl-door:nth-child(2) {
      left: 39%;
    }

    .pl-door:nth-child(3) {
      left: 70%;
    }

    .pl-door span {
      display: block;
      background: #101936;
      border: 2px solid #F9D65E;
      padding: 5px 6px;
      white-space: nowrap;
    }

    .pl-door:hover,
    .pl-door:focus-visible {
      outline: 3px dashed #FFFFFF;
      outline-offset: 0;
    }

    .pl-door.visited span {
      background: #F9D65E;
      color: #15244E;
    }

    .pl-dialogue {
      border-top: 5px solid #F9D65E;
      background: #101936;
      padding: 18px 20px 22px;
    }

    .pl-speaker {
      color: #F9D65E;
      font-size: 14px;
      letter-spacing: 1px;
      margin: 0 0 9px;
    }

    .pl-line {
      font-size: clamp(16px, 2vw, 22px);
      line-height: 1.45;
      min-height: 65px;
      margin: 0 0 16px;
    }

    .pl-actions {
      display: flex;
      flex-wrap: wrap;
      gap: 10px;
    }

    .pl-actions button {
      font: inherit;
      font-size: clamp(13px, 1.6vw, 18px);
      border: 3px solid #FFFFFF;
      background: #F9D65E;
      color: #14244E;
      box-shadow: 4px 4px 0 #050A20;
      padding: 9px 14px;
      cursor: pointer;
    }

    .pl-actions button:hover {
      background: #F2A2AE;
    }

    .pl-foot {
      display: flex;
      justify-content: space-between;
      background: #263B72;
      color: #DCE7FF;
      padding: 8px 12px;
      gap: 10px;
      font-size: 12px;
    }

    #world-detail .world-story.pl-mode {
      display: block;
      padding: 55px 7%;
      background: #101936;
      border-top: 5px solid #F9D65E;
      scroll-margin-top: 75px;
    }

    #world-detail .world-story.pl-mode.pl-locked {
      display: none;
    }

    .world-story.pl-mode > .small-title,
    .world-story.pl-mode > h3,
    .world-story.pl-mode > p:not(.small-title) {
      display: none;
    }

    .pl-archive {
      display: none;
      max-width: 920px;
      margin: 0 auto;
      color: #E5EBFF;
      text-align: left;
      border: 4px solid #F9D65E;
      box-shadow: 7px 7px 0 #080E29;
      background: #1B2C59;
      padding: clamp(20px, 4vw, 44px);
    }

    .pl-mode .pl-archive {
      display: block;
    }

    .pl-archive .pl-tag {
      color: #F9D65E;
      letter-spacing: 2px;
      font-size: 13px;
    }

    .pl-archive h3 {
      color: #FFFFFF;
      font-size: clamp(30px, 5vw, 56px);
      line-height: 1.1;
      margin: 16px 0 26px;
    }

    .pl-archive p {
      font-size: clamp(16px, 1.8vw, 21px);
      line-height: 1.65;
      margin: 0 0 18px;
    }

    .pl-archive .pl-question {
      border-top: 3px dashed #7184BA;
      padding-top: 25px;
      color: #F9D65E;
    }

    .pl-archive button {
      font: inherit;
      border: 3px solid #FFFFFF;
      background: #F9D65E;
      color: #14244E;
      padding: 10px 15px;
      cursor: pointer;
    }

    @media (max-width: 650px) {
      .pl-status,
      .pl-count {
        top: 5px;
        padding: 4px;
        font-size: 9px;
      }

      .pl-status { left: 5px; }
      .pl-count { right: 5px; }

      .pl-hero {
        transform: scale(.6);
        transform-origin: bottom left;
      }

      .pl-dialogue {
        padding: 13px;
      }

      .pl-foot {
        font-size: 9px;
      }

      .pl-door span {
        font-size: 10px;
        padding: 3px;
      }
    }
  `;

  document.head.appendChild(style);

  /* WORLD ARCHIVE */

  const archive = document.createElement("div");
  archive.className = "pl-archive";

  archive.innerHTML = `
    <p class="pl-tag">
      WORLD ARCHIVE / 003 — PARALLEL WORLD
    </p>

    <h3>WHY DO WE IMAGINE ANOTHER LIFE?</h3>

    <p>
      Every choice closes off other possibilities.
      A different answer, a different departure,
      or one sentence spoken aloud might have
      changed the story.
    </p>

    <p>
      Parallel worlds let us imagine that the roads
      not taken still exist somewhere. They offer
      a way to explore regret, curiosity, and the
      lives we cannot live at once.
    </p>

    <p>
      Here, the three timelines are fictional
      possibilities rather than proof that
      alternate lives exist after death.
    </p>

    <p class="pl-question">
      IF EVERY OTHER VERSION OF YOU IS REAL,
      WHICH LIFE IS YOURS?
    </p>

    <button type="button">◀ RETURN TO MAP</button>
  `;

  log.appendChild(archive);

  archive.querySelector("button")
    .addEventListener("click", () => back.click());

  /* GAME SCREEN */

  const gameHTML = `
    <div class="pl-game">
      <div class="pl-stage">
        <canvas width="480" height="270"></canvas>
        <div class="pl-hero"></div>

        <div class="pl-status">
          WORLD 03 / CROSSROADS
        </div>

        <div class="pl-count">
          TIMELINES 0 / 3
        </div>

        <div class="pl-doors">
          <button class="pl-door"
                  type="button" data-i="0">
            <span>A / STAY</span>
          </button>

          <button class="pl-door"
                  type="button" data-i="1">
            <span>B / LEAVE</span>
          </button>

          <button class="pl-door"
                  type="button" data-i="2">
            <span>C / SPEAK</span>
          </button>
        </div>
      </div>

      <div class="pl-dialogue">
        <p class="pl-speaker">
          SYSTEM / PARALLEL GATE
        </p>
        <p class="pl-line"></p>
        <div class="pl-actions"></div>
      </div>

      <div class="pl-foot">
        <span>THREE DOORS / THREE POSSIBILITIES</span>
        <span>SOUL RECORD / 003</span>
      </div>
    </div>
  `;

  /* DRAW PIXEL SCENES */

  function render(scene = "hub", selected = 0) {
    const canvas = art.querySelector(
      ".pl-stage canvas"
    );

    if (!canvas) return;

    const c = canvas.getContext("2d");
    c.imageSmoothingEnabled = false;

    const b = (x, y, w, h, color) => {
      c.fillStyle = color;
      c.fillRect(x, y, w, h);
    };

    b(0, 0, 480, 270, "#15244D");

    b(
      0, 0, 480, 198,
      scene === "hub"
        ? "#2B427B"
        : worlds[selected].tone
    );

    // Background pixel pattern

    for (let y = 18; y < 190; y += 24) {
      for (let x = 0; x < 480; x += 44) {
        b(
          x + (y % 48 ? 11 : 0),
          y, 39, 19,
          scene === "hub" ? "#344E86" : "#E7E9E6"
        );
      }
    }

    // Floor

    b(0, 201, 480, 69, "#182A58");

    for (let y = 207; y < 270; y += 19) {
      for (let x = 0; x < 480; x += 40) {
        b(
          x + (y % 38 ? 15 : 0),
          y, 36, 15, "#354D82"
        );
      }
    }

    if (scene === "hub") {

      // Three pixel portals

      [43, 192, 341].forEach((x, i) => {
        b(x - 7, 57, 106, 158, "#101936");
        b(x, 63, 92, 149, "#7286B8");
        b(x + 9, 70, 74, 142, "#1B2B5D");
        b(x + 16, 79, 60, 132, worlds[i].tone);
        b(x + 22, 85, 48, 126, "#1E3266");
        b(x + 26, 90, 40, 121, worlds[i].tone);
        b(x + 39, 100, 14, 93, "#F9F5E6");
        b(x - 13, 53, 118, 12, "#F9D65E");
        b(x + 27, 45, 38, 10, "#F6E3B6");
      });

      b(213, 232, 54, 7, "#F9D65E");

    } else if (scene === "compare") {

      // Three timelines side by side

      worlds.forEach((w, i) => {
        const x = i * 160;

        b(x + 5, 24, 150, 169, w.tone);
        b(x + 14, 33, 132, 152, "#263B72");
        b(x + 28, 48, 104, 126, w.tone);

        if (i === 0) {
          // Home
          b(x + 45, 104, 65, 66, "#304A83");
          b(x + 36, 96, 83, 10, "#182850");
          b(x + 57, 122, 17, 48, "#F9D65E");
        }

        if (i === 1) {
          // City
          for (let j = 0; j < 3; j++) {
            b(
              x + 34 + j * 29,
              98 - j * 15,
              24, 76 + j * 15,
              "#304A83"
            );

            b(
              x + 40 + j * 29,
              116, 7, 10,
              "#FFF5CE"
            );
          }
        }

        if (i === 2) {
          // Conversation
          b(x + 40, 105, 22, 70, "#304A83");
          b(x + 91, 105, 22, 70, "#304A83");
          b(x + 52, 85, 49, 13, "#FFF5CE");
        }

        b(x + 14, 194, 132, 9, "#F9D65E");
      });

    } else {

      // A separate world scene

      if (selected === 0) {
        b(170, 84, 145, 109, "#344F87");
        b(156, 77, 173, 17, "#14234D");
        b(197, 125, 35, 68, "#F9D65E");
        b(250, 115, 34, 32, "#A9DCE9");
        b(257, 124, 20, 16, "#18284F");
      }

      if (selected === 1) {
        [130, 184, 240, 299].forEach((x, i) => {
          b(
            x, 74 + i * 8,
            42, 127 - i * 8,
            "#304B83"
          );

          b(
            x + 11, 96 + i * 8,
            9, 15,
            "#FFE6AB"
          );
        });

        b(115, 186, 260, 20, "#E8BB6A");
        b(150, 191, 28, 8, "#19284C");
      }

      if (selected === 2) {
        b(171, 104, 38, 83, "#304C85");
        b(181, 88, 20, 23, "#F5A5B8");
        b(270, 104, 38, 83, "#304C85");
        b(280, 88, 20, 23, "#F5A5B8");
        b(222, 78, 40, 20, "#FDF3DC");
        b(231, 98, 9, 10, "#FDF3DC");
      }
    }
  }

  /* RPG DIALOGUE SYSTEM */

  function say(speaker, line, choices = []) {
    const name = art.querySelector(".pl-speaker");
    const text = art.querySelector(".pl-line");
    const buttons = art.querySelector(".pl-actions");

    if (!name || !text || !buttons) return;

    name.textContent = speaker;
    text.textContent = line;
    buttons.innerHTML = "";

    choices.forEach(([label, fn]) => {
      const el = document.createElement("button");
      el.type = "button";
      el.textContent = label;
      el.addEventListener("click", fn);
      buttons.appendChild(el);
    });
  }

  /* THREE DOORS */

  function hub() {
    render("hub");

    const stage = art.querySelector(".pl-stage");
    if (!stage) return;

    stage.classList.remove("pl-compare");

    stage.querySelector(".pl-doors").style.display =
      "block";

    stage.querySelector(".pl-status").textContent =
      "WORLD 03 / CROSSROADS";

    stage.querySelector(".pl-count").textContent =
      `TIMELINES ${seen.size} / 3`;

    stage.querySelectorAll(".pl-door").forEach(b => {
      b.classList.toggle(
        "visited",
        seen.has(Number(b.dataset.i))
      );
    });

    const actions = seen.size === 3
      ? [["▶ COMPARE THREE LIVES", compare]]
      : [];

    say(
      "GATEKEEPER / THE CROSSROADS",
      "One life ended. Three other possibilities " +
      "remain. Choose a door, read its story, " +
      "and save its timeline.",
      actions
    );
  }

  /* ENTER A TIMELINE */

  function enter(i) {
    const w = worlds[i];
    const stage = art.querySelector(".pl-stage");

    stage.querySelector(".pl-doors").style.display =
      "none";

    stage.querySelector(".pl-status").textContent =
      `TIMELINE ${i + 1} / ${w.name}`;

    render("timeline", i);

    say(
      "MEMORY FILE / " + w.title,
      w.story,
      [
        [
          "▶ SAVE THIS TIMELINE",
          () => {
            seen.add(i);

            stage.querySelector(
              ".pl-count"
            ).textContent =
              `TIMELINES ${seen.size} / 3`;

            say(
              "ARCHIVE / SAVED",
              w.record,
              [
                ["◀ RETURN TO THE DOORS", hub]
              ]
            );
          }
        ],
        ["◀ BACK TO THE DOORS", hub]
      ]
    );
  }

  /* COMPARE ALL THREE LIVES */

  function compare() {
    const stage = art.querySelector(".pl-stage");

    stage.classList.add("pl-compare");

    stage.querySelector(".pl-doors").style.display =
      "none";

    stage.querySelector(".pl-status").textContent =
      "TIMELINE COMPARISON";

    render("compare");

    log.classList.remove("pl-locked");

    say(
      "SYSTEM / ALL THREE LIVES FOUND",
      "Each version of you lived differently. " +
      "No single choice can show what every other " +
      "life would have become.",
      [
        [
          "▶ READ WORLD ARCHIVE",
          () => log.scrollIntoView({
            behavior: "smooth",
            block: "start"
          })
        ],
        ["↻ EXPLORE AGAIN", hub],
        ["◀ BACK TO MAP", () => back.click()]
      ]
    );
  }

  /* OPEN AND CLOSE WORLD 03 */

  function close() {
    if (!active) return;

    active = false;

    art.innerHTML = originalArt;
    art.classList.remove("pl-on");

    log.classList.remove("pl-mode", "pl-locked");

    if (oldDialogue) {
      oldDialogue.style.display = "";
    }

    if (oldHint) {
      oldHint.style.display = "";
    }
  }

  function open() {
    close();

    active = true;
    seen = new Set();

    art.innerHTML = gameHTML;
    art.classList.add("pl-on");

    log.classList.add("pl-mode", "pl-locked");

    if (oldDialogue) {
      oldDialogue.style.display = "none";
    }

    if (oldHint) {
      oldHint.style.display = "none";
    }

    art.querySelectorAll(".pl-door").forEach(btn => {
      btn.addEventListener("click", () => {
        enter(Number(btn.dataset.i));
      });
    });

    hub();
  }

  document.querySelectorAll(
    "#world-map .map-hotspot"
  ).forEach(btn => {
    if (btn.dataset.world === "parallel") {
      btn.addEventListener("click", open);
    } else {
      btn.addEventListener("click", close, true);
    }
  });

  back.addEventListener("click", close);
})();

/* ==================================
   WORLD 03 — CHARACTER MOVEMENT
   ================================== */

(() => {
  const artwork = document.querySelector(
    "#world-detail .world-artwork"
  );

  if (!artwork) return;

  const style = document.createElement("style");

  style.textContent = `
    /* Four-direction pixel character */

    .pl-stage .pl-hero {
      left: 50%;
      bottom: 5%;
      transform: translateX(-50%);
      background-position: 0 0;
      animation: none;
      z-index: 5;
      pointer-events: none;
    }

    .pl-stage .pl-hero.pl-walking {
      animation:
        pl-walk-frames .5s steps(4) infinite;
    }

    @keyframes pl-walk-frames {
      from {
        background-position-x: 0;
      }

      to {
        background-position-x: -320px;
      }
    }

    /* Interaction hint */

    .pl-interaction-hint {
      position: absolute;
      top: 14%;
      left: 50%;
      transform: translateX(-50%);
      z-index: 8;

      background: #101936;
      border: 2px solid #F9D65E;
      color: #F9D65E;

      padding: 7px 12px;
      font-size: clamp(10px, 1.5vw, 16px);
      white-space: nowrap;
      pointer-events: none;
    }

    /* Highlight the nearby portal */

    .pl-door.pl-near {
      outline: 3px dashed #FFFFFF;
      outline-offset: -3px;
    }

    @media (max-width: 650px) {
      .pl-stage .pl-hero {
        transform:
          translateX(-50%) scale(.65);
        transform-origin: center bottom;
      }

      .pl-interaction-hint {
        padding: 4px 7px;
        font-size: 9px;
      }
    }
  `;

  document.head.appendChild(style);

  let stage = null;
  let character = null;
  let hint = null;

  let x = 50;
  let y = 5;

  const pressed = new Set();

  let frameId = null;
  let lastTime = 0;

  const movementKeys = [
    "w", "a", "s", "d",
    "arrowup", "arrowdown",
    "arrowleft", "arrowright"
  ];

  const doorCenters = [19, 50, 81];

  // Check whether WORLD 03 is currently open

  function isPlaying() {
    return (
      stage &&
      stage.isConnected &&
      character &&
      !document
        .getElementById("world-detail")
        .classList.contains("hidden") &&
      !stage.classList.contains("pl-compare")
    );
  }

  // Find nearby portal

  function getNearbyDoor() {
    if (!stage) return null;

    const doors = stage.querySelector(".pl-doors");

    if (!doors || doors.style.display === "none") {
      return null;
    }

    if (y < 12 || y > 42) return null;

    for (let i = 0; i < 3; i++) {
      if (Math.abs(x - doorCenters[i]) < 12) {
        return doors.querySelector(
          `.pl-door[data-i="${i}"]`
        );
      }
    }

    return null;
  }

  // Update pixel character and portal hint

  function updateScene() {
    if (!isPlaying()) return;

    character.style.left = x + "%";
    character.style.bottom = y + "%";

    const nearby = getNearbyDoor();

    stage.querySelectorAll(".pl-door")
      .forEach(door => {
        door.classList.toggle(
          "pl-near",
          door === nearby
        );
      });

    if (hint) {
      hint.textContent = nearby
        ? "▶ PRESS E TO ENTER"
        : "WASD / ARROWS — MOVE";
    }
  }

  // Set up movement when WORLD 03 opens

  function setupCharacter() {
    const nextStage = artwork.querySelector(
      ".pl-stage"
    );

    if (nextStage === stage) return;

    pressed.clear();

    if (frameId !== null) {
      cancelAnimationFrame(frameId);
      frameId = null;
    }

    lastTime = 0;
    stage = nextStage;

    if (!stage) {
      character = null;
      hint = null;
      return;
    }

    character = stage.querySelector(".pl-hero");

    x = 50;
    y = 5;

    hint = document.createElement("div");
    hint.className = "pl-interaction-hint";

    stage.appendChild(hint);

    updateScene();
  }

  // Detect opening and closing WORLD 03

  const observer = new MutationObserver(
    setupCharacter
  );

  observer.observe(artwork, {
    childList: true
  });

  setupCharacter();

  // Smooth walking movement

  function animate(time) {
    frameId = null;

    if (!isPlaying() || pressed.size === 0) {
      character?.classList.remove("pl-walking");
      lastTime = 0;
      return;
    }

    const delta = lastTime
      ? Math.min(time - lastTime, 40)
      : 16;

    lastTime = time;

    let dx = 0;
    let dy = 0;

    if (pressed.has("a") ||
        pressed.has("arrowleft")) dx--;

    if (pressed.has("d") ||
        pressed.has("arrowright")) dx++;

    if (pressed.has("w") ||
        pressed.has("arrowup")) dy++;

    if (pressed.has("s") ||
        pressed.has("arrowdown")) dy--;

    if (dx !== 0 || dy !== 0) {

      // Keep diagonal movement at normal speed
      const length = Math.hypot(dx, dy);

      dx /= length;
      dy /= length;

      x += dx * delta * 0.033;
      y += dy * delta * 0.055;

      x = Math.max(7, Math.min(93, x));
      y = Math.max(5, Math.min(48, y));

      // Sprite sheet direction:
      // Right, Down, Left, Up

      let spriteRow = 0;

      if (Math.abs(dx) >= Math.abs(dy)) {
        spriteRow = dx >= 0 ? 0 : -160;
      } else {
        spriteRow = dy > 0 ? -240 : -80;
      }

      character.style.backgroundPositionY =
        spriteRow + "px";

      character.classList.add("pl-walking");

      updateScene();

    } else {
      character.classList.remove("pl-walking");
    }

    frameId = requestAnimationFrame(animate);
  }

  // Keyboard controls

  window.addEventListener("keydown", event => {
    if (!isPlaying()) return;

    const key = event.key.toLowerCase();

    // E enters a nearby portal

    if (key === "e") {
      const nearby = getNearbyDoor();

      if (nearby) {
        event.preventDefault();

        pressed.clear();
        character.classList.remove("pl-walking");

        nearby.click();
        updateScene();
      }

      return;
    }

    if (!movementKeys.includes(key)) return;

    event.preventDefault();
    pressed.add(key);

    if (frameId === null) {
      frameId = requestAnimationFrame(animate);
    }
  });

  // Stop walking when keys are released

  window.addEventListener("keyup", event => {
    const key = event.key.toLowerCase();

    if (!movementKeys.includes(key)) return;

    pressed.delete(key);

    if (pressed.size === 0 && character) {
      character.classList.remove("pl-walking");
    }
  });

  // Prevent stuck movement after changing windows

  window.addEventListener("blur", () => {
    pressed.clear();

    if (character) {
      character.classList.remove("pl-walking");
    }
  });
})();

/* ==========================================
   WORLD 04 — REINCARNATION
   PIXEL WHEEL OF LIFE
========================================== */

(() => {
  const art = document.querySelector(
    "#world-detail .world-artwork"
  );
  const log = document.querySelector(
    "#world-detail .world-story"
  );
  const dialogue = document.querySelector(
    "#world-detail .world-dialogue"
  );
  const hint = document.querySelector(
    "#world-detail .world-scroll-hint"
  );
  const back = document.getElementById("back-btn");

  if (!art || !log || !back) return;

  const originalArt = art.innerHTML;

  const lives = [
    {
      name: "CAT",
      color: "#8DC9E6",
      line: "You awaken as a cat.",
      story:
        "Morning sunlight covers a windowsill. " +
        "You spend your day following warmth, " +
        "listening to rain, and finding a place to rest.",
      thought:
        "A small life can still contain an entire world.",
      pixels: [
        "11000011",
        "11100111",
        "11111111",
        "11211211",
        "11111111",
        "11122111",
        "01111110",
        "00111100"
      ]
    },
    {
      name: "BIRD",
      color: "#F2A2AE",
      line: "You awaken as a bird.",
      story:
        "The ground looks very far away. " +
        "You cross the morning sky, following a wind " +
        "that does not ask where you came from.",
      thought:
        "Freedom feels different when the sky is your home.",
      pixels: [
        "00011000",
        "00111100",
        "01111110",
        "11122111",
        "01111110",
        "00111100",
        "01100110",
        "11000011"
      ]
    },
    {
      name: "FISH",
      color: "#F9D65E",
      line: "You awaken as a fish.",
      story:
        "Above you, the surface shimmers. " +
        "You move through a quiet blue world, " +
        "following currents you cannot see.",
      thought:
        "Another life may experience the world in ways we never could.",
      pixels: [
        "00000000",
        "00111100",
        "01111110",
        "11112111",
        "11111111",
        "01111110",
        "00111100",
        "00000000"
      ]
    },
    {
      name: "TREE",
      color: "#A5D8B2",
      line: "You awaken as a tree.",
      story:
        "You cannot walk anywhere. " +
        "But seasons pass through your branches, " +
        "and countless lives come and go beneath you.",
      thought:
        "Perhaps living does not always mean moving forward.",
      pixels: [
        "00111100",
        "01111110",
        "11111111",
        "11111111",
        "01111110",
        "00122100",
        "00022000",
        "00022000"
      ]
    }
  ];

  let active = false;
  let selected = null;
  let rotation = -Math.PI * 0.75;
  let spinFrame = null;
  let spinning = false;

  /* STYLES */

  const style = document.createElement("style");

  style.textContent = `
    #world-detail .world-artwork.rc-active {
      display: block;
      aspect-ratio: auto;
      padding: 0;
      overflow: hidden;
      background: #101936;
      border: 5px solid #F9D65E;
      box-shadow: 8px 8px 0 #080E29;
    }

    .rc-game {
      color: white;
      text-align: left;
      background: #101936;
      font-family: inherit;
    }

    .rc-stage {
      position: relative;
      overflow: hidden;
      background: #233763;
    }

    .rc-stage canvas {
      width: 100%;
      height: auto;
      display: block;
      image-rendering: pixelated;
    }

    .rc-status {
      position: absolute;
      top: 9px;
      left: 9px;
      background: #101936;
      border: 2px solid #F9D65E;
      color: #F9D65E;
      padding: 5px 8px;
      font-size: clamp(10px, 1.4vw, 15px);
    }

    .rc-hero {
      position: absolute;
      left: 77%;
      bottom: 2%;
      width: 80px;
      height: 80px;
      background:
        url("images/character-walk-ready.png")
        0 -80px / 320px 320px no-repeat;
      image-rendering: pixelated;
      pointer-events: none;
      transform-origin: bottom center;
      animation: rc-idle .9s steps(2) infinite;
    }

    @keyframes rc-idle {
      0%, 100% { transform: translateY(0); }
      50% { transform: translateY(-4px); }
    }

    .rc-stage.rc-spinning .rc-hero {
      animation: rc-excited .25s steps(2) infinite;
    }

    @keyframes rc-excited {
      0%, 100% { transform: translateY(0); }
      50% { transform: translateY(-9px); }
    }

    .rc-dialogue {
      border-top: 5px solid #F9D65E;
      background: #101936;
      padding: 18px 20px 22px;
    }

    .rc-speaker {
      margin: 0 0 10px;
      color: #F9D65E;
      font-size: 14px;
      letter-spacing: 1px;
    }

    .rc-line {
      min-height: 65px;
      margin: 0 0 18px;
      font-size: clamp(17px, 2vw, 23px);
      line-height: 1.5;
    }

    .rc-actions {
      display: flex;
      flex-wrap: wrap;
      gap: 11px;
    }

    .rc-actions button {
      font: inherit;
      font-size: clamp(14px, 1.8vw, 19px);
      background: #F9D65E;
      color: #172348;
      border: 3px solid #FFFFFF;
      box-shadow: 4px 4px 0 #050A20;
      padding: 11px 16px;
      cursor: pointer;
    }

    .rc-actions button:hover,
    .rc-actions button:focus-visible {
      background: #F2A2AE;
    }

    .rc-foot {
      display: flex;
      justify-content: space-between;
      gap: 10px;
      padding: 9px 13px;
      background: #263B72;
      font-size: 12px;
      color: #DCE7FF;
    }

    #world-detail .world-story.rc-mode {
      display: block;
      background: #101936;
      border-top: 5px solid #F9D65E;
      padding: 55px 7%;
      scroll-margin-top: 75px;
    }

    #world-detail .world-story.rc-mode.rc-locked {
      display: none;
    }

    .world-story.rc-mode > .small-title,
    .world-story.rc-mode > h3,
    .world-story.rc-mode > p:not(.small-title) {
      display: none;
    }

    .rc-archive {
      display: none;
      max-width: 940px;
      margin: auto;
      text-align: left;
      border: 4px solid #F9D65E;
      box-shadow: 7px 7px 0 #080E29;
      background: #1B2C59;
      padding: clamp(22px, 4vw, 44px);
      color: #E5EBFF;
    }

    .rc-mode .rc-archive {
      display: block;
    }

    .rc-archive-tag {
      color: #F9D65E;
      letter-spacing: 2px;
      font-size: 13px;
    }

    .rc-archive h3 {
      color: white;
      font-size: clamp(30px, 5vw, 55px);
      line-height: 1.1;
      margin: 16px 0 28px;
    }

    .rc-archive p {
      font-size: clamp(16px, 1.8vw, 21px);
      line-height: 1.65;
      margin: 0 0 20px;
    }

    .rc-archive .rc-question {
      color: #F9D65E;
      padding-top: 25px;
      border-top: 3px dashed #7184BA;
    }

    .rc-archive button {
      background: #F9D65E;
      border: 3px solid #FFFFFF;
      color: #172348;
      font: inherit;
      padding: 11px 16px;
      cursor: pointer;
    }

    @media (max-width: 650px) {
      .rc-hero {
        transform: scale(.65);
        left: 75%;
        bottom: -3%;
        animation: none;
      }

      .rc-dialogue {
        padding: 13px;
      }

      .rc-foot {
        font-size: 9px;
      }
    }
  `;

  document.head.appendChild(style);

  /* WORLD ARCHIVE */

  const archive = document.createElement("div");
  archive.className = "rc-archive";

  archive.innerHTML = `
    <p class="rc-archive-tag">
      WORLD ARCHIVE / 004 — REINCARNATION
    </p>

    <h3>WHY DO WE IMAGINE LIFE AS A CYCLE?</h3>

    <p>
      In several religious and philosophical
      traditions, existence is understood as
      a continuing cycle of birth, death,
      and rebirth.
    </p>

    <p>
      The meanings and rules of reincarnation
      differ between traditions. This imaginary
      wheel is a playful interpretation, rather
      than a representation of a specific belief.
    </p>

    <p>
      Imagining another life may change how
      we understand our present one.
      If existence continues in a different form,
      perhaps human life is not the only way
      to experience the world.
    </p>

    <p>
      And if every form of life has its own
      experiences, what makes one life
      more meaningful than another?
    </p>

    <p class="rc-question">
      IF YOUR NEXT LIFE WERE NOT HUMAN,
      WOULD YOU STILL BE YOU?
    </p>

    <button type="button" class="rc-return">
      ◀ RETURN TO MAP
    </button>
  `;

  log.appendChild(archive);

  archive.querySelector(".rc-return")
    .addEventListener("click", () => back.click());

  /* GAME HTML */

  const gameHTML = `
    <div class="rc-game">
      <div class="rc-stage">
        <canvas width="400" height="240"></canvas>
        <div class="rc-hero"></div>
        <div class="rc-status">
          WORLD 04 / CYCLE OF LIFE
        </div>
      </div>

      <div class="rc-dialogue">
        <p class="rc-speaker">
          SYSTEM / THE WHEEL
        </p>
        <p class="rc-line"></p>
        <div class="rc-actions"></div>
      </div>

      <div class="rc-foot">
        <span>ONE SOUL / MANY FORMS</span>
        <span>SOUL RECORD / 004</span>
      </div>
    </div>
  `;

  /* DRAW PIXEL ART */

  function draw() {
    const canvas = art.querySelector(
      ".rc-stage canvas"
    );

    if (!canvas) return;

    const c = canvas.getContext("2d");
    c.imageSmoothingEnabled = false;

    const b = (x, y, w, h, color) => {
      c.fillStyle = color;
      c.fillRect(x, y, w, h);
    };

    // Arcade room
    b(0, 0, 400, 240, "#263C72");

    for (let y = 20; y < 172; y += 24) {
      for (let x = 0; x < 400; x += 42) {
        b(
          x + (y % 48 ? 12 : 0),
          y, 37, 20, "#324B84"
        );
      }
    }

    // Columns
    [8, 376].forEach(x => {
      b(x, 34, 16, 150, "#14244D");
      b(x + 3, 42, 10, 132, "#667CB2");
      b(x - 4, 26, 24, 12, "#F9D65E");
    });

    // Floor
    b(0, 184, 400, 56, "#172852");

    for (let x = 0; x < 400; x += 29) {
      b(x, 196, 25, 17, "#344C80");
      b(x + 12, 216, 25, 18, "#29406E");
    }

    // Wheel support
    b(125, 172, 24, 28, "#F9D65E");
    b(104, 195, 66, 10, "#C89A59");

    // Outer wheel
    c.fillStyle = "#101936";
    c.beginPath();
    c.arc(137, 109, 81, 0, Math.PI * 2);
    c.fill();

    // Four rotating life sectors
    const step = Math.PI / 2;

    lives.forEach((life, i) => {
      const a = rotation + i * step;

      c.fillStyle = life.color;
      c.beginPath();
      c.moveTo(137, 109);
      c.arc(137, 109, 72, a, a + step);
      c.closePath();
      c.fill();

      const mid = a + step / 2;
      const tx = 137 + Math.cos(mid) * 45;
      const ty = 109 + Math.sin(mid) * 45;

      c.font = "bold 11px monospace";
      c.textAlign = "center";
      c.textBaseline = "middle";
      c.fillStyle = "#172348";
      c.fillText(life.name, tx, ty);
    });

    // Wheel border
    c.strokeStyle = "#F9D65E";
    c.lineWidth = 7;
    c.beginPath();
    c.arc(137, 109, 76, 0, Math.PI * 2);
    c.stroke();

    // Center
    b(128, 100, 18, 18, "#172348");
    b(132, 104, 10, 10, "#FFF2C5");

    // Fixed golden pointer
    b(132, 17, 10, 12, "#F9D65E");
    b(128, 29, 18, 6, "#F9D65E");
    b(132, 35, 10, 6, "#F9D65E");

    // Information panel
    b(248, 46, 138, 123, "#101936");
    b(251, 49, 132, 117, "#1C305E");
    b(257, 55, 120, 4, "#F9D65E");

    c.font = "bold 12px monospace";
    c.fillStyle = "#F9D65E";
    c.fillText("NEXT LIFE", 317, 76);

    if (selected === null) {
      c.font = "bold 20px monospace";
      c.fillStyle = "#FFFFFF";
      c.fillText("????", 317, 112);

      c.font = "10px monospace";
      c.fillStyle = "#BCD0F1";
      c.fillText("AWAITING", 317, 143);
    } else {
      const life = lives[selected];

      // Pixel creature icon
      const size = 6;
      const startX = 293;
      const startY = 89;

      life.pixels.forEach((row, y) => {
        [...row].forEach((pixel, x) => {
          if (pixel === "0") return;

          b(
            startX + x * size,
            startY + y * size,
            size,
            size,
            pixel === "2"
              ? "#172348"
              : life.color
          );
        });
      });

      c.font = "bold 12px monospace";
      c.fillStyle = "#FFFFFF";
      c.fillText(life.name, 317, 153);
    }

    // Lever
    b(213, 154, 12, 40, "#F9D65E");
    b(208, 145, 22, 16, "#F2A2AE");
    b(203, 193, 32, 10, "#101936");
  }

  /* RPG DIALOGUE */

  function say(speaker, message, choices = []) {
    const name = art.querySelector(".rc-speaker");
    const line = art.querySelector(".rc-line");
    const actions = art.querySelector(".rc-actions");

    if (!name || !line || !actions) return;

    name.textContent = speaker;
    line.textContent = message;
    actions.innerHTML = "";

    choices.forEach(([label, action]) => {
      const button = document.createElement("button");
      button.type = "button";
      button.textContent = label;

      button.addEventListener("click", action);
      actions.appendChild(button);
    });
  }

  /* START A NEW CYCLE */

  function reset() {
    if (spinFrame !== null) {
      cancelAnimationFrame(spinFrame);
      spinFrame = null;
    }

    spinning = false;
    selected = null;
    rotation = -Math.PI * 0.75;

    log.classList.add("rc-locked");

    art.querySelector(".rc-stage")
      ?.classList.remove("rc-spinning");

    draw();

    say(
      "GUARDIAN / WHEEL OF LIFE",
      "One life has ended. The cycle continues. " +
      "What form will your soul take next?",
      [
        ["▶ SPIN THE WHEEL", spin],
        ["◀ BACK TO MAP", () => back.click()]
      ]
    );
  }

  /* SPINNING WHEEL ANIMATION */

  function spin() {
    if (spinning) return;

    spinning = true;
    selected = null;

    log.classList.add("rc-locked");

    art.querySelector(".rc-stage")
      ?.classList.add("rc-spinning");

    say(
      "SYSTEM / REINCARNATING",
      "THE WHEEL IS TURNING...",
      []
    );

    const result = Math.floor(
      Math.random() * lives.length
    );

    const step = Math.PI / 2;
    const target =
      -Math.PI / 2 - (result + 0.5) * step;

    const turns =
      Math.ceil(
        (rotation - target) / (Math.PI * 2)
      ) + 5;

    const startAngle = rotation;
    const endAngle =
      target + turns * Math.PI * 2;

    const duration = 2300;
    let startTime = null;

    function animate(time) {
      if (!active) return;

      if (startTime === null) startTime = time;

      const t = Math.min(
        (time - startTime) / duration,
        1
      );

      const eased = 1 - Math.pow(1 - t, 3);

      rotation =
        startAngle +
        (endAngle - startAngle) * eased;

      draw();

      if (t < 1) {
        spinFrame = requestAnimationFrame(animate);
      } else {
        spinFrame = null;
        spinning = false;
        selected = result;

        art.querySelector(".rc-stage")
          ?.classList.remove("rc-spinning");

        draw();
        showResult();
      }
    }

    spinFrame = requestAnimationFrame(animate);
  }

  /* NEW LIFE RESULT */

  function showResult() {
    if (selected === null) return;

    const life = lives[selected];

    say(
      "SYSTEM / NEW LIFE DETECTED",
      life.line +
      " Your previous body is gone. " +
      "A different world now awaits you.",
      [
        ["▶ LIVE ONE DAY", experienceLife],
        ["↻ SPIN AGAIN", reset]
      ]
    );
  }

  /* EXPERIENCE ONE DAY */

  function experienceLife() {
    if (selected === null) return;

    const life = lives[selected];

    log.classList.remove("rc-locked");

    say(
      "LIFE RECORD / " + life.name,
      life.story + " " + life.thought,
      [
        [
          "▶ READ WORLD ARCHIVE",
          () => log.scrollIntoView({
            behavior: "smooth",
            block: "start"
          })
        ],
        ["↻ BEGIN ANOTHER LIFE", reset],
        ["◀ BACK TO MAP", () => back.click()]
      ]
    );
  }

  /* OPEN / CLOSE WORLD */

  function closeWorld() {
    if (!active) return;

    active = false;

    if (spinFrame !== null) {
      cancelAnimationFrame(spinFrame);
      spinFrame = null;
    }

    art.innerHTML = originalArt;
    art.classList.remove("rc-active");

    log.classList.remove(
      "rc-mode",
      "rc-locked"
    );

    if (dialogue) dialogue.style.display = "";
    if (hint) hint.style.display = "";
  }

  function openWorld() {
    closeWorld();

    active = true;

    art.innerHTML = gameHTML;
    art.classList.add("rc-active");

    log.classList.add("rc-mode", "rc-locked");

    if (dialogue) dialogue.style.display = "none";
    if (hint) hint.style.display = "none";

    reset();
  }

  document.querySelectorAll(
    "#world-map .map-hotspot"
  ).forEach(button => {
    if (button.dataset.world === "reincarnation") {
      button.addEventListener("click", openWorld);
    } else {
      button.addEventListener(
        "click",
        closeWorld,
        true
      );
    }
  });

  back.addEventListener("click", closeWorld);
})();

/* =========================================
   WORLD 05 — NOTHINGNESS
   THE DISAPPEARING PIXEL WORLD
========================================= */

(() => {
  const art = document.querySelector(
    "#world-detail .world-artwork"
  );
  const log = document.querySelector(
    "#world-detail .world-story"
  );
  const oldDialogue = document.querySelector(
    "#world-detail .world-dialogue"
  );
  const oldHint = document.querySelector(
    "#world-detail .world-scroll-hint"
  );
  const back = document.getElementById("back-btn");

  if (!art || !log || !back) return;

  const originalArt = art.innerHTML;

  let active = false;
  let step = 0;
  let typingTimer = null;
  let effectTimer = null;
  let lastWheel = 0;

  const scenes = [
    {
      speaker: "SYSTEM / THE LAST ROOM",
      text:
        "You have arrived at the end. " +
        "There is no guardian waiting here. " +
        "Only a room that has not disappeared yet."
    },
    {
      speaker: "SYSTEM / LIGHT LOST",
      text:
        "The lights have gone out. " +
        "You wait for another world to appear, " +
        "but nothing arrives."
    },
    {
      speaker: "SYSTEM / WORLD FADING",
      text:
        "The walls lose their shape. " +
        "The place where you stood is becoming " +
        "a memory of somewhere."
    },
    {
      speaker: "SYSTEM / SELF FADING",
      text:
        "Your body begins to disappear. " +
        "Without a body, without memories, " +
        "what remains of you?"
    },
    {
      speaker: "SYSTEM / UNKNOWN",
      text:
        "There is no next scene. " +
        "But if nobody is here to experience " +
        "the darkness, is it really darkness?"
    }
  ];

  /* PIXEL GAME STYLES */

  const style = document.createElement("style");

  style.textContent = `
    #world-detail .world-artwork.nt-active {
      display: block;
      aspect-ratio: auto;
      padding: 0;
      background: #080E20;
      border: 5px solid #8897C4;
      box-shadow: 8px 8px 0 #050918;
      overflow: hidden;
    }

    .nt-game {
      background: #080E20;
      color: #FFFFFF;
      text-align: left;
      font-family: inherit;
    }

    .nt-stage {
      position: relative;
      overflow: hidden;
      background: #080E20;
    }

    .nt-stage canvas {
      display: block;
      width: 100%;
      height: auto;
      image-rendering: pixelated;
    }

    .nt-hero {
      position: absolute;
      left: 47%;
      bottom: 12%;
      width: 80px;
      height: 80px;
      background:
        url("images/character-walk-ready.png")
        0 -80px / 320px 320px no-repeat;
      image-rendering: pixelated;
      pointer-events: none;
      transition: opacity .5s steps(4);
    }

    .nt-status,
    .nt-presence {
      position: absolute;
      top: 10px;
      padding: 7px 10px;
      background: #0C1430;
      border: 2px solid #8897C4;
      font-size: clamp(10px, 1.4vw, 15px);
      letter-spacing: 1px;
    }

    .nt-status {
      left: 10px;
      color: #F9D65E;
    }

    .nt-presence {
      right: 10px;
      color: #F2A2AE;
    }

    .nt-stage.nt-fading::after {
      content: "";
      position: absolute;
      inset: 0;
      background: #050918;
      pointer-events: none;
      animation: nt-blink .4s steps(3) both;
    }

    @keyframes nt-blink {
      0% { opacity: 0; }
      30% { opacity: .7; }
      60% { opacity: 0; }
      80% { opacity: .45; }
      100% { opacity: 0; }
    }

    .nt-progress {
      padding: 10px 16px;
      border-top: 4px solid #52648F;
      background: #162246;
      color: #F9D65E;
      font-size: 15px;
      letter-spacing: 2px;
    }

    .nt-dialogue {
      padding: 20px;
      background: #0C1430;
      border-top: 3px solid #314574;
    }

    .nt-speaker {
      margin: 0 0 11px;
      color: #F9D65E;
      font-size: 14px;
      letter-spacing: 1px;
    }

    .nt-line {
      margin: 0 0 19px;
      min-height: 86px;
      color: #EDF0FF;
      font-size: clamp(17px, 2vw, 23px);
      line-height: 1.5;
    }

    .nt-actions {
      display: flex;
      gap: 11px;
      flex-wrap: wrap;
    }

    .nt-actions button {
      font: inherit;
      font-size: clamp(13px, 1.6vw, 18px);
      background: #F9D65E;
      color: #142044;
      padding: 10px 15px;
      border: 3px solid #FFFFFF;
      box-shadow: 4px 4px 0 #040815;
      cursor: pointer;
    }

    .nt-actions button:hover {
      background: #F2A2AE;
    }

    .nt-actions .nt-secondary {
      background: #25375F;
      color: #FFFFFF;
      border-color: #899CCB;
    }

    .nt-footer {
      display: flex;
      justify-content: space-between;
      gap: 10px;
      padding: 10px 15px;
      background: #192951;
      color: #BCC8E9;
      font-size: 12px;
    }

    #world-detail .world-story.nt-mode {
      display: block;
      padding: 60px 7%;
      background: #080E20;
      border-top: 5px solid #8897C4;
      scroll-margin-top: 75px;
    }

    #world-detail .world-story.nt-mode.nt-locked {
      display: none;
    }

    .world-story.nt-mode > .small-title,
    .world-story.nt-mode > h3,
    .world-story.nt-mode > p:not(.small-title) {
      display: none;
    }

    .nt-archive {
      display: none;
      max-width: 920px;
      margin: 0 auto;
      text-align: left;
      padding: clamp(22px, 4vw, 45px);
      background: #152143;
      border: 4px solid #8897C4;
      box-shadow: 7px 7px 0 #030610;
      color: #E0E7FF;
    }

    .nt-mode .nt-archive {
      display: block;
    }

    .nt-archive-tag {
      color: #F9D65E;
      font-size: 13px;
      letter-spacing: 2px;
    }

    .nt-archive h3 {
      color: #FFFFFF;
      margin: 20px 0 30px;
      font-size: clamp(31px, 5vw, 56px);
      line-height: 1.1;
    }

    .nt-archive p {
      font-size: clamp(16px, 1.8vw, 21px);
      line-height: 1.75;
      margin: 0 0 22px;
    }

    .nt-archive-question {
      border-top: 3px dashed #7184BA;
      padding-top: 25px;
      color: #F9D65E;
    }

    .nt-archive button {
      font: inherit;
      padding: 12px 17px;
      background: #F9D65E;
      border: 3px solid #FFFFFF;
      color: #142044;
      cursor: pointer;
    }

    @media (max-width: 650px) {
      .nt-hero {
        transform: scale(.65);
        transform-origin: bottom center;
      }

      .nt-status,
      .nt-presence {
        top: 5px;
        padding: 4px;
        font-size: 9px;
      }

      .nt-dialogue {
        padding: 14px;
      }

      .nt-footer {
        font-size: 9px;
      }

      .nt-line {
        min-height: 105px;
      }
    }
  `;

  document.head.appendChild(style);

  /* WORLD ARCHIVE */

  const archive = document.createElement("div");
  archive.className = "nt-archive";

  archive.innerHTML = `
    <p class="nt-archive-tag">
      WORLD ARCHIVE / 005 — NOTHINGNESS
    </p>

    <h3>
      HOW CAN WE IMAGINE NOTHING?
    </h3>

    <p>
      Not every imagined ending leads to
      another world. One possibility is
      that consciousness simply ends.
      No new beginning, no journey,
      and no awareness of what follows.
    </p>

    <p>
      Yet imagining complete nothingness
      is strangely difficult.
      When we picture darkness,
      we are still imagining something
      that can be seen.
      When we imagine silence,
      we are still imagining an experience.
    </p>

    <p>
      Perhaps this difficulty helps explain
      why people create stories about what
      comes after death. We search for
      something beyond the ending,
      even when we cannot know
      whether anything is there.
    </p>

    <p>
      Or perhaps accepting that life
      may end completely can make
      the moments we have now feel
      more precious.
    </p>

    <p class="nt-archive-question">
      IF NOTHING REMAINS AFTER DEATH,
      WHAT MAKES THIS LIFE MEANINGFUL?
    </p>

    <button type="button" class="nt-return">
      ◀ RETURN TO MAP
    </button>
  `;

  log.appendChild(archive);

  archive.querySelector(".nt-return")
    .addEventListener("click", () => back.click());

  /* GAME SCREEN */

  const gameHTML = `
    <div class="nt-game">

      <div class="nt-stage">
        <canvas width="480" height="270"></canvas>
        <div class="nt-hero"></div>

        <div class="nt-status">
          WORLD 05 / NOTHINGNESS
        </div>

        <div class="nt-presence">
          PRESENCE 100%
        </div>
      </div>

      <div class="nt-progress">
        WORLD REMAINING [██████████]
      </div>

      <div class="nt-dialogue">
        <p class="nt-speaker"></p>
        <p class="nt-line"></p>
        <div class="nt-actions"></div>
      </div>

      <div class="nt-footer">
        <span>SCROLL DOWN / LET GO</span>
        <span>SOUL RECORD / 005</span>
      </div>

    </div>
  `;

  /* DRAW DISAPPEARING PIXEL WORLD */

  function drawScene() {
    const canvas = art.querySelector(
      ".nt-stage canvas"
    );

    if (!canvas) return;

    const c = canvas.getContext("2d");
    if (!c) return;

    c.imageSmoothingEnabled = false;

    const b = (x, y, w, h, color) => {
      c.fillStyle = color;
      c.fillRect(x, y, w, h);
    };

    // Background changes as the world fades
    const backgrounds = [
      "#263D70",
      "#192A53",
      "#101A37",
      "#090F25",
      "#050918"
    ];

    b(0, 0, 480, 270, backgrounds[step]);

    // The last step contains nothing
    if (step === 4) return;

    // The original hall
    if (step <= 1) {
      for (let y = 20; y < 204; y += 27) {
        for (let x = 0; x < 480; x += 48) {
          b(
            x + (y % 54 ? 16 : 0),
            y,
            43,
            21,
            step === 0 ? "#324D81" : "#20335B"
          );
        }
      }

      // Stone columns
      [45, 385].forEach(x => {
        b(x, 35, 45, 180, "#111B3C");
        b(
          x + 9, 40, 27, 167,
          step === 0 ? "#526BA2" : "#30446D"
        );
        b(x - 8, 24, 61, 16, "#7186B3");
        b(x - 8, 207, 61, 14, "#142246");
      });

      // Door frame
      b(167, 36, 146, 175, "#101936");
      b(177, 45, 126, 160, "#7890BE");
      b(190, 55, 100, 150, "#142348");

      if (step === 0) {
        // Light inside the door
        b(199, 65, 82, 135, "#628CC1");
        b(211, 74, 58, 118, "#9DBFDB");
        b(229, 91, 22, 100, "#D6E9E6");

        // Two pixel lamps
        [117, 348].forEach(x => {
          b(x, 132, 7, 52, "#101936");
          b(x - 9, 123, 25, 14, "#F9D65E");
          b(x - 5, 119, 17, 8, "#FFF1B5");
        });
      } else {
        // Lights have gone out
        b(199, 65, 82, 135, "#0D1836");
      }
    }

    // Floor disappears after second stage
    if (step <= 1) {
      b(0, 213, 480, 57, "#18284E");

      for (let y = 218; y < 270; y += 18) {
        for (let x = 0; x < 480; x += 46) {
          b(
            x + (y % 36 ? 17 : 0),
            y, 41, 14,
            step === 0 ? "#365184" : "#263B66"
          );
        }
      }
    }

    // At stage two, only fragments remain
    if (step === 2) {
      b(170, 55, 20, 115, "#293E69");
      b(290, 55, 20, 115, "#293E69");
      b(181, 44, 110, 12, "#566B97");

      b(195, 179, 89, 8, "#293E69");
      b(165, 211, 47, 12, "#263961");
      b(270, 220, 60, 10, "#263961");

      for (let i = 0; i < 22; i++) {
        const x = (i * 73 + 37) % 450;
        const y = (i * 41 + 19) % 240;
        b(x, y, 5, 5, "#3B527C");
      }
    }

    // Nearly everything is gone
    if (step === 3) {
      for (let i = 0; i < 13; i++) {
        const x = (i * 79 + 47) % 470;
        const y = (i * 53 + 28) % 250;

        b(
          x, y, 4, 4,
          i % 3 === 0 ? "#56688A" : "#243656"
        );
      }
    }
  }

  /* PIXEL RPG TEXT */

  function typeText(element, message) {
    clearInterval(typingTimer);

    let i = 0;
    element.textContent = "";

    typingTimer = setInterval(() => {
      element.textContent += message[i];
      i++;

      if (i >= message.length) {
        clearInterval(typingTimer);
      }
    }, 19);
  }

  /* BUTTONS */

  function makeButton(label, action, secondary = false) {
    const button = document.createElement("button");

    button.type = "button";
    button.textContent = label;

    if (secondary) {
      button.className = "nt-secondary";
    }

    button.addEventListener("click", action);

    return button;
  }

  /* UPDATE THE WORLD */

  function updateWorld() {
    if (!active) return;

    const stage = art.querySelector(".nt-stage");
    const hero = art.querySelector(".nt-hero");
    const status = art.querySelector(".nt-presence");
    const progress = art.querySelector(".nt-progress");
    const speaker = art.querySelector(".nt-speaker");
    const line = art.querySelector(".nt-line");
    const actions = art.querySelector(".nt-actions");

    if (!stage || !actions) return;

    drawScene();

    const presence = 100 - step * 25;

    status.textContent = `PRESENCE ${presence}%`;

    const remaining = "█".repeat(10 - step * 2);
    const disappeared = "░".repeat(step * 2);

    progress.textContent =
      `WORLD REMAINING [${remaining}${disappeared}]`;

    // The pixel hero vanishes in stages
    hero.style.opacity =
      [1, 1, 0.65, 0.2, 0][step];

    // Pixel flicker transition
    stage.classList.remove("nt-fading");

    void stage.offsetWidth;

    stage.classList.add("nt-fading");

    clearTimeout(effectTimer);

    effectTimer = setTimeout(() => {
      stage.classList.remove("nt-fading");
    }, 420);

    speaker.textContent = scenes[step].speaker;
    typeText(line, scenes[step].text);

    actions.innerHTML = "";

    if (step < 4) {
      actions.appendChild(
        makeButton("▶ LET GO / FADE NEXT", advance)
      );
    } else {
      log.classList.remove("nt-locked");

      actions.appendChild(
        makeButton(
          "▶ READ WORLD ARCHIVE",
          () => log.scrollIntoView({
            behavior: "smooth",
            block: "start"
          })
        )
      );
    }

    if (step > 0) {
      actions.appendChild(
        makeButton(
          "↶ RESTORE THE WORLD",
          restore,
          true
        )
      );
    }

    actions.appendChild(
      makeButton(
        "◀ BACK TO MAP",
        () => back.click(),
        true
      )
    );

    if (step < 4) {
      log.classList.add("nt-locked");
    }
  }

  function advance() {
    if (!active || step >= 4) return;

    step++;
    updateWorld();
  }

  function restore() {
    if (!active || step <= 0) return;

    step--;
    updateWorld();
  }

  /* SCROLL TO ERASE THE WORLD */

  function handleWheel(event) {
    if (!active) return;

    // At the end, allow scrolling to the archive
    if (step === 4 && event.deltaY > 0) return;

    // Allow normal upward scrolling at the start
    if (step === 0 && event.deltaY < 0) return;

    if (Math.abs(event.deltaY) < 5) return;

    event.preventDefault();

    const now = performance.now();

    // Prevent trackpad from skipping multiple stages
    if (now - lastWheel < 650) return;

    lastWheel = now;

    if (event.deltaY > 0) {
      advance();
    } else {
      restore();
    }
  }

  /* OPEN WORLD 05 */

  function openWorld() {
    closeWorld();

    active = true;
    step = 0;
    lastWheel = 0;

    art.innerHTML = gameHTML;
    art.classList.add("nt-active");

    if (oldDialogue) {
      oldDialogue.style.display = "none";
    }

    if (oldHint) {
      oldHint.style.display = "none";
    }

    log.classList.add("nt-mode", "nt-locked");

    art.querySelector(".nt-stage")
      .addEventListener("wheel", handleWheel, {
        passive: false
      });

    updateWorld();
  }

  /* CLOSE WORLD 05 */

  function closeWorld() {
    if (!active) return;

    active = false;

    clearInterval(typingTimer);
    clearTimeout(effectTimer);

    art.innerHTML = originalArt;
    art.classList.remove("nt-active");

    log.classList.remove(
      "nt-mode",
      "nt-locked"
    );

    if (oldDialogue) {
      oldDialogue.style.display = "";
    }

    if (oldHint) {
      oldHint.style.display = "";
    }
  }

  /* MAP CONNECTION */

  document.querySelectorAll(
    "#world-map .map-hotspot"
  ).forEach(button => {
    if (button.dataset.world === "nothingness") {
      button.addEventListener("click", openWorld);
    } else {
      button.addEventListener(
        "click",
        closeWorld,
        true
      );
    }
  });

  back.addEventListener("click", closeWorld);
})();

/* =========================================
   WORLD 06 — DIGITAL AFTERLIFE
   THE POST-LIFE MEMORY ARCHIVE
========================================= */

(() => {
  const art = document.querySelector(
    "#world-detail .world-artwork"
  );
  const log = document.querySelector(
    "#world-detail .world-story"
  );
  const dialogue = document.querySelector(
    "#world-detail .world-dialogue"
  );
  const hint = document.querySelector(
    "#world-detail .world-scroll-hint"
  );
  const back = document.getElementById("back-btn");

  if (!art || !log || !back) return;

  const originalArt = art.innerHTML;

  let active = false;
  let scanTimer = null;
  let lightTimer = null;
  let frame = 0;
  let scanned = false;
  let archived = false;
  let repaired = 0;
  let currentFile = -1;
  let opened = new Set();

  /* FOUR MEMORY FILES */

  const files = [
    {
      name: "HOME_001.mem",
      title: "A VOICE FROM HOME",
      story:
        "Someone calls your name from the kitchen. " +
        "You remember the sound of their voice, " +
        "but the room is fading.",
      question:
        "RECOVERED: warmth / familiar footsteps",
      color: "#F9D65E"
    },
    {
      name: "FRIEND_002.mem",
      title: "THE LAST PHOTOGRAPH",
      story:
        "Two people are laughing in a photograph. " +
        "You remember how happy you felt, " +
        "but not what made you laugh.",
      question:
        "RECOVERED: laughter / a shared afternoon",
      color: "#F2A2AE"
    },
    {
      name: "DREAM_003.mem",
      title: "AN UNUSED TICKET",
      story:
        "You kept a ticket to a place you never visited. " +
        "Even after your life ended, " +
        "the wish to go there remains.",
      question:
        "RECOVERED: anticipation / an unfinished journey",
      color: "#8DD6F0"
    },
    {
      name: "SELF_004.err",
      title: "IDENTITY FILE — DAMAGED",
      story:
        "The file remembers your name. " +
        "It does not know whether anyone is " +
        "still there to answer when that name is called.",
      question:
        "RECOVERED: identity data / consciousness unknown",
      color: "#A6D8B4"
    }
  ];

  /* PIXEL GAME STYLES */

  const style = document.createElement("style");

  style.textContent = `
    #world-detail .world-artwork.da-active {
      display: block;
      aspect-ratio: auto;
      padding: 0;
      overflow: hidden;
      background: #0D1732;
      border: 5px solid #F9D65E;
      box-shadow: 8px 8px 0 #070C1F;
    }

    .da-game {
      background: #101936;
      color: #F7F5ED;
      text-align: left;
      font-family: inherit;
    }

    .da-stage {
      position: relative;
      background: #18264C;
      overflow: hidden;
    }

    .da-stage canvas {
      display: block;
      width: 100%;
      height: auto;
      image-rendering: pixelated;
    }

    .da-hero {
      position: absolute;
      left: 12%;
      bottom: 7%;
      width: 80px;
      height: 80px;
      background:
        url("images/character-walk-ready.png")
        0 -80px / 320px 320px no-repeat;
      image-rendering: pixelated;
      animation: da-idle .85s steps(2) infinite;
    }

    @keyframes da-idle {
      0%, 100% {
        transform: translateY(0);
      }
      50% {
        transform: translateY(-4px);
      }
    }

    .da-scene-label {
      position: absolute;
      top: 10px;
      left: 10px;
      padding: 6px 10px;
      background: #0B1530;
      border: 2px solid #F9D65E;
      color: #F9D65E;
      font-size: clamp(10px, 1.3vw, 15px);
    }

    .da-terminal {
      border-top: 5px solid #F9D65E;
      background: #111B38;
    }

    .da-toolbar {
      display: flex;
      justify-content: space-between;
      flex-wrap: wrap;
      gap: 8px;
      padding: 11px 15px;
      background: #283F78;
      border-bottom: 3px solid #7294C6;
      font-size: clamp(11px, 1.3vw, 16px);
      color: #FFF5D0;
    }

    .da-system {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 5px;
      padding: 10px 14px;
      background: #101A36;
      font-size: clamp(9px, 1.2vw, 13px);
    }

    .da-system > span {
      border: 2px solid #344B7B;
      padding: 7px 9px;
    }

    .da-system b {
      display: block;
      color: #F9D65E;
      font-weight: normal;
    }

    .da-bar-box {
      display: flex;
      align-items: center;
      gap: 12px;
      padding: 9px 14px;
      background: #17254A;
      color: #BFCBF0;
      font-size: 13px;
    }

    .da-bar {
      height: 13px;
      border: 2px solid #A3B4DF;
      flex: 1;
      background: #091027;
    }

    .da-bar-fill {
      height: 100%;
      width: 0%;
      background: #F9D65E;
      transition: width .15s steps(8);
    }

    .da-workbench {
      display: grid;
      grid-template-columns:
        minmax(175px, 35%) minmax(0, 1fr);
      min-height: 315px;
    }

    .da-directory {
      background: #192A56;
      border-right: 4px solid #6D82B5;
      padding: 14px;
    }

    .da-directory-title,
    .da-reader-title {
      margin: 0 0 14px;
      color: #F9D65E;
      font-size: clamp(12px, 1.4vw, 16px);
      letter-spacing: 1px;
    }

    .da-files {
      display: flex;
      flex-direction: column;
      gap: 9px;
    }

    .da-file {
      width: 100%;
      text-align: left;
      background: #273F75;
      border: 2px solid #8498CC;
      color: #FFFFFF;
      font: inherit;
      padding: 10px 9px;
      font-size: clamp(11px, 1.4vw, 16px);
      overflow-wrap: anywhere;
      cursor: pointer;
    }

    .da-file:hover,
    .da-file:focus-visible {
      background: #F9D65E;
      color: #111B38;
      outline: 0;
    }

    .da-file.da-read {
      border-color: #9FD7B4;
      color: #B6E8CC;
    }

    .da-file.da-selected {
      background: #F9D65E;
      color: #111B38;
      border-color: #FFFFFF;
    }

    .da-reader {
      padding: 15px 20px;
      background: #0E1834;
      min-width: 0;
    }

    .da-reader canvas {
      display: block;
      width: min(250px, 100%);
      aspect-ratio: 8 / 5;
      image-rendering: pixelated;
      border: 3px solid #6785BC;
      background: #243660;
      margin: 5px 0 13px;
    }

    .da-reader-text {
      font-size: clamp(15px, 1.75vw, 20px);
      line-height: 1.45;
      min-height: 60px;
      margin: 10px 0;
      color: #E6ECFF;
    }

    .da-reader-note {
      font-size: clamp(11px, 1.2vw, 14px);
      color: #F9D65E;
      margin: 8px 0 15px;
    }

    .da-reader-actions {
      display: flex;
      flex-wrap: wrap;
      gap: 9px;
    }

    .da-controls {
      display: flex;
      flex-wrap: wrap;
      gap: 10px;
      align-items: center;
      border-top: 3px solid #637EB4;
      padding: 12px 14px;
    }

    .da-controls button,
    .da-reader-actions button,
    .da-archive button {
      background: #F9D65E;
      border: 3px solid #FFFFFF;
      color: #15224A;
      box-shadow: 3px 3px 0 #060B20;
      padding: 9px 13px;
      font: inherit;
      font-size: clamp(12px, 1.4vw, 16px);
      cursor: pointer;
    }

    .da-controls button:hover,
    .da-reader-actions button:hover,
    .da-archive button:hover {
      background: #F2A2AE;
    }

    .da-controls button:disabled {
      opacity: .45;
      cursor: default;
    }

    .da-controls .da-message {
      color: #B9C7E9;
      font-size: 13px;
    }

    #world-detail .world-story.da-mode {
      display: block;
      background: #0E1730;
      border-top: 5px solid #F9D65E;
      padding: 55px 7%;
      scroll-margin-top: 75px;
    }

    #world-detail .world-story.da-mode.da-locked {
      display: none;
    }

    .world-story.da-mode > .small-title,
    .world-story.da-mode > h3,
    .world-story.da-mode > p:not(.small-title) {
      display: none;
    }

    .da-archive {
      display: none;
      max-width: 950px;
      margin: 0 auto;
      text-align: left;
      border: 4px solid #F9D65E;
      box-shadow: 7px 7px 0 #050A1B;
      background: #1A2B55;
      padding: clamp(20px, 4vw, 42px);
      color: #E6ECFF;
    }

    .da-mode .da-archive {
      display: block;
    }

    .da-archive-tag {
      color: #F9D65E;
      letter-spacing: 2px;
      font-size: 13px;
    }

    .da-archive h3 {
      color: #FFFFFF;
      font-size: clamp(30px, 5vw, 55px);
      line-height: 1.1;
      margin: 16px 0 25px;
    }

    .da-archive p {
      font-size: clamp(16px, 1.8vw, 21px);
      line-height: 1.7;
      margin: 0 0 18px;
    }

    .da-archive .da-question {
      border-top: 3px dashed #7289BC;
      padding-top: 24px;
      color: #F9D65E;
    }

    @media (max-width: 650px) {
      .da-hero {
        transform: scale(.65);
        transform-origin: bottom center;
        animation: none;
      }

      .da-workbench {
        grid-template-columns: 1fr;
      }

      .da-directory {
        border-right: 0;
        border-bottom: 4px solid #6D82B5;
      }

      .da-files {
        display: grid;
        grid-template-columns: 1fr 1fr;
      }

      .da-reader {
        padding: 13px;
      }

      .da-system {
        grid-template-columns: 1fr;
      }

      .da-system b {
        display: inline;
        margin-right: 8px;
      }

      .da-bar-box {
        flex-wrap: wrap;
      }
    }
  `;

  document.head.appendChild(style);

  /* WORLD ARCHIVE TEXT */

  const archive = document.createElement("div");
  archive.className = "da-archive";

  archive.innerHTML = `
    <p class="da-archive-tag">
      WORLD ARCHIVE / 006 — DIGITAL AFTERLIFE
    </p>

    <h3>CAN A PERSON SURVIVE AS DATA?</h3>

    <p>
      What if a human life could be saved like
      a folder on a computer? Photographs,
      voices, messages, and memories might
      remain long after the body is gone.
    </p>

    <p>
      But preserving information is not necessarily
      the same as preserving consciousness.
      A digital record may reproduce pieces
      of a person without telling us whether
      anyone is still experiencing them.
    </p>

    <p>
      This fictional archive imagines technology
      as one possible response to our fear
      of being forgotten. We try to save
      what mattered, even when we cannot
      save life itself.
    </p>

    <p class="da-question">
      IF EVERY MEMORY OF YOU REMAINS,
      IS THAT THE SAME AS YOU REMAINING?
    </p>

    <button type="button" class="da-return">
      ◀ RETURN TO MAP
    </button>
  `;

  log.appendChild(archive);

  archive.querySelector(".da-return")
    .addEventListener("click", () => back.click());

  /* GAME SCREEN */

  const gameHTML = `
    <div class="da-game">

      <div class="da-stage">
        <canvas width="480" height="250"></canvas>
        <div class="da-hero"></div>

        <div class="da-scene-label">
          WORLD 06 / POST-LIFE ARCHIVE
        </div>
      </div>

      <div class="da-terminal">

        <div class="da-toolbar">
          <span>AFTERLIFE_OS / v.06</span>
          <span>SUBJECT: UNKNOWN_006</span>
        </div>

        <div class="da-system">
          <span>
            <b>BODY STATUS</b>
            OFFLINE
          </span>

          <span>
            <b>MEMORY STATUS</b>
            <span class="da-memory-status">
              NOT SCANNED
            </span>
          </span>

          <span>
            <b>CONSCIOUSNESS</b>
            UNVERIFIED
          </span>
        </div>

        <div class="da-bar-box">
          <span class="da-bar-label">
            DRIVE OFFLINE
          </span>

          <div class="da-bar">
            <div class="da-bar-fill"></div>
          </div>
        </div>

        <div class="da-workbench">

          <div class="da-directory">
            <p class="da-directory-title">
              DIRECTORY / 004
            </p>

            <div class="da-files">
              [ LOCKED ]
            </div>
          </div>

          <div class="da-reader">
            <p class="da-reader-title">
              SYS_MESSAGE.txt
            </p>

            <canvas
              width="160"
              height="100">
            </canvas>

            <p class="da-reader-text">
              A human life has been found
              on this drive. Scan the archive
              to recover its files.
            </p>

            <p class="da-reader-note">
              STATUS / WAITING FOR INPUT
            </p>

            <div class="da-reader-actions"></div>
          </div>
        </div>

        <div class="da-controls">
          <button type="button" class="da-scan">
            ▶ SCAN MEMORIES
          </button>

          <button type="button" class="da-save hidden">
            ★ SAVE TO ARCHIVE
          </button>

          <span class="da-message">
            FILES RECOVERED: 0 / 4
          </span>
        </div>

      </div>
    </div>
  `;

  /* DRAW THE PIXEL DATA CENTER */

  function drawScene() {
    const canvas = art.querySelector(
      ".da-stage canvas"
    );

    if (!canvas) return;

    const c = canvas.getContext("2d");
    if (!c) return;

    c.imageSmoothingEnabled = false;

    const b = (x, y, w, h, color) => {
      c.fillStyle = color;
      c.fillRect(x, y, w, h);
    };

    // Room background
    b(0, 0, 480, 250, "#1B2C55");

    for (let y = 0; y < 182; y += 21) {
      for (let x = 0; x < 480; x += 42) {
        b(
          x + (y % 42 ? 12 : 0),
          y, 38, 18, "#253A6C"
        );
      }
    }

    // Floor
    b(0, 190, 480, 60, "#152347");

    for (let y = 194; y < 250; y += 18) {
      for (let x = 0; x < 480; x += 35) {
        b(
          x + (y % 36 ? 15 : 0),
          y, 31, 14, "#304674"
        );
      }
    }

    // Server cabinets
    for (const x of [25, 96, 340, 411]) {
      b(x - 4, 39, 55, 154, "#0A1531");
      b(x, 43, 47, 145, "#435A91");
      b(x + 5, 48, 37, 134, "#17284E");

      for (let j = 0; j < 6; j++) {
        b(
          x + 9, 55 + j * 21,
          29, 15, "#293C6A"
        );

        b(
          x + 12, 60 + j * 21,
          7, 4,
          (frame + j + x) % 4 === 0
            ? "#F9D65E"
            : "#72D4CC"
        );

        b(
          x + 24, 60 + j * 21,
          9, 3, "#6179A8"
        );
      }
    }

    // Central terminal
    b(185, 74, 110, 98, "#0B1430");
    b(192, 80, 96, 76, "#F9D65E");
    b(199, 87, 82, 62, "#203D6A");

    for (let i = 0; i < 6; i++) {
      b(
        205, 94 + i * 9,
        54 + (i % 3) * 7, 3,
        i === frame % 6
          ? "#F9D65E"
          : "#71C5D0"
      );
    }

    b(218, 162, 44, 11, "#A9B6D3");
    b(207, 174, 66, 10, "#344C80");
    b(202, 184, 78, 8, "#F9D65E");

    // Moving data pixels
    for (let i = 0; i < 16; i++) {
      const x = 175 + (i * 29) % 132;
      const y = 28 + (i * 13 + frame * 4) % 142;

      b(
        x, y, 3, 3,
        i % 3 === 0
          ? "#F9D65E"
          : "#8DDEE4"
      );
    }

    frame++;
  }

  /* DRAW DIFFERENT MEMORY IMAGES */

  function drawPreview(index, damaged = false) {
    const canvas = art.querySelector(
      ".da-reader canvas"
    );

    if (!canvas) return;

    const c = canvas.getContext("2d");
    c.imageSmoothingEnabled = false;

    const b = (x, y, w, h, color) => {
      c.fillStyle = color;
      c.fillRect(x, y, w, h);
    };

    b(0, 0, 160, 100, "#243A6D");
    b(0, 75, 160, 25, "#17274D");

    const color =
      files[index]?.color || "#F9D65E";

    if (index === 0) {
      // Home
      b(38, 38, 83, 43, "#46619A");
      b(28, 30, 103, 12, color);
      b(52, 53, 20, 28, "#F6E8BD");
      b(90, 48, 20, 19, "#97D5E6");

    } else if (index === 1) {
      // Photograph of friends
      b(23, 18, 114, 66, "#E9E7E3");
      b(30, 25, 100, 52, "#5C79A4");
      b(48, 37, 18, 17, color);
      b(92, 37, 18, 17, color);
      b(43, 54, 27, 20, "#1C2E5C");
      b(87, 54, 27, 20, "#1C2E5C");

    } else if (index === 2) {
      // Unfinished dream
      b(23, 17, 114, 66, "#101B3A");
      b(32, 27, 96, 48, "#8DD6F0");
      b(32, 62, 96, 13, "#304C80");
      b(69, 35, 22, 24, "#F9D65E");
      b(50, 80, 60, 8, "#F2A2AE");

    } else if (index === 3) {
      // Identity
      b(44, 19, 71, 65, "#304A81");
      b(55, 27, 49, 36, color);
      b(63, 40, 9, 6, "#18264A");
      b(88, 40, 9, 6, "#18264A");
      b(71, 65, 20, 14, "#F9D65E");

    } else {
      // Empty terminal
      for (let i = 0; i < 20; i++) {
        b(
          15 + (i * 17) % 130,
          12 + (i * 23) % 68,
          5, 5, "#6BA4CF"
        );
      }
    }

    // Data corruption
    if (damaged) {
      for (let i = 0; i < 26 - repaired * 7; i++) {
        const x = (i * 37 + 11) % 150;
        const y = (i * 19 + 7) % 91;

        b(
          x, y,
          8 + (i % 4) * 5,
          3 + (i % 3) * 3,
          i % 2
            ? "#0B1330"
            : "#F2A2AE"
        );
      }
    }
  }

  /* TERMINAL FUNCTIONS */

  function get(selector) {
    return art.querySelector(selector);
  }

  function setReader(title, message, note) {
    get(".da-reader-title").textContent = title;
    get(".da-reader-text").textContent = message;
    get(".da-reader-note").textContent = note;

    get(".da-reader-actions").replaceChildren();
  }

  function readerButton(label, callback) {
    const button = document.createElement("button");

    button.type = "button";
    button.textContent = label;
    button.addEventListener("click", callback);

    get(".da-reader-actions").appendChild(button);
  }

  /* DIRECTORY DISPLAY */

  function renderFiles() {
    if (!active || !scanned) return;

    const list = get(".da-files");

    list.replaceChildren();

    files.forEach((file, i) => {
      const button = document.createElement("button");

      button.type = "button";
      button.className = "da-file";

      if (opened.has(i)) {
        button.classList.add("da-read");
      }

      if (currentFile === i) {
        button.classList.add("da-selected");
      }

      button.textContent =
        (opened.has(i) ? "✓ " : "▣ ") +
        file.name;

      button.addEventListener("click", () => {
        openFile(i);
      });

      list.appendChild(button);
    });

    get(".da-message").textContent =
      `FILES RECOVERED: ${opened.size} / 4`;

    get(".da-save").classList.toggle(
      "hidden",
      opened.size !== 4 || archived
    );
  }

  /* OPEN A MEMORY FILE */

  function openFile(i) {
    if (!active || !scanned) return;

    currentFile = i;

    const file = files[i];

    // Fourth file needs repair
    if (i === 3 && repaired < 3) {
      setReader(
        file.name,
        "ERROR: IDENTITY FILE INCOMPLETE. " +
        "Missing memory sectors: " +
        (3 - repaired) + " / 3.",
        `CORRUPTED DATA / PATCHED ${repaired} OF 3`
      );

      drawPreview(3, true);

      readerButton(
        "▶ REPAIR NEXT SECTOR",
        () => {
          repaired++;
          openFile(3);
        }
      );

    } else {
      // Read recovered memory
      opened.add(i);

      setReader(
        file.name + " / " + file.title,
        file.story,
        file.question
      );

      drawPreview(i);

      readerButton("◀ CLOSE FILE", () => {
        currentFile = -1;

        setReader(
          "DIRECTORY_READY",
          "Select another memory file " +
          "from the directory.",
          `FILES RECOVERED: ${opened.size} / 4`
        );

        drawPreview(-1);
        renderFiles();
      });
    }

    renderFiles();
  }

  /* SCAN THE MEMORY DRIVE */

  function startScan() {
    if (!active || scanned || scanTimer) return;

    get(".da-scan").disabled = true;

    get(".da-bar-label").textContent =
      "SCANNING MEMORY DRIVE...";

    get(".da-memory-status").textContent =
      "SCANNING";

    setReader(
      "ACCESSING DRIVE...",
      "Retrieving voices, photographs, " +
      "unfinished plans, and damaged identity data.",
      "PLEASE DO NOT DISCONNECT"
    );

    let progress = 0;

    scanTimer = setInterval(() => {
      if (!active) {
        clearInterval(scanTimer);
        scanTimer = null;
        return;
      }

      progress = Math.min(100, progress + 10);

      get(".da-bar-fill").style.width =
        progress + "%";

      if (progress === 100) {
        clearInterval(scanTimer);
        scanTimer = null;

        scanned = true;

        get(".da-scan").classList.add("hidden");

        get(".da-memory-status").textContent =
          "FILES FOUND";

        get(".da-bar-label").textContent =
          "INDEX COMPLETE / 004 FILES";

        setReader(
          "DIRECTORY_READY",
          "Four memory files were found. " +
          "One file is damaged. Open each file " +
          "and repair the corrupted record.",
          "SELECT A FILE TO CONTINUE"
        );

        renderFiles();
      }
    }, 135);
  }

  /* SAVE ALL RECOVERED MEMORIES */

  function saveArchive() {
    if (
      !active ||
      opened.size !== 4 ||
      archived
    ) {
      return;
    }

    archived = true;

    log.classList.remove("da-locked");

    get(".da-memory-status").textContent =
      "PRESERVED";

    get(".da-bar-label").textContent =
      "BACKUP COMPLETE / 100%";

    get(".da-save").classList.add("hidden");

    currentFile = -1;

    setReader(
      "BACKUP_COMPLETE.log",
      "MEMORIES: PRESERVED. BODY: OFFLINE. " +
      "CONSCIOUSNESS: UNKNOWN. " +
      "The archive contains a record of this life, " +
      "but cannot confirm that the person " +
      "is still here.",
      "QUESTION: IF DATA SURVIVES, " +
      "DOES A PERSON SURVIVE?"
    );

    drawPreview(3);

    readerButton(
      "▶ READ WORLD ARCHIVE",
      () => {
        log.scrollIntoView({
          behavior: "smooth",
          block: "start"
        });
      }
    );

    readerButton(
      "◀ BACK TO MAP",
      () => back.click()
    );

    renderFiles();
  }

  /* OPEN / CLOSE WORLD 06 */

  function closeWorld() {
    if (!active) return;

    active = false;

    clearInterval(scanTimer);
    clearInterval(lightTimer);

    scanTimer = null;
    lightTimer = null;

    art.innerHTML = originalArt;
    art.classList.remove("da-active");

    log.classList.remove(
      "da-mode",
      "da-locked"
    );

    if (dialogue) {
      dialogue.style.display = "";
    }

    if (hint) {
      hint.style.display = "";
    }
  }

  function openWorld() {
    closeWorld();

    active = true;
    scanned = false;
    archived = false;
    repaired = 0;
    currentFile = -1;
    opened = new Set();
    frame = 0;

    art.innerHTML = gameHTML;
    art.classList.add("da-active");

    log.classList.add(
      "da-mode",
      "da-locked"
    );

    if (dialogue) {
      dialogue.style.display = "none";
    }

    if (hint) {
      hint.style.display = "none";
    }

    drawScene();
    drawPreview(-1);

    lightTimer = setInterval(
      drawScene,
      220
    );

    get(".da-scan").addEventListener(
      "click",
      startScan
    );

    get(".da-save").addEventListener(
      "click",
      saveArchive
    );
  }

  /* CONNECT TO SIX-CONTINENT MAP */

  document.querySelectorAll(
    "#world-map .map-hotspot"
  ).forEach(button => {
    if (button.dataset.world === "data") {
      button.addEventListener(
        "click",
        openWorld
      );
    } else {
      button.addEventListener(
        "click",
        closeWorld,
        true
      );
    }
  });

  back.addEventListener(
    "click",
    closeWorld
  );
})();



/* ===========================================
   WHAT LIES BEYOND? / PROLOGUE 00
   SCROLL + PIXEL PARTICLES + BELIEF CHOICE
=========================================== */

(() => {
  const enter = document.getElementById("enter-btn");
  const map = document.getElementById("world-map");

  if (!enter || !map || typeof showScreen !== "function") {
    return;
  }

  let completed = false;
  let root, stage, story, finalPanel;
  let scrollArea, canvas, ctx;
  let particles = [];
  let redrawQueued = false;

  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  const clamp = n => Math.max(0, Math.min(1, n));

  function createPrologue() {
    root = document.createElement("section");
    root.id = "belief-prologue";

    root.setAttribute(
      "aria-label",
      "Prologue: Why do we believe?"
    );

    root.innerHTML = `
      <div class="bp-track">
        <div class="bp-stage">

          <header class="bp-top">
            <span>WLB <b>/</b> PROLOGUE 00</span>
            <span>BETWEEN LIFE AND DEATH</span>
          </header>

          <div class="bp-story">
            <div class="bp-kicker">
              NO ONE KNOWS FOR CERTAIN.
            </div>

            <h2>
              WHAT<br>
              COMES <em>AFTER</em><br>
              DEATH<span>?</span>
            </h2>

            <p class="bp-story-copy">
              Across different cultures and times,<br>
              we keep imagining what comes next.
            </p>

            <span class="bp-floating bp-f1">
              WILL WE MEET AGAIN?
            </span>

            <span class="bp-floating bp-f2">
              WHAT IF NOTHING REMAINS?
            </span>

            <span class="bp-floating bp-f3">
              ONE MORE CHANCE?
            </span>

            <span class="bp-floating bp-f4">
              FEAR / HOPE / MEMORY
            </span>
          </div>

          <canvas
            class="bp-particles"
            aria-hidden="true">
          </canvas>

          <div class="bp-final">
            <span class="bp-final-kicker">
              THE UNKNOWN DOESN'T STOP US
              FROM IMAGINING.
            </span>

            <h2>
              DO YOU BELIEVE<br>
              IN LIFE <em>AFTER DEATH?</em>
            </h2>

            <p>
              There is no right answer.
              Choose how you see it.
            </p>

            <div class="bp-choices">
              <button
                type="button"
                class="bp-choice"
                data-belief="yes"
                disabled>
                <span class="bp-num">01 /</span>
                <strong>I BELIEVE</strong>
                <span class="bp-arrow">↗</span>
              </button>

              <button
                type="button"
                class="bp-choice"
                data-belief="unsure"
                disabled>
                <span class="bp-num">02 /</span>
                <strong>I'M NOT SURE</strong>
                <span class="bp-arrow">↗</span>
              </button>

              <button
                type="button"
                class="bp-choice"
                data-belief="no"
                disabled>
                <span class="bp-num">03 /</span>
                <strong>I DON'T BELIEVE</strong>
                <span class="bp-arrow">↗</span>
              </button>
            </div>

            <span class="bp-final-foot">
              SIX WORLDS ARE WAITING
              TO BE EXPLORED.
            </span>
          </div>

          <footer class="bp-bottom">
            <span class="bp-scroll-label">
              SCROLL TO FOLLOW THE QUESTION ↓
            </span>

            <div class="bp-bar">
              <span></span>
            </div>

            <button
              type="button"
              class="bp-skip">
              SKIP TO QUESTION ↗
            </button>
          </footer>

        </div>
      </div>
    `;

    document.body.appendChild(root);

    stage = root.querySelector(".bp-stage");
    story = root.querySelector(".bp-story");
    finalPanel = root.querySelector(".bp-final");
    scrollArea = root;
    canvas = root.querySelector(".bp-particles");
    ctx = canvas.getContext("2d");

    root.querySelector(".bp-skip")
      .addEventListener("click", () => {
        scrollArea.scrollTop =
          scrollArea.scrollHeight -
          scrollArea.clientHeight;

        render();
      });

    root.querySelectorAll(".bp-choice")
      .forEach(button => {
        button.addEventListener("click", () => {
          choose(button.dataset.belief);
        });
      });

    scrollArea.addEventListener(
      "scroll",
      queueRender,
      { passive: true }
    );

    window.addEventListener(
      "resize",
      resizeParticles
    );

    requestAnimationFrame(() => {
      resizeParticles();
      render();
    });
  }

  /* CHOICES LEAD TO THE EXISTING WORLD MAP */

  function choose(value) {
    const notes = {
      yes:
        "YOU BELIEVE THERE IS MORE. WHAT MIGHT IT LOOK LIKE?",

      unsure:
        "YOU ARE NOT SURE. IMAGINE THE POSSIBILITIES.",

      no:
        "YOU DO NOT BELIEVE. WHAT CAN IMAGINATION TELL US ABOUT LIFE?"
    };

    const oldNote = map.querySelector(".bp-map-note");

    if (oldNote) {
      oldNote.remove();
    }

    const note = document.createElement("div");
    note.className = "bp-map-note";
    note.textContent = notes[value];

    map.appendChild(note);

    completed = true;

    document.body.classList.remove("bp-modal-open");

    root.remove();

    window.removeEventListener(
      "resize",
      resizeParticles
    );

    showScreen(map);
  }

  /* SCROLL RENDERING */

  function queueRender() {
    if (redrawQueued) return;

    redrawQueued = true;

    requestAnimationFrame(() => {
      redrawQueued = false;
      render();
    });
  }

  /* CREATE ACTUAL PIXELS FROM LETTER SHAPES */

  function resizeParticles() {
    if (
      !root ||
      !root.isConnected ||
      !canvas ||
      !ctx
    ) return;

    const w = stage.clientWidth;
    const h = stage.clientHeight;

    if (!w || !h) return;

    const dpr = Math.min(
      window.devicePixelRatio || 1,
      2
    );

    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);

    canvas.style.width = w + "px";
    canvas.style.height = h + "px";

    ctx.setTransform(
      dpr, 0, 0, dpr, 0, 0
    );

    const source = document.createElement("canvas");
    source.width = w;
    source.height = h;

    const c = source.getContext(
      "2d",
      { willReadFrequently: true }
    );

    const fs = Math.min(
      116,
      Math.max(30, w * 0.094)
    );

    c.fillStyle = "#29346E";

    c.font =
      `bold ${fs}px "Pixelify Sans", monospace`;

    c.textAlign = "center";
    c.textBaseline = "middle";

    c.fillText(
      "WHY DO WE",
      w / 2,
      h * 0.42
    );

    c.fillText(
      "BELIEVE?",
      w / 2,
      h * 0.55
    );

    const pixels = c.getImageData(
      0, 0, w, h
    ).data;

    const origins = [];
    const step = w < 650 ? 5 : 6;

    for (
      let y = Math.max(0, Math.floor(h * 0.26));
      y < h * 0.70;
      y += step
    ) {
      for (let x = 0; x < w; x += step) {
        if (pixels[(y * w + x) * 4 + 3] > 110) {
          origins.push([x, y]);
        }
      }
    }

    const count = Math.min(
      620,
      origins.length
    );

    const buttons = Array.from(
      root.querySelectorAll(".bp-choice")
    );

    const stageRect =
      stage.getBoundingClientRect();

    const rects = buttons.map(el => {
      const r = el.getBoundingClientRect();

      return {
        x: r.left - stageRect.left,
        y: r.top - stageRect.top,
        w: r.width,
        h: r.height
      };
    });

    particles = [];

    for (let i = 0; i < count; i++) {
      const [x, y] = origins[
        Math.floor(i * origins.length / count)
      ];

      const r = rects[i % 3];

      const t =
        ((i * 0.61803398875) % 1) *
        2 * (r.w + r.h);

      let tx, ty;

      if (t < r.w) {
        tx = r.x + t;
        ty = r.y;
      } else if (t < r.w + r.h) {
        tx = r.x + r.w;
        ty = r.y + t - r.w;
      } else if (t < 2 * r.w + r.h) {
        tx = r.x + r.w -
          (t - r.w - r.h);
        ty = r.y + r.h;
      } else {
        tx = r.x;
        ty = r.y + r.h -
          (t - 2 * r.w - r.h);
      }

      particles.push({
        x,
        y,
        tx,
        ty,
        size: i % 7 === 0 ? 6 : 3,
        offset: i * 1.71
      });
    }

    queueRender();
  }

  /* LETTERS BREAK APART AND FORM BUTTON OUTLINES */

  function drawParticles(progress) {
    if (!ctx) return;

    const w = stage.clientWidth;
    const h = stage.clientHeight;

    ctx.clearRect(0, 0, w, h);

    if (
      reducedMotion ||
      progress < 0.20 ||
      progress > 0.91
    ) return;

    const appear = clamp(
      (progress - 0.20) / 0.13
    );

    const disappear =
      1 - clamp((progress - 0.77) / 0.14);

    const opacity = appear * disappear;

    const t = clamp(
      (progress - 0.30) / 0.52
    );

    const eased = t * t * (3 - 2 * t);

    const palette = [
      "#29346E",
      "#29346E",
      "#29346E",
      "#F2A2AE",
      "#F9D65E"
    ];

    ctx.globalAlpha = opacity;

    particles.forEach((p, i) => {
      const burst =
        Math.sin(Math.PI * t) *
        Math.min(62, w * 0.06);

      const x =
        p.x +
        (p.tx - p.x) * eased +
        Math.sin(p.offset) * burst;

      const y =
        p.y +
        (p.ty - p.y) * eased +
        Math.cos(p.offset * 1.13) * burst;

      ctx.fillStyle =
        palette[i % palette.length];

      ctx.fillRect(
        Math.round(x),
        Math.round(y),
        p.size,
        p.size
      );
    });

    ctx.globalAlpha = 1;
  }

  /* TRANSITION FROM STORY TO BELIEF QUESTION */

  function render() {
    if (!root || !root.isConnected) return;

    const max = Math.max(
      1,
      scrollArea.scrollHeight -
      scrollArea.clientHeight
    );

    const p = clamp(
      scrollArea.scrollTop / max
    );

    story.style.opacity = String(
      1 - clamp((p - 0.26) / 0.19)
    );

    story.style.transform =
      `translateY(${-p * 56}px)`;

    finalPanel.style.opacity = String(
      clamp((p - 0.70) / 0.18)
    );

    const ready = p >= 0.86;

    finalPanel.style.pointerEvents =
      ready ? "auto" : "none";

    root.querySelectorAll(".bp-choice")
      .forEach(b => {
        b.disabled = !ready;
      });

    root.querySelector(".bp-scroll-label")
      .style.opacity = String(
        1 - clamp((p - 0.50) / 0.25)
      );

    root.querySelector(".bp-bar span")
      .style.width = `${p * 100}%`;

    drawParticles(p);
  }

  /* FIRST ENTER OPENS PROLOGUE, NOT THE MAP */

  enter.addEventListener(
    "click",
    e => {
      if (completed) return;

      e.stopImmediatePropagation();

      if (!root || !root.isConnected) {
        createPrologue();
      }

      document.body.classList.add(
        "bp-modal-open"
      );

      scrollArea.scrollTop = 0;
      render();
    },
    { capture: true }
  );
})();

/* ===========================================
   SIX WORLDS / THE QUESTIONS WE CARRY
=========================================== */

(() => {
  const meanings = {
    rebirth: {
      question: "IF YOU COULD BEGIN AGAIN, WHAT WOULD YOU KEEP?",
      cue: "REGRET / MEMORY / SECOND CHANCES",
      description: "A second life sounds like freedom. But which memories make us who we are?",
      log: [
        "WHAT WE CANNOT LEAVE BEHIND",
        "The wish for another beginning can grow from regret, love, and things left unfinished.",
        "If you could start over, would you keep the memories that once hurt you?"
      ]
    },

    divine: {
      question: "WHY DO WE HOPE JUSTICE EXISTS BEYOND DEATH?",
      cue: "FAIRNESS / ORDER / BELIEF",
      description: "When life feels unfair, the idea of a final judgment can offer meaning.",
      log: [
        "THE HOPE FOR JUSTICE",
        "Across cultures, people have imagined a moral order that continues beyond death.",
        "What do these beliefs reveal about our desire for fairness in life?"
      ]
    },

    parallel: {
      question: "WHO MIGHT YOU HAVE BEEN IF YOU HAD CHOSEN DIFFERENTLY?",
      cue: "CHOICE / POSSIBILITY / REGRET",
      description: "Imagining another life can reveal the possibilities we still wonder about.",
      log: [
        "THE LIVES WE DID NOT LIVE",
        "We sometimes imagine versions of ourselves who took the paths we left behind.",
        "Why do the choices we never made continue to matter to us?"
      ]
    },

    reincarnation: {
      question: "DOES AN ENDING HAVE TO MEAN DISAPPEARANCE?",
      cue: "CONTINUITY / CHANGE / RETURN",
      description: "The idea of rebirth gives life a shape that may continue beyond one ending.",
      log: [
        "A LIFE THAT CONTINUES",
        "Ideas of reincarnation imagine existence as a cycle rather than a single straight line.",
        "What is comforting about imagining that life can begin in another form?"
      ]
    },

    nothingness: {
      question: "WHAT IF THERE IS NOTHING AFTER DEATH?",
      cue: "ABSENCE / FINITUDE / THE PRESENT",
      description: "Not everyone believes something follows death. What does an ending mean to us?",
      log: [
        "IF NOTHING REMAINS",
        "Some understand death as the end of awareness, without another world waiting beyond it.",
        "If our time is finite, what gives the present moment its value?"
      ]
    },

    data: {
      question: "IF YOUR MEMORIES SURVIVE, IS THAT STILL YOU?",
      cue: "IDENTITY / MEMORY / PRESENCE",
      description: "Digital traces can remain after a person is gone. Is being remembered the same as continuing to exist?",
      log: [
        "WHAT REMAINS OF A PERSON?",
        "Technology can preserve voices, images, and stories long after a life has ended.",
        "But is preserving someone's data the same as preserving that person?"
      ]
    }
  };

  Object.entries(meanings).forEach(([id, item]) => {
    if (worlds[id]) {
      worlds[id].description = item.description;
    }
    if (worldLogs[id]) {
      worldLogs[id] = item.log;
    }
  });

  const title = document.getElementById("world-title");
  const intro = document.querySelector(
    "#world-detail .world-intro"
  );

  if (!title || !intro) return;

  const panel = document.createElement("div");
  panel.className = "wlb-world-question";

  panel.innerHTML = `
    <span class="wlb-question-index"></span>
    <strong class="wlb-question-text"></strong>
    <span class="wlb-question-cue"></span>
  `;

  title.insertAdjacentElement("afterend", panel);

  const ids = [
    "rebirth",
    "divine",
    "parallel",
    "reincarnation",
    "nothingness",
    "data"
  ];

  document.querySelectorAll(".continent[data-world]")
    .forEach(button => {

      button.addEventListener("click", () => {
        const id = button.dataset.world;
        const item = meanings[id];

        if (!item) return;

        document.getElementById("world-detail")
          .dataset.narrativeWorld = id;

        panel.querySelector(".wlb-question-index")
          .textContent =
            `A QUESTION TO CARRY / ${String(
              ids.indexOf(id) + 1
            ).padStart(2, "0")}`;

        panel.querySelector(".wlb-question-text")
          .textContent = item.question;

        panel.querySelector(".wlb-question-cue")
          .textContent = item.cue;
      });
    });
})();

/* ===========================================
   FINAL MESSAGE / AFTER THE SIX WORLDS
   Original eye animation stays unchanged.
=========================================== */

(() => {
  const ending = document.getElementById("eye-ending");
  if (!ending) return;

  const changeText = (selector, value) => {
    const element = ending.querySelector(selector);
    if (element) element.textContent = value;
  };

  changeText(
    ".eye-header span:last-child",
    "SIX WAYS TO IMAGINE THE UNKNOWN"
  );

  changeText(
    ".eye-kicker",
    "SIX WORLDS. SIX POSSIBILITIES."
  );

  changeText(
    ".eye-center h2",
    "WHAT WERE WE REALLY LOOKING FOR?"
  );

  changeText(
    ".eye-hint",
    "THE UNKNOWN REMAINS."
  );

  const message = ending.querySelector(".eye-message");

  if (message) {
    message.innerHTML = `
      The worlds we imagine beyond death may reveal<br>
      what we hope for, fear, and value in life.
    `;

    if (!ending.querySelector(".wlb-eye-final-question")) {
      const question = document.createElement("p");

      question.className = "wlb-eye-final-question";

      question.textContent =
        "WHEN YOU OPEN YOUR EYES AGAIN, WHAT WILL MATTER TO YOU?";

      message.insertAdjacentElement("afterend", question);
    }
  }

  changeText(
    ".eye-footer span:last-child",
    "THE UNKNOWN / THE PRESENT"
  );
})();


/* ================================================================
   FINAL ARCHIVE NORMALIZATION / WORLDS 002—006
   Moves original nodes; preserves all text and button event handlers.
   Does not change unlock conditions, world exploration, or game logic.
   ================================================================ */
(() => {
  const specs = [
    {
      selector: ".dv-archive", index: "002", file: "DIVINE.exe",
      record: "RECORD 02 — THE JUDGMENT",
      labels: ["THE ORIGIN", "THE INTERPRETATION", "WHY WE BELIEVE"]
    },
    {
      selector: ".pl-archive", index: "003", file: "PARALLEL.exe",
      record: "RECORD 03 — ANOTHER LIFE",
      labels: ["THE CHOICE", "THE POSSIBILITY", "THE IMAGINATION"]
    },
    {
      selector: ".rc-archive", index: "004", file: "REINCARNATION.exe",
      record: "RECORD 04 — THE CYCLE OF LIFE",
      labels: ["THE CYCLE", "THE INTERPRETATION", "ANOTHER FORM", "THE REFLECTION"]
    },
    {
      selector: ".nt-archive", index: "005", file: "NOTHINGNESS.exe",
      record: "RECORD 05 — THE UNKNOWN",
      labels: ["THE END", "THE UNKNOWN", "WHY WE IMAGINE", "THE PRESENT"]
    },
    {
      selector: ".da-archive", index: "006", file: "AFTERLIFE_OS.exe",
      record: "RECORD 06 — DIGITAL MEMORY",
      labels: ["THE MEMORY", "THE IDENTITY", "THE DESIRE TO REMAIN"]
    }
  ];

  function makeElement(tag, className, textContent) {
    const element = document.createElement(tag);
    element.className = className;
    if (textContent !== undefined) element.textContent = textContent;
    return element;
  }

  for (const spec of specs) {
    const archive = document.querySelector(spec.selector);
    if (!archive || archive.classList.contains("wlb-archive")) continue;

    const title = archive.querySelector(":scope > h3");
    const back = archive.querySelector(":scope > button");
    const paragraphNodes = Array.from(archive.children)
      .filter(el => el.tagName === "P");
    const tag = Array.from(archive.children).find(el =>
      el.classList.contains("dv-archive-tag") ||
      el.classList.contains("pl-tag") ||
      el.classList.contains("rc-archive-tag") ||
      el.classList.contains("nt-archive-tag") ||
      el.classList.contains("da-archive-tag")
    );
    const question = paragraphNodes.find(el =>
      el.classList.contains("dv-archive-question") ||
      el.classList.contains("pl-question") ||
      el.classList.contains("rc-question") ||
      el.classList.contains("nt-archive-question") ||
      el.classList.contains("da-question")
    );
    const body = paragraphNodes.filter(el => el !== tag && el !== question);

    // Incomplete markup should be left untouched, never partially rewritten.
    if (!title || !back || !question || body.length !== spec.labels.length) {
      continue;
    }

    const top = makeElement("div", "wlb-archive-top");
    top.append(
      makeElement("span", "", tag?.textContent.trim() || `WORLD ARCHIVE / ${spec.index}`),
      makeElement("span", "", spec.file)
    );

    const banner = makeElement("div", "wlb-archive-banner");
    banner.append(
      makeElement("p", "wlb-banner-record", spec.record),
      title,
      makeElement("span", "wlb-banner-status", "STATUS: ARCHIVE OPEN")
    );

    const grid = makeElement("div", "wlb-archive-grid");
    body.forEach((p, i) => {
      const article = makeElement("article", "wlb-archive-record");
      article.append(
        makeElement(
          "div", "wlb-record-index",
          `${String(i + 1).padStart(2, "0")} / ${spec.labels[i]}`
        ),
        p
      );
      grid.appendChild(article);
    });

    const closing = makeElement("div", "wlb-archive-question");
    closing.append(
      makeElement("span", "", `FINAL QUESTION / ${spec.index}`),
      question
    );

    const footer = makeElement("div", "wlb-archive-bottom");
    footer.append(
      makeElement("span", "", `FILE COMPLETE / ${spec.index}`),
      back
    );

    archive.replaceChildren(top, banner, grid, closing, footer);
    archive.classList.add("wlb-archive");
  }
})();
