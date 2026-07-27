// SCREEN CONTROL
let screens = document.querySelectorAll(".screen");
let current = 0;

function nextScreen(){
screens[current].classList.remove("active");
current++;

if(current >= screens.length){
current = screens.length - 1;
}

screens[current].classList.add("active");
}

// 🎵 AUTO MUSIC (first click = auto start)
let music = new Audio("music.mp3");
music.loop = true;
music.volume = 0.5;

let started = false;

document.addEventListener("click", function(){

if(!started){
music.play().catch(()=>{});
started = true;
}

});