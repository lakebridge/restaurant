import "./style.css";
import loadHome from "./home.js";
import loadMenu from "./menu.js";
import loadAbout from "./about.js";


const content = document.querySelector("#content");

function clearPage() {
    content.replaceChildren();
} 

loadHome();

const homeBtn = document.getElementById("homeBtn");
const aboutBtn = document.getElementById("aboutBtn");
const menuBtn = document.getElementById("menuBtn");


homeBtn.addEventListener("click", () => {
        clearPage();
        loadHome();
} );

menuBtn.addEventListener("click", () => {
        clearPage();
        loadMenu();
});

aboutBtn.addEventListener("click", () => {
        clearPage();
        loadAbout();
} );