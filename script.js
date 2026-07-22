// =============================
// ELEMENTS
// =============================

const openBtn = document.getElementById("openBtn");
const gift = document.getElementById("gift");
const lid = document.querySelector(".gift-lid");

const hero = document.getElementById("hero");
const surprise = document.getElementById("surprise");

const typing = document.getElementById("typing");

const albumArt = document.getElementById("albumArt");


const book=document.getElementById("book");

// =============================
// HIDE SURPRISE
// =============================

surprise.style.display = "none";



// =============================
// LETTER
// =============================

const message = `Happy Birthday Zoya ❤️

I hope today brings you countless smiles,
beautiful memories and endless happiness.

Thank you for being such a wonderful best friend.

May Allah always protect you,
guide you,
and bless you with success.

Stay happy.
Stay blessed.
Keep smiling forever.

Happy Birthday once again.

❤️

— Faheem`;



// =============================
// OPEN GIFT
// =============================

openBtn.addEventListener("click", () => {

    openBtn.disabled = true;

    // Open Lid
    gift.classList.add("open");

    lid.style.transform =
    "translateY(-110px) rotate(-25deg) rotateZ(-12deg)";

    // Small animation
    gift.style.filter="drop-shadow(0 0 40px hotpink)";

    createConfetti();
    

    setTimeout(() => {

        hero.style.opacity="0";

        setTimeout(()=>{

        hero.style.display="none";

        },700);

        surprise.style.display="block";

        setTimeout(()=>{

        book.classList.add("show");

        },200);

        window.scrollTo({
        top:surprise.offsetTop-30,
        behavior:"smooth"
        });

        setTimeout(()=>{

          document
          .getElementById("typing")
          .classList.add("show");

          typeWriter();

        },1200);

    }, 1200);

});



// =============================
// TYPE WRITER
// =============================

function typeWriter(){

    typing.innerHTML="";

    let i=0;

    function type(){

        if(i<message.length){

            typing.innerHTML += message.charAt(i);

            i++;

            setTimeout(type,35);

        }

    }

    type();

}



// =============================


/*==============================
PREMIUM PLAYER
==============================*/

const audio = document.getElementById("music");

const playPause=document.getElementById("playPause");

const progress=document.getElementById("progress");

const volume=document.getElementById("volume");

const currentTime = document.getElementById("currentTime");

const duration = document.getElementById("duration");

playPause.onclick=()=>{

if(audio.paused){

audio.play();

playPause.innerHTML="⏸";

albumArt.classList.add("playing");

}else{

audio.pause();

playPause.innerHTML="▶";

albumArt.classList.remove("playing");

}

};

function formatTime(sec){

const m=Math.floor(sec/60);
const s=Math.floor(sec%60);

return `${m}:${s.toString().padStart(2,"0")}`;

}

audio.addEventListener("loadedmetadata",()=>{

duration.textContent=formatTime(audio.duration);

});

audio.addEventListener("timeupdate",()=>{

progress.value=
(audio.currentTime/audio.duration)*100||0;

currentTime.textContent=
formatTime(audio.currentTime);

});

progress.oninput=()=>{

audio.currentTime=

(progress.value/100)*audio.duration;

};

volume.oninput=()=>{

audio.volume=volume.value;

};

audio.addEventListener("ended",()=>{

albumArt.classList.remove("playing");
playPause.innerHTML="▶";

});


// =============================
// CONFETTI
// =============================

function createConfetti(){

    const emojis=["🎉","✨","💖","💕","🎊","🎈"];

    for(let i=0;i<100;i++){

        const item=document.createElement("div");

        item.innerHTML=emojis[Math.floor(Math.random()*emojis.length)];

        item.style.position="fixed";

        item.style.left=Math.random()*100+"vw";

        item.style.top="-50px";

        item.style.fontSize=(20+Math.random()*20)+"px";

        item.style.transition="4s linear";

        item.style.zIndex="9999";

        document.body.appendChild(item);

        setTimeout(()=>{

            item.style.top="110vh";

            item.style.transform="rotate(720deg)";

        },50);

        setTimeout(()=>{

            item.remove();

        },4500);

    }

}



// =============================
// PHOTO CLICK EFFECT
// =============================

document.querySelectorAll(".photo").forEach(photo=>{

    photo.addEventListener("click",()=>{

        photo.style.transform="scale(1.05)";

        setTimeout(()=>{

            photo.style.transform="scale(1)";

        },250);

    });

});



// =============================
// AUTO FLAME EFFECT
// =============================

const flame=document.querySelector(".flame");

if(flame){

setInterval(()=>{

flame.style.transform="translateX(-50%) scale(1.15)";

setTimeout(()=>{

flame.style.transform="translateX(-50%) scale(.9)";

},300);

},700);

}
window.addEventListener("load",()=>{

const loader=document.getElementById("loader");

setTimeout(()=>{

loader.style.opacity="0";

loader.style.visibility="hidden";

},2500);

});
/*==========================
LIGHTBOX
==========================*/

