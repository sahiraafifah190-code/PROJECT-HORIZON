// ==========================
// Navbar Scroll Effect
// ==========================

const navbar = document.querySelector(".navbar");

window.addEventListener("scroll", () => {

    if(window.scrollY > 40){

        navbar.classList.add("scrolled");

    }else{

        navbar.classList.remove("scrolled");

    }

});

// ==========================
// Dark Mode
// ==========================

const theme = document.getElementById("theme-toggle");

let dark = true;

theme.onclick = ()=>{

    if(dark){

        document.body.style.background="#ffffff";

        document.body.style.color="#081229";

        theme.innerHTML="☀️";

        dark=false;

    }else{

        document.body.style.background="#081229";

        document.body.style.color="#ffffff";

        theme.innerHTML="🌙";

        dark=true;

    }

};
// ==========================
// Hamburger Menu
// ==========================

const hamburger = document.querySelector(".hamburger");
const navLinks = document.querySelector(".nav-links");

if (hamburger && navLinks) {

    hamburger.addEventListener("click", () => {

        hamburger.classList.toggle("active");
        navLinks.classList.toggle("active");

    });

} 