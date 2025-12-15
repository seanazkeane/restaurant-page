export default function loadMenu() {
    const contentLeft = document.createElement('div');
    const contentRight = document.createElement('div');
    contentRight.style.display = 'grid';
    contentRight.style.gridTemplateColumns = 'repeat(3, 1fr)';


    contentLeft.innerHTML = "<h1>Explore the menu.</h1>";

    const menuOne = document.createElement('div');
    menuOne.innerHTML = `<div>
    <p><strong>Burgers</strong></p>
    <p>Hamburger <strong>€8.95</strong></p>
    <p>Double <strong>€8.95</strong></p>
    <p>Cheeseburger <strong>€8.95</strong></p>
    <p>Double <strong>€8.95</strong></p>
    </div>`

    const menuTwo = document.createElement('div');
    menuTwo.innerHTML = `<div>
    <p><strong>Fries</strong></p>
    <p>Hand Cut <strong>€4.45</strong></p>
    <p>Shoestring <strong>€4.25</strong></p>
    <p>Sweet Potato <strong>€5.95</strong></p>
    </div>`

    const menuThree = document.createElement('div');
    menuThree.innerHTML = `<div>
    <p><strong>Drinks</strong></p>
    <p>Soda <strong>€2.95</strong></p>
    <p>Milkshake <strong>€6.25</strong></p>
    </div>`

    content.appendChild(contentLeft);
    content.appendChild(contentRight);
    contentRight.appendChild(menuOne);
    contentRight.appendChild(menuTwo);
    contentRight.appendChild(menuThree);
}



