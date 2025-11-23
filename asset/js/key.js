//Div principal
const keyDiv = document.getElementById('key')

//variable global para guardar color 
let colorActual = '';

document.addEventListener('keydown',function(event){
    //cambiar color del Div existente
    if (event.key ==='a') {
        colorActual = 'pink';
        keyDiv.style.backgroundColor = colorActual;

    } else if (event.key === 's') {
        colorActual = 'orange';
        keyDiv.style.backgroundColor = colorActual;
    }
    else if (event.key === 'd') {
        colorActual = 'lightblue';
        keyDiv.style.backgroundColor = colorActual
    }

    //crear un nuevo dic con otros colores 
    if (event.key === 'q') {
        crearNuevoDiv('purple');
    } else if (event.key ==='w'){
        crearNuevoDiv('gray');
    } else if (event.key === 'e') {
        crearNuevoDiv('brown');
    }

});

//funcion que crea un nuevo div
function crearNuevoDiv(color) {
    const nuevo = document.createElement('div');
    nuevo.style.width = '200px';
    nuevo.style.height = '200px';
    nuevo.style.backgroundColor = color;
    nuevo.style.border = '10px';
    document.body.appendChild(nuevo);
}
    