const photos=document.querySelectorAll(".photo img");

const lightbox=document.getElementById("lightbox");

const lightboxImg=document.getElementById("lightboxImg");

const closeBtn=document.getElementById("closeLightbox");

const prev=document.getElementById("prevPhoto");

const next=document.getElementById("nextPhoto");

let current=0;

photos.forEach((img,index)=>{

img.addEventListener("click",()=>{

current=index;

showPhoto();

});

});

function showPhoto(){

lightbox.classList.add("active");

lightboxImg.src=photos[current].src;

}

closeBtn.onclick=()=>{

lightbox.classList.remove("active");

};

next.onclick=()=>{

current=(current+1)%photos.length;

showPhoto();

};

prev.onclick=()=>{

current=(current-1+photos.length)%photos.length;

showPhoto();

};

lightbox.onclick=(e)=>{

if(e.target===lightbox){

lightbox.classList.remove("active");

}

};
/*==========================
BLOW CANDLE
==========================*/

const smoke=document.querySelector(".smoke");

const wish=document.getElementById("wishMsg");

flame.style.cursor="pointer";

flame.addEventListener("click",()=>{

flame.style.display="none";

smoke.classList.add("show");

wish.classList.add("show");

createConfetti();

startFireworks();

});
/*==================================
SCROLL REVEAL
==================================*/

const reveals=document.querySelectorAll(

".reveal,.reveal-left,.reveal-right,.reveal-zoom"

);

function revealScroll(){

const trigger=window.innerHeight*0.85;

reveals.forEach(el=>{

const top=el.getBoundingClientRect().top;

if(top<trigger){

el.classList.add("active");

}

});

}

window.addEventListener("scroll",revealScroll);

window.addEventListener("load",revealScroll);

document.querySelectorAll(".photo").forEach((photo,index)=>{

photo.style.transitionDelay=(index*0.15)+"s";

});
/*==========================
FIREWORKS
==========================*/

const fwCanvas=document.getElementById("fireworks");
const fwCtx=fwCanvas.getContext("2d");

let particles=[];

function resizeFireworks(){

fwCanvas.width=window.innerWidth;
fwCanvas.height=window.innerHeight;

}

resizeFireworks();

window.addEventListener("resize",resizeFireworks);

function createFirework(x,y){

for(let i=0;i<80;i++){

particles.push({

x,

y,

dx:(Math.random()-0.5)*8,

dy:(Math.random()-0.5)*8,

life:100,

size:Math.random()*3+2,

color:`hsl(${Math.random()*360},100%,60%)`

});

}

}

function animateFireworks(){

fwCtx.clearRect(0,0,fwCanvas.width,fwCanvas.height);

particles.forEach((p,index)=>{

p.x+=p.dx;

p.y+=p.dy;

p.dy+=0.03;

p.life--;

fwCtx.beginPath();

fwCtx.arc(p.x,p.y,p.size,0,Math.PI*2);

fwCtx.fillStyle=p.color;

fwCtx.fill();

if(p.life<=0){

particles.splice(index,1);

}

});

requestAnimationFrame(animateFireworks);

}

animateFireworks();

function startFireworks(){

fwCanvas.classList.add("show");

let count=0;

const interval=setInterval(()=>{

createFirework(

Math.random()*fwCanvas.width,

Math.random()*fwCanvas.height/2

);

count++;

if(count>12){

clearInterval(interval);

setTimeout(()=>{

fwCanvas.classList.remove("show");

},5000);

}

},350);

}
/*==================================
FLOATING SPARKLES
==================================*/

for(let i=0;i<40;i++){

const s=document.createElement("div");

s.className="sparkle";

s.style.left=Math.random()*100+"%";

s.style.top=Math.random()*100+"%";

s.style.animationDelay=Math.random()*6+"s";

document.body.appendChild(s);

}
/*==========================
GRAND FINALE
==========================*/

const finale=document.getElementById("grandFinale");

const finalSection=document.getElementById("final");

let finalePlayed=false;

window.addEventListener("scroll",()=>{

if(finalePlayed) return;

const top=finalSection.getBoundingClientRect().top;

if(top<window.innerHeight*0.6){

finalePlayed=true;

startGrandFinale();

}

});

function startGrandFinale(){

finale.classList.add("show");

startFireworks();

createConfetti();

for(let i=0;i<25;i++){

setTimeout(createBalloon,i*250);

setTimeout(createPetal,i*180);

}

}

function createBalloon(){

const b=document.createElement("div");

b.className="balloon";

b.innerHTML=["🎈","🎈","🎈"][

Math.floor(Math.random()*3)

];

b.style.left=Math.random()*100+"vw";

b.style.fontSize=(35+Math.random()*30)+"px";

document.body.appendChild(b);

setTimeout(()=>b.remove(),10000);

}

function createPetal(){

const p=document.createElement("div");

p.className="petal";

p.innerHTML="🌹";

p.style.left=Math.random()*100+"vw";

document.body.appendChild(p);

setTimeout(()=>p.remove(),8000);

}