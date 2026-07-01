console.log("SCRIPT RUNNING OK");

let current = 0;

const words = ["SHINE","OCEAN","HEART","WORLD"];

const msgs = [
  "You are my light.",
  "You calm my storms.",
  "You live in my heart.",
  "You became my world."
];

/* 🔥 SAFE INIT (THIS FIXES YOUR BEGIN BUTTON ISSUE) */
function init(){
  const beginBtn = document.getElementById("beginBtn");
  const guessBtn = document.getElementById("guessBtn");
  const hintBtn = document.getElementById("hintBtn");
  const nextBtn = document.getElementById("nextBtn");

  if(beginBtn) beginBtn.onclick = startGame;
  if(guessBtn) guessBtn.onclick = submitGuess;
  if(hintBtn) hintBtn.onclick = showHint;
  if(nextBtn) nextBtn.onclick = next;
}

/* run no matter what */
if(document.readyState === "loading"){
  document.addEventListener("DOMContentLoaded", init);
} else {
  init();
}

/* SCREEN SWITCH */
function show(id){
  document.querySelectorAll(".screen").forEach(s=>s.classList.remove("active"));
  const el = document.getElementById(id);
  if(el) el.classList.add("active");
}

/* START GAME */
function startGame(){
  console.log("BEGIN CLICKED");
  current = 0;
  show("game");
  render();
}

/* BOARD */
function render(){
  const board = document.getElementById("board");
  if(!board) return;

  board.innerHTML = "";

  words.forEach((w,i)=>{
    const row = document.createElement("div");

    for(let j=0;j<5;j++){
      const t = document.createElement("span");
      t.innerText = i < current ? w[j] : "□";
      row.appendChild(t);
    }

    board.appendChild(row);
  });

  const p = document.getElementById("progress");
  if(p) p.innerText = `Memory ${current+1}/4`;
}

/* GUESS */
function submitGuess(){
  const input = document.getElementById("guessInput");
  if(!input) return;

  const val = input.value.toUpperCase();

  if(val !== words[current]){
    shake();
    return;
  }

  showMessage();
}

/* MESSAGE */
function showMessage(){
  show("message");

  const title = document.getElementById("wordTitle");
  const text = document.getElementById("msgText");

  title.innerText = words[current];
  text.innerText = "";

  let i = 0;
  const interval = setInterval(()=>{
    text.innerText += msgs[current][i];
    i++;
    if(i >= msgs[current].length) clearInterval(interval);
  },30);
}

/* NEXT */
function next(){
  current++;

  if(current >= words.length){
    finalScene();
    return;
  }

  show("game");
  render();
}

/* HINT */
function showHint(){
  const hint = document.getElementById("hintText");
  if(hint) hint.innerText = "Starts with " + words[current][0];
}

/* FINAL */
function finalScene(){
  show("final");

  const box = document.getElementById("typed");
  if(!box) return;

  const text = `
I didn't build this for attention.

I built it because you exist.

And that changed everything.

❤️ your loser
`;

  box.innerHTML = "";

  let i = 0;
  const interval = setInterval(()=>{
    const ch = text[i];
    box.innerHTML += ch === "\n" ? "<br>" : ch;
    i++;

    if(i >= text.length) clearInterval(interval);
  },35);
}

/* SHAKE */
function shake(){
  const g = document.getElementById("game");
  if(!g) return;

  g.style.transform = "translateX(-6px)";
  setTimeout(()=>g.style.transform="translateX(6px)",80);
  setTimeout(()=>g.style.transform="translateX(0)",160);
}