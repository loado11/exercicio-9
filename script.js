function calcular(){

let num = Math.floor(Math.random()*101);
let resultado;

if(num % 2 == 0){
    resultado = num ** 2;
    texto = "Número par - Quadrado: ";
}else{
    resultado = num ** 3;
    texto = "Número ímpar - Cubo: ";
}

document.getElementById("res").innerHTML =
"Número sorteado: " + num + "<br>" +
texto + resultado;

}