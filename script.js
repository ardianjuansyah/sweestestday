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

const authorSignature =
document.querySelector(".author-signature");

const fireworks =
document.querySelector(".fireworks");

/* =========================
TEXT
========================= */

const titleText =
"Happy Birthday Sayang 💖";

const messageText =
`panjang umur, sehat selalu cantikkuu, lancar rezekinya yaa. selamat bertambah usia, makin dewasa, makin sabar, selalu kuat buat menghadapi apa pun. doa terbaik selalu buat kamu sayangg. semoga di taun ini semesta selalu berpihak sama kamu, semoga satu per satu hal yang selama ini kamu perjuangin bisa cepet kamu dapetin. semoga semua keinginan, harapan, impian yang kamu simpen dalam hati bisa cepet terwujud. bahagia selamanya yaa sayangg...

selamat menjadi pribadi yang lebih dewasa. semoga selalu dikuatin imannya, dimudahin segala urusannya, dilancarin setiap langkahnya, selalu dikasih keselamatan di mana pun kamu berada. semoga Allah selalu jagain kamu, dijauhin dari hal-hal buruk, di pertemuin kamu sama banyak hal baik dalam hidup.

jangan tinggalin solat, ibadahnya jangan lupa, selalu belajar buat bersyukur dalam keadaan apa pun yaa sayang. kalau suatu saat hari-harimu ngerasa berat, jangan lupa kalau kamu udah sejauh ini bertahan dan berjuang. kamu hebat, bahkan pas saat kamu sendiri ngerasa belum cukup baik.

makasih udah lahir ke dunia udah hadir buat berbagi banyak kebahagiaan hehe. aku beruntung banget bisa kenal, punya seseorang kayak kamu. makasih udah jadi bagian dari hari-hariku, udah ngasih banyak warna, udah jadi seseorang yang  berarti buat aku.

selalu semangat ngejalanin hari-harinya yaa. tetap jaga kesehatan, jangan terlalu keras sama diri sendiri, jangan lupa istirahat kalok capek. gaboleh lelah buat terus perbaiki diri jadi lebih baik dari sebelomnya. kalau ada sesuatu yang belom berhasil sekarang, nggak apa-apa, masih ada hari esok buat mencoba lagi. jangan pernah ngerasa tertinggal dari siapa pun, karena setiap orang punya waktunya masing-masing.

kalok nanti ada hari di mana kamu ngerasa capek sama semuanya, semoga kamu selalu punya kekuatan buat melewatinya. jangan lupa kalok kamu juga berhak bahagia, berhak istirahat, berhak dapetin hal-hal baik setelah semua usaha yang udah kamu lakuin.

satu hal yang perlu kamu tauk, aku selalu bangga sama kamu. bangga sama semua usaha kamu, sama perjuangan kamu, bahkan sama hal-hal kecil yang mungkin nggak pernah kamu ceritain ke siapa-siapa. nggak harus selalu sempurna buat bisa jadi seseorang yang hebat. buat aku, kamu udah lebih dari cukup.

yang cantik, yang hebat, yang selalu punya tempat spesial di hati aku, cuma sayangkuu ini. semoga aku masih bisa terus liat kamu tumbuh jadi perempuan yang lebih bahagia, lebih kuat, makin dekat sama semua impianmu.

sekali lagi, selamat ulang tahun yaa sayanggg. jangan pernah berhenti jadi diri kamu sendiri, jangan pernah kehilangan senyum cantikmu, jangan lupa kalok ada seseorang yang selalu do'ain hal-hal baik buat kamu.

aku sayang kamu, hari ini, esok, sampe seterusnya. kamu yang terbaik, sekarang, besok, di setiap umur yang akan kamu lewati nanti. bahagia selalu yaa cintakuuu. 💕`;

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
  if(authorSignature){
    authorSignature.classList.remove("show");
  }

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
  if(authorSignature){
    authorSignature.classList.remove("show");
  }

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

      typingTimeout =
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

    else if(authorSignature){

      typingTimeout =
      setTimeout(()=>{

        authorSignature.classList.add("show");

      },300);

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
