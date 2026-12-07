/* =========================
FILE: script.js
========================= */

/* =========================
ELEMENT
========================= */

const intro =
document.querySelector(".intro");

const surprise =
document.getElementById("surprise");

const title =
document.getElementById("typing-title");

const text =
document.getElementById("typing-text");

const fireworks =
document.querySelector(".fireworks");

/* =========================
TEXT
========================= */

const titleText =
"Happy Birthday Sayang 💖";

const messageText =
`panjang umur sehat selalu cantikuu lancar rejekinya yaa, selamat bertambah usia makin sabar selalu kuat doa terbaik buat kamu sayangg, semoga di tahun ini semesta selalu berpihak sama kamu bisa dapetin apa yang kamu selama ini kamu perjuangin, bahagia selamanya sayangg...
selamat menjadi lebih dewasa, semoga selalu di kuatin imanya, dimudahin urusanya, selalu di kasih keselamatan dimana pun kamu berada yaa...
jangan tinggalin solat, ibadahnya jangan lupa selalu bersyukur sayang.
makasih udah lahir ke dunia buat berbagi kebahagiaan hehe, aku beruntung banget punya kamu sayangg.
selalu semangat ngejalanin harinya yaa, tetep jaga kesehatan juga, gaboleh lelah buat perbaiki diri sendiri dari sebelomnya.
yang cantik, hebat cuma sayangkuu ini aku selalu bangga sama kamuu, kamu yang terbaik hari ini, esok dan seterusnya 💕`;

/* =========================
VARIABLE
========================= */

let typingTimeout;
let fireworkInterval;

/* =========================
OPEN GIFT ANIMATION
========================= */

function openGift(){

  const gift =
  document.querySelector(".gift-box");

  // animasi buka
  gift.classList.add("open");

  // efek zoom + glow
  gift.style.transform =
  "scale(1.3)";

  // efek shake dikit
  gift.animate([
    { transform: "scale(1.3) rotate(0deg)" },
    { transform: "scale(1.3) rotate(3deg)" },
    { transform: "scale(1.3) rotate(-3deg)" },
    { transform: "scale(1.3) rotate(0deg)" }
  ],{
    duration:400
  });
  
  /* =========================
HEART BURST
========================= */

const container =
gift.querySelector(".heart-container");

for(let i=0;i<20;i++){

  const heart =
  document.createElement("div");

  heart.classList.add("magic-heart");

  heart.innerHTML = "💖";

  const randomX =
  (Math.random()*300)-150;

  const randomY =
  Math.random()*150;

  heart.style.setProperty(
    "--x",
    randomX + "px"
  );

  heart.style.setProperty(
    "--y",
    randomY + "px"
  );

  heart.style.animationDelay =
  (i * 0.05) + "s";

  container.appendChild(heart);

  setTimeout(()=>{

    heart.remove();

  },2000);

}

  // delay cinematic
  setTimeout(()=>{

    intro.style.display = "none";
    surprise.classList.remove("hidden");

    startTyping();
    startFireworks();

  },1200);

}

/* =========================
BACK BUTTON
========================= */

function goBack(){

  // stop typing
  clearTimeout(typingTimeout);

  // stop fireworks
  clearInterval(fireworkInterval);

  // clear text
  title.innerHTML = "";
  text.innerHTML = "";

  // hide surprise
  surprise.classList.add("hidden");

  // show intro
  intro.style.display = "flex";

  // RESET GIFT
  const gift =
  document.querySelector(".gift-box");

  gift.classList.remove("open");

  gift.style.transform =
  "scale(1)";

}

/* =========================
TYPING EFFECT
========================= */

function startTyping(){

  clearTimeout(typingTimeout);

  title.innerHTML = "";
  text.innerHTML = "";

  let i = 0;
  let j = 0;

  // TITLE
  function typeTitle(){

    if(i < titleText.length){

      title.innerHTML +=
      titleText.charAt(i);

      i++;

      typingTimeout =
      setTimeout(typeTitle,80);

    }

    else{

      setTimeout(typeMessage,400);

    }

  }

  // MESSAGE
  function typeMessage(){

    if(j < messageText.length){

      text.innerHTML +=
      messageText.charAt(j);

      j++;

      typingTimeout =
      setTimeout(typeMessage,35);

    }

  }

  typeTitle();

}

/* =========================
FIREWORKS
========================= */

function createFirework(){

  const x =
  Math.random() * window.innerWidth;

  const y =
  Math.random() * window.innerHeight;

  const colors = [
    "#ff4f9a",
    "#ff80bf",
    "#ffffff",
    "#ffd700"
  ];

  for(let i=0;i<40;i++){

    const particle =
    document.createElement("div");

    particle.classList.add("firework");

    fireworks.appendChild(particle);

    particle.style.left = x + "px";
    particle.style.top = y + "px";

    particle.style.background =
    colors[
      Math.floor(
        Math.random()*colors.length
      )
    ];

    const angle =
    Math.random() * 2 * Math.PI;

    const distance =
    Math.random() * 180;

    particle.style.setProperty(
      "--x",
      Math.cos(angle) * distance + "px"
    );

    particle.style.setProperty(
      "--y",
      Math.sin(angle) * distance + "px"
    );

    setTimeout(()=>{

      particle.remove();

    },1000);

  }

}

function startFireworks(){

  clearInterval(fireworkInterval);

  createFirework();

  fireworkInterval =
  setInterval(createFirework,700);

}

/* =========================
FLOATING TEXT
========================= */

const wishes = [

  "💖 Happy Birthday",
  "💕 I Love You",
  "🌸 Bahagia Terus",
  "✨ Sukses Selalu",
  "💸 Lancar Rejeki",
  "🎓 Semoga Tercapai",
  "💞 Sehat Selalu",
  "🥰 Panjang Umur"

];

/* =========================
CLICK EFFECT
========================= */

document.addEventListener("click",(e)=>{

  // skip tombol
  if(

    e.target.classList.contains("gift-box") ||

    e.target.classList.contains("back-btn")

  ) return;

  // hanya aktif di surprise
  if(
    surprise.classList.contains("hidden")
  ) return;

  const floating =
  document.createElement("div");

  floating.classList.add("floating-text");

  floating.innerHTML =

  wishes[
    Math.floor(
      Math.random()*wishes.length
    )
  ];

  floating.style.left =
  e.clientX + "px";

  floating.style.top =
  e.clientY + "px";

  document.body.appendChild(floating);

  setTimeout(()=>{

    floating.remove();

  },2000);

});

/* =========================
AUTOPLAY MUSIC FIX
========================= */

const music =
document.getElementById("bg-music");

// play saat pertama klik layar
document.addEventListener("click", () => {

  if(music.paused){

    music.play();

  }

},{ once:true });

/* =========================
PARTICLE CURSOR
DESKTOP + MOBILE
========================= */

function createParticle(x,y){

  const particle =
  document.createElement("div");

  particle.classList.add("cursor-particle");

  particle.style.left = x + "px";
  particle.style.top = y + "px";

  document.body.appendChild(particle);

  setTimeout(()=>{

    particle.remove();

  },800);

}

/* =========================
DESKTOP
========================= */

document.addEventListener("mousemove",(e)=>{

  createParticle(
    e.clientX,
    e.clientY
  );

});

/* =========================
MOBILE TOUCH
========================= */

document.addEventListener("touchmove",(e)=>{

  const touch =
  e.touches[0];

  createParticle(
    touch.clientX,
    touch.clientY
  );

});
