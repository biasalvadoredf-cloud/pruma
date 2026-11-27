
function mostrarTexto(botao){
    var texto = document.getElementById("informacao")

    if(texto.style.display === "none"){
        texto.style.display = "block"
        botao.textContent = "Fechar"
    } else {
        texto.style.display = "none"
        botao.textContent = "Saiba mais"
    }
}

function verificarEquilibrio(){
    var esquerda = document.getElementById("esquerda").value
    var direita = document.getElementById("direita").value
    var resultado = document.getElementById("resultado")
    var barco = document.getElementById("barco")

    if(esquerda === "" || direita === "" || Number(esquerda) < 0 || Number(direita) < 0 ){
        resultado.innerHTML = "Informe pesos válidos"
        resultado.className = "aviso"
        barco.style.transform = "rotate(0deg)"
        return
    } 

    esquerda = Number(esquerda)
    direita = Number(direita)

    var diferenca = direita - esquerda
    var angulo = diferenca / 30

    if (angulo > 15){
        angulo = 15
    }

    if (angulo < -15){
        angulo = - 15
    }
    
    barco.style.transform = "rotate("+angulo +"deg)"

    if (esquerda === direita){
        resultado.innerHTML = "Cargas equilibradas!"
        resultado.className = "equilibrado"
    }else if (esquerda > direita){
        resultado.innerHTML = "Desequilíbrio à esquerda!"
        resultado.className = "desequilibrado"
    } else{
        resultado.innerHTML = "Desequilíbrio à direita"
        resultado.className = "desequilibrado"
    }

}