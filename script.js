// PAGE NAVIGATION
function showPage(pageId){
  document.querySelectorAll('.page').forEach(p => p.classList.add('hidden'));
  const page = document.getElementById(pageId);
  if(page) page.classList.remove('hidden');
}

// ----------------------------
// MOOD + HABITS
// ----------------------------
let moods = JSON.parse(localStorage.getItem("moodHistory")) || [3,3,3,3,3,3,3];
let habits = JSON.parse(localStorage.getItem("habits")) || [false,false,false];
let premiumUnlocked = JSON.parse(localStorage.getItem("premium")) || false;

function setMood(level){
  moods.shift();
  moods.push(level);
  localStorage.setItem("moodHistory", JSON.stringify(moods));
  updateGraph();
  updateFlower();
}

function saveHabits(){
  let boxes = document.querySelectorAll('.habits input[type=checkbox]');
  habits = Array.from(boxes).map(box => box.checked);
  localStorage.setItem("habits", JSON.stringify(habits));
  updateFlower();
}

function updateFlower(){
  const flower = document.getElementById('flower');
  const message = document.getElementById('message');
  let mood = moods[moods.length-1];
  let completedHabits = habits.filter(h => h).length;
  const flowers = premiumUnlocked ? ["🥀","🌱","🌷","🌸","🌼","💮","🌺"] : ["🥀","🌱","🌷","🌸","🌼"];
  flower.textContent = flowers[Math.min(mood+completedHabits-1, flowers.length-1)];
  message.textContent = "Keep going! 🌸";
}

// ----------------------------
// MOOD GRAPH
// ----------------------------
const graph = document.getElementById('graph');
function updateGraph(){
  if (!graph) return;
  graph.innerHTML = "";
  for (let i = 0; i < 7; i++){
    let level = moods[i] || 3;
    let div = document.createElement("div");
    const flowers = premiumUnlocked ? ["🥀","🌱","🌷","🌸","🌼","💮","🌺"] : ["🥀","🌱","🌷","🌸","🌼"];
    div.textContent = flowers[level-1];
    div.style.transform = `translateY(${(5-level)*15}px)`;
    graph.appendChild(div);
  }
}
updateGraph();

// ----------------------------
// JOURNAL
// ----------------------------
const journalEntry = document.getElementById("journalEntry");
if(journalEntry){
  journalEntry.value = localStorage.getItem("journal") || "";
  journalEntry.addEventListener("input", () => {
    localStorage.setItem("journal", journalEntry.value);
  });
}

// ----------------------------
// GRATITUDE
// ----------------------------
["gratitude1","gratitude2","gratitude3"].forEach(id=>{
  const el = document.getElementById(id);
  if(el){
    el.value = localStorage.getItem(id) || "";
    el.addEventListener("input", () => {
      localStorage.setItem(id, el.value);
    });
  }
});

// ----------------------------
// BUNNY HELPER
// ----------------------------
const bunnyTasks = [
  "Drink a glass of water 💧",
  "Stretch for 5 minutes 🧘‍♀️",
  "Write down 1 thing you’re grateful for 🌸",
  "Take a short walk outside 🚶‍♂️",
  "Smile at yourself in the mirror 😄",
  "Do 1 small kind thing for someone 🐰",
  "Take a deep breath and relax 🌿"
];
const bunnyMessage = document.getElementById("bunnyMessage");
const bunnyButton = document.getElementById("bunnyButton");
const completeButton = document.getElementById("completeButton");
const confettiCanvas = document.getElementById("bunnyConfetti");
const bunnyImage = document.getElementById("bunnyImage");
const bunnyEmoji = document.getElementById("bunnyEmoji");
let currentTaskIndex = 0;

function showTask() {
  currentTaskIndex = Math.floor(Math.random() * bunnyTasks.length);
  bunnyMessage.textContent = bunnyTasks[currentTaskIndex];
  animateBunny();
}

function animateBunny() {
  const element = bunnyImage && bunnyImage.style.display !== "none" ? bunnyImage : bunnyEmoji;
  element.style.transition = "transform 0.3s";
  if(premiumUnlocked){
    element.style.transform = "scale(1.5) rotate(10deg)";
  } else {
    element.style.transform = "scale(1.2)";
  }
  setTimeout(() => { element.style.transform = "scale(1) rotate(0deg)"; }, 300);
}

function showConfetti() {
  if (!confettiCanvas) return;
  const ctx = confettiCanvas.getContext("2d");
  confettiCanvas.width = window.innerWidth;
  confettiCanvas.height = window.innerHeight;

  let confettiPieces = [];
  for (let i = 0; i < 50; i++) {
    confettiPieces.push({
      x: Math.random() * confettiCanvas.width,
      y: Math.random() * confettiCanvas.height,
      r: Math.random() * 6 + 2,
      dx: (Math.random() - 0.5) * 2,
      dy: Math.random() * 3 + 2,
      color: `hsl(${Math.random() * 360}, 70%, 80%)`
    });
  }

  let frame = 0;
  function animate() {
    frame++;
    ctx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
    confettiPieces.forEach(p => {
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fill();
      p.x += p.dx;
      p.y += p.dy;
      if (p.y > confettiCanvas.height) p.y = 0;
    });
    if (frame < 50) requestAnimationFrame(animate);
    else ctx.clearRect(0,0,confettiCanvas.width, confettiCanvas.height);
  }
  animate();
}

if(bunnyButton) bunnyButton.addEventListener("click", showTask);
if(completeButton) completeButton.addEventListener("click", () => {
  showConfetti();
  bunnyMessage.textContent = "Yay! 🌸 You completed it!";
});

// ----------------------------
// PREMIUM SUPPORT
// ----------------------------
const supportButton = document.getElementById("supportButton");
if(supportButton){
  supportButton.addEventListener("click", () => {
    if(premiumUnlocked) return;
    premiumUnlocked = true;
    localStorage.setItem("premium", true);
    document.body.classList.add("premium");
    updateFlower();
    updateGraph();

    // Confetti effect for Premium
    const confettiCanvas = document.createElement("canvas");
    confettiCanvas.style.position = "absolute";
    confettiCanvas.style.top = "0";
    confettiCanvas.style.left = "0";
    confettiCanvas.style.width = "100%";
    confettiCanvas.style.height = "100%";
    confettiCanvas.style.pointerEvents = "none";
    document.body.appendChild(confettiCanvas);
    const ctx = confettiCanvas.getContext("2d");
    confettiCanvas.width = window.innerWidth;
    confettiCanvas.height = window.innerHeight;

    let confettiPieces = [];
    for(let i=0;i<100;i++){
      confettiPieces.push({
        x: Math.random()*confettiCanvas.width,
        y: Math.random()*confettiCanvas.height,
        r: Math.random()*6+2,
        dx: (Math.random()-0.5)*3,
        dy: Math.random()*4+2,
        color: `hsl(${Math.random()*360},70%,80%)`
      });
    }

    let frame=0;
    function animate() {
      frame++;
      ctx.clearRect(0,0,confettiCanvas.width,confettiCanvas.height);
      confettiPieces.forEach(p=>{
        ctx.fillStyle=p.color;
        ctx.beginPath();
        ctx.arc(p.x,p.y,p.r,0,Math.PI*2);
        ctx.fill();
        p.x += p.dx;
        p.y += p.dy;
        if(p.y>confettiCanvas.height) p.y=0;
      });
      if(frame<60) requestAnimationFrame(animate);
      else confettiCanvas.remove();
    }
    animate();

    alert("💖 Thank you! Premium features unlocked!");
  });
}
if(premiumUnlocked){
  document.body.classList.add("premium");
}