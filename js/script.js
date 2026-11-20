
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
