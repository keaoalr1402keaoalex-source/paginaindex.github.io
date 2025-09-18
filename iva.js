let miButton=document.getElementById("button");
miButton.addEventListener("click", sumando);
function sumando(x, y) {
    return  x + y;
}
const resultado=sumando(5,10);
alert(resultado);
