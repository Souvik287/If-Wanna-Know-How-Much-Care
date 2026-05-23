/* FLOATING HEARTS */

const heartsContainer =
document.querySelector('.hearts');

for(let i=0;i<40;i++){

    const heart =
    document.createElement('div');

    heart.classList.add('heart');

    heart.style.left =
    Math.random()*100 + 'vw';

    heart.style.animationDuration =
    (5 + Math.random()*7) + 's';

    heart.style.animationDelay =
    Math.random()*5 + 's';

    heartsContainer.appendChild(heart);
}

/* PAGE FLIP */

const pages =
document.querySelectorAll('.page');

pages.forEach((page)=>{

    page.addEventListener('click',()=>{

        if(!page.classList.contains('flipped')){

            page.classList.add('flipped');

        }

    });

});
/* =========================
MUSIC PLAYER
========================= */

const audio =
document.getElementById('audio');

const playBtn =
document.getElementById('playBtn');

const loopBtn =
document.getElementById('loopBtn');

const progressBar =
document.getElementById('progressBar');

const currentTime =
document.getElementById('currentTime');

const duration =
document.getElementById('duration');

/* =========================
PLAY / PAUSE
========================= */

playBtn.addEventListener('click',()=>{

    if(audio.paused){

        audio.play();

        playBtn.classList.add('pause');

    }else{

        audio.pause();

        playBtn.classList.remove('pause');
    }

});

/* =========================
LOOP
========================= */

loopBtn.addEventListener('click',()=>{

    audio.loop = !audio.loop;

    loopBtn.classList.toggle('active');

});

/* =========================
LOAD SONG DURATION
========================= */

audio.addEventListener('loadedmetadata',()=>{

    progressBar.max =
    audio.duration;

    duration.textContent =
    formatTime(audio.duration);

});

/* =========================
UPDATE PROGRESS
========================= */

audio.addEventListener('timeupdate',()=>{

    progressBar.value =
    audio.currentTime;

    currentTime.textContent =
    formatTime(audio.currentTime);

});

/* =========================
SEEK BAR
========================= */

progressBar.addEventListener('input',()=>{

    audio.currentTime =
    progressBar.value;

});

/* =========================
FORMAT TIME
========================= */

function formatTime(time){

    const minutes =
    Math.floor(time / 60);

    let seconds =
    Math.floor(time % 60);

    if(seconds < 10){

        seconds = `0${seconds}`;
    }

    return `${minutes}:${seconds}`;
}

/* =========================
SONG ENDED
========================= */

audio.addEventListener('ended',()=>{

    playBtn.classList.remove('pause');

});
/* =========================
HEART ARC ANIMATION
ADD THIS BELOW YOUR CURRENT JS
========================= */

const heartArc =
document.querySelector('.heart-arc');

const allPages =
document.querySelectorAll('.page');

let heartAnimationStarted = false;

/* START ON LAST PAGE */

allPages[allPages.length - 1]
.addEventListener('click',()=>{

    if(!heartAnimationStarted){

        heartAnimationStarted = true;

        /* TRIGGER ANIMATION */
        heartArc.classList.add('show-arc');
    }

});