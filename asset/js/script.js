const ele = document.getElementById('ele1');
const ele2 = document.getElementById('ele2');

pintar (ele, 'green');

ele. addEventListener('click', () => {
    pintar (ele, 'yellow');
});

function pintar (element, color) {
    element.style.backgroundColor = color;
}