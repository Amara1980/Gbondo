// MOBILE NAVIGATION

const menuBtn = document.querySelector(".menu-btn");
const navLinks = document.querySelector(".nav-links");

menuBtn.addEventListener("click", () => {

    if(navLinks.style.display === "flex"){
        navLinks.style.display = "none";
    } else {
        navLinks.style.display = "flex";
        navLinks.style.flexDirection = "column";
        navLinks.style.position = "absolute";
        navLinks.style.top = "80px";
        navLinks.style.right = "8%";
        navLinks.style.background = "#111";
        navLinks.style.padding = "20px";
        navLinks.style.borderRadius = "12px";
        navLinks.style.boxShadow = "0 10px 25px rgba(0,0,0,0.5)";
        navLinks.style.gap = "18px";
    }

});


// SCROLL ANIMATION

const cards = document.querySelectorAll('.card');

window.addEventListener('scroll', () => {

cards.forEach(card => {

const cardTop = card.getBoundingClientRect().top;

if(cardTop < window.innerHeight - 100){

card.style.opacity = "1";
card.style.transform = "translateY(0)";

}

});

});


// INITIAL CARD STATE

cards.forEach(card => {

card.style.opacity = "0";
card.style.transform = "translateY(40px)";
card.style.transition = "0.7s ease";

});


// NAVBAR SHADOW EFFECT

const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {

if(window.scrollY > 50){

navbar.style.boxShadow =
"0 8px 30px rgba(212,175,55,0.15)";

}else{

navbar.style.boxShadow =
"0 5px 20px rgba(0,0,0,0.4)";

}

});


// BUTTON HOVER GLOW

const buttons = document.querySelectorAll('.btn');

buttons.forEach(button => {

button.addEventListener('mouseenter', () => {

button.style.boxShadow =
"0 0 20px rgba(212,175,55,0.35)";

});

button.addEventListener('mouseleave', () => {

button.style.boxShadow = "none";

});

});