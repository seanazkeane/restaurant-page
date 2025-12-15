export default function loadContact() {
    const contentLeft = document.createElement('div');
    const contentRight = document.createElement('div');
    contentRight.style.display = 'grid';
    contentRight.style.gridTemplateColumns = 'repeat(3, 1fr)';


    contentLeft.innerHTML = "<h1>Get in touch.</h1>";

    const menuOne = document.createElement('div');
    menuOne.innerHTML = `<div>
    <p><strong>Opening Hours</strong></p>
    <p>Sun - Wed: 12.00 - 21:30</p>
    <p>Thu - Sat: 12.00 - 22:30</p>
    </div>`

    const menuTwo = document.createElement('div');
    menuTwo.innerHTML = `<div>
    <p><strong>Email</strong></p>
    <p>hello@restaurant.ie</p>
    </div>`

    const menuThree = document.createElement('div');
    menuThree.innerHTML = `<div>
    <p><strong>Phone</strong></p>
    <p>+353 87 123 4567</p>
    </div>`

    content.appendChild(contentLeft);
    content.appendChild(contentRight);
    contentRight.appendChild(menuOne);
    contentRight.appendChild(menuTwo);
    contentRight.appendChild(menuThree);
}