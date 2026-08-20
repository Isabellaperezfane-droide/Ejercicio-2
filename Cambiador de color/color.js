const boton = document.getElementById("boton");
const color = document.getElementById("color");

function generarColor() {
    const letras = "0123456789ABCDEF";
    let codigo = "#";

    for (let i = 0; i < 6; i++) {
        codigo += letras[Math.floor(Math.random() * 16)];
    }

    return codigo;
}

boton.addEventListener("click", function() {
    const nuevoColor = generarColor();

    document.body.style.backgroundColor = nuevoColor;
    color.textContent = nuevoColor;
});