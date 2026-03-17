// -------------------------------------
// Gestión de pestañas (NO MODIFICAR)
// -------------------------------------

const tabButtons = document.querySelectorAll(".tab-button");
const panels = document.querySelectorAll(".panel");

for (const button of tabButtons) {
    button.addEventListener("click", function () {
        const targetId = button.dataset.tab;

        for (const tabButton of tabButtons) {
            tabButton.classList.remove("active");
        }

        for (const panel of panels) {
            panel.classList.remove("active");
        }

        button.classList.add("active");
        document.getElementById(targetId).classList.add("active");
    });
}

// -------------------------------------
// 1. Adivina el número
// -------------------------------------

// TODO: Variables del juego

const inputNumero= document.querySelector("#inputNumero");
const btnComprobar= document.querySelector("#btnComprobarNumero");
const btnReiniciar= document.querySelector("#btnReiniciarNumero");
const intentosNumero= document.querySelector("#intentosNumero");
const mensajeNumero= document.querySelector("#mensajeNumero");
let intentos=0; 
let arrayNumerosUsados=[];
let numeroSecreto= numeroAleatorio();
// TODO: Funciones del juego

function numeroAleatorio(){
    const random= Math.floor(Math.random() * 100) + 1;    
    return random;
}

function comprobarNumero(){
    if(comprobarYaUsado()){
          mensajeNumero.textContent=``;
       mensajeNumero.textContent=`Este numero ya lo has usado`;
       return;
    }
    mensajeNumero.textContent=``;
    intentos++;
    intentosNumero.textContent=intentos;

    const diferenciaAbsoluta= Math.abs(Number(inputNumero.value - numeroSecreto));

    if(Number(inputNumero.value) === numeroSecreto){
          mensajeNumero.textContent=``;
       mensajeNumero.textContent=`¡Lo has adivinado! el número era ${numeroSecreto}`;
        return;
    }
    if(diferenciaAbsoluta > 20){
         mensajeNumero.textContent=``;
       mensajeNumero.textContent=`Frío, frío`;
    }else if(diferenciaAbsoluta < 20 && diferenciaAbsoluta > 10){
          mensajeNumero.textContent=``;
       mensajeNumero.textContent=`Caliente! Caliente`;
    }else{
        mensajeNumero.textContent=``;
       mensajeNumero.textContent=`Te quemas!!!`;
    }
}


function reiniciarPartida(){
intentos = 0;
mensajeNumero.textContent=``;
intentosNumero.textContent=intentos;
inputNumero.value = ``;
numeroSecreto= numeroAleatorio();
arrayNumerosUsados= [];
}

function comprobarYaUsado(){
     if (arrayNumerosUsados.includes(Number(inputNumero.value))) {
        return true;
    }else{
    arrayNumerosUsados.push(Number(inputNumero.value));
    return false;
    }
}

// TODO: Eventos del juego
btnComprobar.addEventListener("click",(e)=>{
e.preventDefault();

comprobarNumero();
});

btnReiniciar.addEventListener("click",(e)=>{
e.preventDefault();

reiniciarPartida();
})

// -------------------------------------
// 2. Siete y medio
// -------------------------------------

// TODO: Variables del juego

// TODO: Funciones del juego

// TODO: Eventos del juego


// -------------------------------------
// 3. Piedra, papel o tijera
// -------------------------------------

// TODO: Variables del juego

// TODO: Funciones del juego

// TODO: Eventos del juego
