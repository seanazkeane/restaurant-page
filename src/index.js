console.log("Webpack is working!");

import loadHome from './home';
import loadMenu from './menu';
import loadContact from './contact';

import './style.css';

// Function to clear the content in the menu
function clearContent() {
    const content = document.getElementById("content");
    content.textContent = "";
}

const homeButton = document.getElementById("home-btn");
homeButton.addEventListener("click", () => {
    clearContent();
    loadHome();
});

const menuButton = document.getElementById("menu-btn");
menuButton.addEventListener("click", () => {
    clearContent();
    loadMenu();
});

const contactbutton = document.getElementById("contact-btn");
contactbutton.addEventListener("click", () => {
    clearContent();
    loadContact();
});

// Initiate home on first load
loadHome();