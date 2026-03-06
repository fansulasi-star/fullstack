const toggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

toggle.addEventListener("click", () => {
navLinks.classList.toggle("show-menu");
});


const sections = document.querySelectorAll("section");
const navLinksAll = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {

let current = "";

sections.forEach(section => {

const sectionTop = section.offsetTop - 150;

if (pageYOffset >= sectionTop) {
current = section.getAttribute("id");
}

});

navLinksAll.forEach(link => {

link.classList.remove("active");

if (link.getAttribute("href") === "#" + current) {
link.classList.add("active");
}

});

});


const observer = new IntersectionObserver(entries => {

entries.forEach(entry => {

if(entry.isIntersecting){
entry.target.classList.add('show');
}

});

});

document.querySelectorAll('.fade-in').forEach(el => {
observer.observe(el);
});


const words = ["Frontend Developer","UI Designer","JavaScript Enthusiast"];

let i = 0;
let j = 0;
let currentWord = "";
let isDeleting = false;

function type(){

currentWord = words[i];

if(!isDeleting){

document.querySelector(".typing").textContent =
currentWord.substring(0,j++);

if(j > currentWord.length){

isDeleting = true;
setTimeout(type,1000);
return;

}

}else{

document.querySelector(".typing").textContent =
currentWord.substring(0,j--);

if(j < 0){

isDeleting = false;
i = (i+1) % words.length;

}

}

setTimeout(type,isDeleting ? 50 : 100);

}

type();


const cards = document.querySelectorAll(".project-card");

cards.forEach(card => {

card.addEventListener("mousemove", e => {

const rect = card.getBoundingClientRect();

const x = e.clientX - rect.left;
const y = e.clientY - rect.top;

const centerX = rect.width / 2;
const centerY = rect.height / 2;

const rotateX = (y - centerY) / 20;
const rotateY = (centerX - x) / 20;

card.style.transform =
`rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;

});

card.addEventListener("mouseleave", () => {
card.style.transform = "rotateX(0) rotateY(0)";
});

});

document.addEventListener("mousemove", e => {
document.body.style.setProperty("--x", e.clientX + "px");
document.body.style.setProperty("--y", e.clientY + "px");
});

fetch("https://api.github.com/users/fansulasi-star/repos")
.then(res => res.json())
.then(data => {

const container = document.getElementById("repo-list");

data.slice(0,6).forEach(repo => {

const div = document.createElement("div");
div.classList.add("project-card");

div.innerHTML = `
<h3>${repo.name}</h3>
<p>${repo.description || "No description"}</p>
<a href="${repo.html_url}" target="_blank">View Repo</a>
`;

container.appendChild(div);

});

});

const buttons = document.querySelectorAll(".btn");

buttons.forEach(btn => {

btn.addEventListener("mousemove", e => {

const rect = btn.getBoundingClientRect();

const x = e.clientX - rect.left - rect.width/2;
const y = e.clientY - rect.top - rect.height/2;

btn.style.transform =
`translate(${x*0.2}px, ${y*0.2}px)`;

});

btn.addEventListener("mouseleave", () => {

btn.style.transform = "translate(0,0)";

});

});