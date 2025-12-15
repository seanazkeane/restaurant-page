    export default function loadHome() {
        const content = document.getElementById('content');
        const contentLeft = document.createElement('div');
        const contentRight = document.createElement('div');
        contentLeft.innerHTML = "<h1>Welcome to our restaurant!</h1>";
        contentRight.innerHTML = "<p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.</p>"
        content.appendChild(contentLeft);
        content.appendChild(contentRight);
    }