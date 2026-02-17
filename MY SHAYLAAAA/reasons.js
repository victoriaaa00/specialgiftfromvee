const reasons = [
  "💙 You always listen, even when I ramble.",
  "💙 You make me feel safe when everything feels like too much.",
  "💙 Your hugs feel like home.",
  "💙 You remember the little things I say.",
  "💙 You make me laugh even when I don’t want to smile.",
  "💙 You support my dreams without question.",
  "💙 Your voice calms my anxiety.",
  "💙 You show up when it really matters.",
  "💙 I love how you look at me like I’m your whole world.",
  "💙 You make my ordinary days feel special.",
  "💙 You never judge me when I’m being myself.",
  "💙 You’re patient with me, even when I’m complicated.",
  "💙 You love me even on my bad days.",
  "💙 You bring out the best version of me.",
  "💙 I trust you with my heart completely.",
  "💙 You remind me I’m not alone in this world.",
  "💙 You believe in me when I doubt myself.",
  "💙 I can always count on your honesty.",
  "💙 You're my safe space.",
  "💙 You love me in ways I didn’t even know I needed."
];

const list = document.getElementById("reasons-list");

let i = 0;
function typeReason() {
  if (i < reasons.length) {
    const li = document.createElement("li");
    li.textContent = reasons[i];
    list.appendChild(li);
    requestAnimationFrame(() => li.classList.add("visible"));
    i++;
    setTimeout(typeReason, 1000);
  }
}
typeReason();

// Music toggle
const music = document.getElementById("bg-music");
const toggle = document.getElementById("music-toggle");

toggle.addEventListener("click", () => {
  if (music.paused) {
    music.play();
    toggle.textContent = "⏸";
  } else {
    music.pause();
    toggle.textContent = "▶";
  }
});