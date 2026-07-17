/* =====================================
        INICIO DE LA EXPERIENCIA
===================================== */


document.addEventListener("DOMContentLoaded",()=>{


const botonInicio = document.getElementById("btnEntrar");

const menu = document.getElementById("menu");



/*
    Ocultar menú al inicio
*/

menu.style.opacity="0";
menu.style.pointerEvents="none";




/*
    Botón comenzar
*/


botonInicio.addEventListener("click",()=>{


    document.getElementById("historia")
    .scrollIntoView({
        behavior:"smooth"
    });



    menu.style.opacity="1";

    menu.style.pointerEvents="auto";


});






/* =====================================
        TEXTO MÁQUINA (HISTORIA)
===================================== */


const texto = document.getElementById("textoMaquina");


const contenido = texto.innerHTML;


texto.innerHTML="";


let indice=0;



function escribirTexto(){


if(indice < contenido.length){


texto.innerHTML += contenido.charAt(indice);


indice++;


setTimeout(escribirTexto,35);



}



}


const historia =
document.getElementById("historia");



let iniciado=false;



window.addEventListener("scroll",()=>{


let posicion =
historia.getBoundingClientRect().top;



if(posicion < window.innerHeight-200 
&& iniciado===false){


iniciado=true;


escribirTexto();


}



});









/* =====================================
            SOBRE 3D
===================================== */


const sobre =
document.getElementById("sobre");



let abierto=false;



sobre.addEventListener("click",()=>{


if(abierto) return;


abierto=true;



sobre.classList.add("abierto");

document.body.classList.add("cartaAbierta");


crearEfectoAmor();



});










/* =====================================
        CORAZONES FLOTANDO
===================================== */


function crearEfectoAmor(){



for(let i=0;i<25;i++){


let corazon =
document.createElement("div");


corazon.innerHTML="❤️";


corazon.className="corazonFlotante";



corazon.style.left =
Math.random()*100+"vw";


corazon.style.animationDuration =
(3+Math.random()*4)+"s";



corazon.style.fontSize =
(15+Math.random()*35)+"px";



document.body.appendChild(corazon);




setTimeout(()=>{


corazon.remove();


},7000);



}





crearPetalos();



}









/* =====================================
            PETALOS
===================================== */


function crearPetalos(){



for(let i=0;i<35;i++){


let petalo =
document.createElement("div");



petalo.innerHTML="🌸";



petalo.className="petalo";



petalo.style.left =
Math.random()*100+"vw";



petalo.style.animationDuration =
(5+Math.random()*5)+"s";



petalo.style.fontSize =
(15+Math.random()*20)+"px";



document.body.appendChild(petalo);



setTimeout(()=>{


petalo.remove();


},10000);



}


}










/* =====================================
        ANIMACIONES CSS EXTRA
===================================== */


const estiloExtra =
document.createElement("style");


estiloExtra.innerHTML=`



.corazonFlotante{


position:fixed;

bottom:-50px;

z-index:999;

animation:subirCorazon linear forwards;

pointer-events:none;


}



@keyframes subirCorazon{


0%{

transform:translateY(0)
rotate(0deg);

opacity:1;

}


100%{

transform:
translateY(-110vh)
rotate(360deg);


opacity:0;


}


}





.petalo{


position:fixed;

top:-50px;

z-index:999;

animation:caerPetalo linear forwards;

pointer-events:none;


}



@keyframes caerPetalo{


0%{

transform:
translateY(0)
rotate(0deg);

}


100%{

transform:
translateY(110vh)
rotate(360deg);


}



}





`;



document.head.appendChild(estiloExtra);









/* =====================================
     FRASE DE TRANSICIÓN (después de la carta)
===================================== */


const fraseTrans = document.getElementById("textoTransicion");

let transMostrada = false;


const obsTrans = new IntersectionObserver((entradas)=>{

entradas.forEach((entrada)=>{

if(entrada.isIntersecting && !transMostrada){

transMostrada = true;

fraseTrans.innerHTML =
"Creo que las historias más bonitas...<br>nunca comienzan con un “sí”.<br><br>Comienzan con un corazón dispuesto<br>a esperar el momento correcto.";

setTimeout(()=>{

fraseTrans.classList.add("visible");

},300);


setTimeout(()=>{

fraseTrans.classList.remove("visible");

fraseTrans.classList.add("oculto");

},5000);

}

});

});


obsTrans.observe(document.getElementById("fraseTransicion"));









/* =====================================
        EFECTO REVELAR ELEMENTOS
===================================== */



const elementos =
document.querySelectorAll(
".card,.cajaFinal,#cancion,.fraseGrande,.botonCancionFrase"
);



const observar =
new IntersectionObserver((entradas)=>{


entradas.forEach((entrada)=>{


if(entrada.isIntersecting){


entrada.target.classList.add("visible");


}



});



});




elementos.forEach((elemento)=>{


observar.observe(elemento);


});





});