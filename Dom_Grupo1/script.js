const titulo = document.getElementById("titulo");

const boton = document.getElementById("boton");

let colorAzul = true;

boton.addEventListener("click", function(){

    if(colorAzul){
        titulo.style.color = "Blue";
        colorAzul = false;

    } else {

        titulo.style.color = "Red";
        colorAzul = true;

    }
});

const canto = document.getElementById("canto");

canto.addEventListener("mouseover", function(){

    canto.style.color = "Green"

});

canto.addEventListener("mouseout", function(){

    canto.style.color = "Black"

});