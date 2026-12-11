const giftStage = document.querySelector("#gift-stage");
const giftButton = document.querySelector("#gift-button");
const heroCopy = document.querySelector("#hero-copy");
const burstFlowers = ["🌸", "🌺", "🌹", "🌷", "🌼", "🌻", "✿", "❀", "✨"];
let giftOpened = false;

function revealLetter() {
  giftStage.classList.add("is-hidden");
  heroCopy.classList.add("is-visible");
  heroCopy.setAttribute("aria-hidden", "false");
}

function createFlowerBurst() {
  const maxRadius = Math.min(300, Math.max(140, window.innerWidth * 0.42));

  for (let index = 0; index < 36; index += 1) {
    const angle = (index / 36) * Math.PI * 2 + (Math.random() - 0.5) * 0.2;
    const radius = maxRadius * (0.55 + Math.random() * 0.45);
    const flower = document.createElement("span");
    flower.className = "burst-flower";
    flower.setAttribute("aria-hidden", "true");
    flower.textContent = burstFlowers[Math.floor(Math.random() * burstFlowers.length)];
    flower.style.setProperty("--burst-x", `${Math.cos(angle) * radius}px`);
    flower.style.setProperty("--burst-y", `${Math.sin(angle) * radius * 0.82}px`);
    flower.style.setProperty("--burst-size", `${1.1 + Math.random() * 1.2}rem`);
    flower.style.setProperty("--burst-delay", `${Math.random() * 140}ms`);
    flower.style.setProperty("--burst-rotation", `${Math.round(Math.random() * 300 - 150)}deg`);
    giftButton.append(flower);
  }
}

function openGift() {
  if (giftOpened) return;
  giftOpened = true;
  giftButton.setAttribute("aria-disabled", "true");
  giftButton.setAttribute("aria-label", "Opening your surprise");

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    revealLetter();
    return;
  }

  giftButton.classList.add("is-shaking");

  window.setTimeout(() => {
    giftButton.classList.remove("is-shaking");
    giftButton.classList.add("is-exploding");
    createFlowerBurst();
  }, 560);

  window.setTimeout(revealLetter, 1750);
}

giftButton.addEventListener("click", openGift);

const petalLayer = document.querySelector(".petal-layer");
const petalCharacters = ["✿", "❀", "✧", "✦"];

for (let index = 0; index < 30; index += 1) {
  const petal = document.createElement("span");
  const duration = 14 + Math.random() * 18;
  petal.className = "petal";
  petal.setAttribute("aria-hidden", "true");
  petal.textContent = petalCharacters[index % petalCharacters.length];
  petal.style.left = `${Math.random() * 100}%`;
  petal.style.setProperty("--size", `${0.45 + Math.random() * 0.9}rem`);
  petal.style.setProperty("--blur", `${Math.random() * 1.4}px`);
  petal.style.setProperty("--duration", `${duration}s`);
  petal.style.setProperty("--delay", `${-Math.random() * duration}s`);
  petal.style.setProperty("--sway", `${Math.round(Math.random() * 140 - 70)}px`);
  petalLayer.append(petal);
}

const revealElements = document.querySelectorAll(".reveal");
const revealObserver = new IntersectionObserver(
  (entries, observer) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add("is-visible");
      observer.unobserve(entry.target);
    }
  },
  { threshold: 0.14 },
);

for (const element of revealElements) {
  revealObserver.observe(element);
}

const flowerMeaning = document.querySelector("#flower-meaning");
const gardenFlowers = document.querySelectorAll(".garden-flower");

for (const flower of gardenFlowers) {
  const showMeaning = () => {
    flowerMeaning.textContent = flower.dataset.meaning;
    flowerMeaning.classList.add("is-visible");
  };
  flower.addEventListener("mouseenter", showMeaning);
  flower.addEventListener("focus", showMeaning);
  flower.addEventListener("click", showMeaning);
}

const photoDialog = document.querySelector("#photo-dialog");
const dialogImage = photoDialog.querySelector("img");
const closeDialog = photoDialog.querySelector(".dialog-close");

for (const photoButton of document.querySelectorAll(".photo-button")) {
  photoButton.addEventListener("click", () => {
    const image = photoButton.querySelector("img");
    dialogImage.src = image.src;
    dialogImage.alt = image.alt;
    photoDialog.showModal();
  });
}

closeDialog.addEventListener("click", () => photoDialog.close());
photoDialog.addEventListener("click", (event) => {
  if (event.target === photoDialog) photoDialog.close();
});
photoDialog.addEventListener("close", () => {
  dialogImage.removeAttribute("src");
});

