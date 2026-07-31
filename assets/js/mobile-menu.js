const mobileMenu = document.getElementById("mobileMenu");

const mobileSidebar = document.getElementById("mobileSidebar");

const mobileOverlay = document.getElementById("mobileOverlay");

const closeMobileMenu = document.getElementById("closeMobileMenu");

// Open

mobileMenu.addEventListener("click",()=>{

mobileSidebar.classList.remove("-translate-x-full");

mobileOverlay.classList.remove("hidden");

setTimeout(()=>{

mobileOverlay.classList.remove("opacity-0");

},10);

document.body.style.overflow="hidden";

});

// Close

function closeMenu(){

mobileSidebar.classList.add("-translate-x-full");

mobileOverlay.classList.add("opacity-0");

setTimeout(()=>{

mobileOverlay.classList.add("hidden");

},300);

document.body.style.overflow="";

}

closeMobileMenu.addEventListener("click",closeMenu);

mobileOverlay.addEventListener("click",closeMenu);