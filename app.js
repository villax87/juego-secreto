/*
//se desactivo porque se ha creado una funcion para automatizarlo
let titulo = document.querySelector('h1');
titulo.innerHTML = 'Juego del Numero Secreto';
*/

/*
//se desactivo porque se ha creado una funcion para automatizarlo
let parrafo = document.querySelector('p');
parrafo.innerHTML = 'Indica un numero del 1 al 10';
*/

/*  TRUCO: al pulsar "ctrl + F" se muestra ena barra de busqueda de valores, escribir el valor 
    a buscar en el codigo y al pulsar "enter" se mostrara las lineas que coinciden con el valor.
*/

// variables:
let numeroSecreto = 0;
let intentos = 0;
let numeroMaximo = 10;
let listaNumerosSorteados = []; // crea un arreglo o lista.

// --> Es de buenas practica de programacion usar "return" en las funciones.
// --> el operador "===" permite comparar valores tanto en dato como en tipo de dato.

// creacion de funciones para automatizar asignacion de eventos

function verificarIntento() {

    // busca elementos html por su "Id".
    let numeroDeUsuario = parseInt(document.getElementById('valorUsuario').value);
    
    // condicion para evaluar si el usuario acerto el numero
    if (numeroDeUsuario === numeroSecreto) {
        // usamos la operacion ternaria para mostrar valores dentro de la funcion.
        asignarTextoElemento('p', `Acertaste el Numero en ${intentos} ${(intentos === 1) ? 'vez' : 'veces'}`);
        document.getElementById('reiniciar').removeAttribute('disabled');
    } else {
        if (numeroDeUsuario > numeroSecreto) {
            asignarTextoElemento('p', 'El numero secreto es menor');
        } else {
            asignarTextoElemento('p', 'El numero secreto es mayor');
        }
        intentos++; // aumentar el contador
        limpiarCaja(); // limpiar la caja input
    }
    return;
};

// funcion para asignar texto a los elementos html.
function asignarTextoElemento(elemento, texto) {
    let elementoHTML = document.querySelector(elemento);
    elementoHTML.innerHTML = texto;
    return;
};

//funcion para generar numero aleatorio.
function generarNumeroSecreto() {
    // genera el numero
    let numeroGenerado = Math.floor(Math.random() * numeroMaximo) + 1; 

    console.log(numeroGenerado);
    console.log(listaNumerosSorteados);

    // evalua si se completo la lista o arreglo.
    if (listaNumerosSorteados.length == numeroMaximo) {

        // si se completo, cambia el msj.
        asignarTextoElemento('p', 'Ya se sortearon todos los numeros posibles');
    } else {
        
        // si no se completo, evalua si el numero generado esta en la lista
        if (listaNumerosSorteados.includes(numeroGenerado)) {
            // si esta, vuelve a generar otro.
            return generarNumeroSecreto();
        } else {
            // si no TextEncoderStream, lo incluye en la lista
            listaNumerosSorteados.push(numeroGenerado);
            return numeroGenerado;
        }
    }
}

// funcion para limpiar la caja input.
function limpiarCaja() {
    let valorCaja = document.querySelector('#valorUsuario'); // selecciona la caja input
    valorCaja.value = '';  // limpia la caja
    /*
        Otra forma de establecer esta funcion seria:
        --> document.querySelector('#valorUsuario').value = '';
    */
}

// funciones para asignar los atributos indicados.
function condicionesIniciales() {
    asignarTextoElemento('h1', 'Juego del número secreto');
    asignarTextoElemento('p', `Indica un numero entre 1 y ${numeroMaximo}`);
    numeroSecreto = generarNumeroSecreto();
    console.log(numeroSecreto)
    intentos = 1;
}

function reiniciarJuego() {
    limpiarCaja();
    condicionesIniciales();
    document.querySelector('#reiniciar').setAttribute('disabled', 'true');
    
}

// llamar a ejecutar las funciones al iniciar la app
condicionesIniciales();