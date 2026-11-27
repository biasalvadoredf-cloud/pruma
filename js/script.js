
function mostrarTexto(){
    var texto = document.getElementById("informacao").innerHTML = "A PRUMA utiliza a análise de dados para antecipar os riscos e melhorar a segurança das embarcações."

    if(texto.style.display === "none"){
        texto.style.display = "block"
    } else {
        texto.style.display = "none"
    }
}

function verificarEquilibrio(){
    var esquerda = document.getElementById("esquerda").value
    var direita = document.getElementById("direita").value
    var resultado = document.getElementById("resultado")

    if(esquerda === "" || direita === "" || Number(esquerda) < 0 || Number(direita) < 0 ){
        resultado.innerHTML = "Informe pesos válidos"
        resultado.style.color = "red"
    } else if (Number(esquerda) === Number(direita)){
        resultado.innerHTML = "Pesos equilibrados!"
        resultado.style.color = "green"
    } else{
        resultado.innerHTML = "Atenção! Carga desequilibrada"
        resultado.style.color = "red"
    }

}