const audio = document.querySelector("#audio");
const musicPlayer = document.querySelector(".music-player");
const playerToggleButton = document.querySelector("#player-toggle");
const playerContent = document.querySelector("#music-player-content");
const playButton = document.querySelector("#play-track");
const chooseTrackButton = document.querySelector("#choose-track");
const audioFileInput = document.querySelector("#audio-file");
const progress = document.querySelector("#track-progress");
const elapsedTime = document.querySelector("#elapsed-time");
const trackDuration = document.querySelector("#track-duration");
const trackTitle = document.querySelector("#track-title");
const trackArtist = document.querySelector("#track-artist");
const playerNote = document.querySelector("#player-note");
const volumeButton = document.querySelector("#volume-button");
let currentObjectUrl = "";

playerToggleButton.addEventListener("click", () => {
  const isOpen = musicPlayer.classList.toggle("is-open");
  playerToggleButton.setAttribute("aria-expanded", String(isOpen));
  playerToggleButton.setAttribute(
    "aria-label",
    isOpen ? "Tutup pemutar musik" : "Buka pemutar musik",
  );
  playerContent.inert = !isOpen;
  playerContent.setAttribute("aria-hidden", String(!isOpen));
});

function formatTime(seconds) {
  if (!Number.isFinite(seconds)) return "0:00";
  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = Math.floor(seconds % 60);
  return `${minutes}:${String(remainingSeconds).padStart(2, "0")}`;
}

function updateProgress() {
  const ratio = audio.duration ? (audio.currentTime / audio.duration) * 100 : 0;
  progress.value = String(audio.currentTime || 0);
  progress.style.background = `linear-gradient(90deg, var(--rose) 0%, var(--rose) ${ratio}%, #59434c ${ratio}%, #59434c 100%)`;
  elapsedTime.textContent = formatTime(audio.currentTime);
}

function setPlayingState(isPlaying) {
  musicPlayer.classList.toggle("is-playing", isPlaying);
  playButton.setAttribute(
    "aria-label",
    isPlaying ? "Pause music" : "Play music",
  );
}

function chooseAudioFile() {
  audioFileInput.click();
}

playButton.addEventListener("click", async () => {
  if (!audio.src) {
    chooseAudioFile();
    return;
  }
  if (audio.paused) {
    try {
      await audio.play();
    } catch (error) {
      playerNote.textContent =
        "Tidak bisa memutar. Coba Live Server atau pilih file audio lain.";
      setPlayingState(false);
    }
  } else {
    audio.pause();
  }
});

chooseTrackButton.addEventListener("click", chooseAudioFile);

audioFileInput.addEventListener("change", () => {
  const [file] = audioFileInput.files;
  if (!file) return;
  if (!file.type.startsWith("audio/")) {
    playerNote.textContent = "Pilih file audio dengan format yang didukung.";
    return;
  }

  if (currentObjectUrl) URL.revokeObjectURL(currentObjectUrl);
  currentObjectUrl = URL.createObjectURL(file);
  audio.src = currentObjectUrl;
  audio.load();
  trackTitle.textContent = file.name.replace(/\.[^.]+$/, "");
  trackArtist.textContent = "your music";
  playerNote.textContent = "Memuat musik...";
  musicPlayer.classList.add("has-audio");
  audio.play().catch(() => {
    playerNote.textContent = "Tekan putar untuk memulai musik.";
    musicPlayer.classList.remove("is-playing", "has-audio");
  });
});

audio.addEventListener("loadedmetadata", () => {
  progress.max = String(audio.duration);
  progress.disabled = false;
  trackDuration.textContent = formatTime(audio.duration);
  playerNote.textContent = "";
});

audio.addEventListener("timeupdate", updateProgress);
audio.addEventListener("play", () => setPlayingState(true));
audio.addEventListener("pause", () => setPlayingState(false));
audio.addEventListener("ended", () => {
  setPlayingState(false);
  audio.currentTime = 0;
  updateProgress();
});
audio.addEventListener("error", () => {
  musicPlayer.classList.remove("has-audio");
  playerNote.textContent =
    "Audio gagal dimuat. Coba Live Server atau pilih file audio lain.";
});

progress.addEventListener("input", () => {
  if (!Number.isFinite(audio.duration)) return;
  audio.currentTime = Number(progress.value);
  updateProgress();
});

volumeButton.addEventListener("click", () => {
  audio.muted = !audio.muted;
  volumeButton.setAttribute("aria-pressed", String(audio.muted));
  volumeButton.setAttribute(
    "aria-label",
    audio.muted ? "Turn volume on" : "Mute music",
  );
});

window.addEventListener("beforeunload", () => {
  if (currentObjectUrl) URL.revokeObjectURL(currentObjectUrl);
});
