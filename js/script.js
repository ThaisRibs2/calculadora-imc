var btnCalcular = document.querySelector("#btnCalcular")
var peso = document.querySelector("#peso")
var altura = document.querySelector("#altura")
var res= document.querySelector(".res")


function calcular(event) {

event.preventDefault()
var pesovalue=peso.value
var alturavalue=altura.value

if(pesovalue.length == 0 || alturavalue.length == 0) {
    res.innerHTML="ERRO"
    return
}


var imc = (pesovalue / Math.pow(alturavalue, 2)).toFixed(2)
 
if(imc < 17) {
    res.innerHTML= `<div class="status">
        <p>Peso</p>
        <p>Altura</p>
        <p>IMC</p>
        <p>Resultado</p>
    </div>
    <div class="parametro">
        <p>${pesovalue}</p>
        <p>${alturavalue}</p>
        <p>${imc}</p>
        <p>Muito abaixo do peso</p>
</div>`}

else if(imc >= 17 && imc < 18.49) {
    res.innerHTML= `<div class="status">
        <p>Peso</p>
        <p>Altura</p>
        <p>IMC</p>
        <p>Resultado</p>
    </div>
    <div class="parametro">
        <p>${pesovalue}</p>
        <p>${alturavalue}</p>
        <p>${imc}</p>
        <p>abaixo do peso</p>
</div>`

}
else if(imc >= 18.5 && imc < 24.99) {
    res.innerHTML= `<div class="status">
        <p>Peso</p>
        <p>Altura</p>
        <p>IMC</p>
        <p>Resultado</p>
    </div>
    <div class="parametro">
        <p>${pesovalue}</p>
        <p>${alturavalue}</p>
        <p>${imc}</p>
        <p>peso normal</p>
</div>`}
else if(imc >= 25 && imc < 29.99) {res.innerHTML= `<div class="status">
        <p>Peso</p>
        <p>Altura</p>
        <p>IMC</p>
        <p>Resultado</p>
    </div>
    <div class="parametro">
        <p>${pesovalue}</p>
        <p>${alturavalue}</p>
        <p>${imc}</p>
        <p>acima do peso</p>
</div>`

}
else if(imc >= 30 && imc < 34.99) {res.innerHTML= `<div class="status">
        <p>Peso</p>
        <p>Altura</p>
        <p>IMC</p>
        <p>Resultado</p>
    </div>
    <div class="parametro">
        <p>${pesovalue}</p>
        <p>${alturavalue}</p>
        <p>${imc}</p>
        <p>obesidade grau I</p>
</div>`}

else if(imc >= 35) {res.innerHTML= `<div class="status">
        <p>Peso</p>
        <p>Altura</p>
        <p>IMC</p>
        <p>Resultado</p>
    </div>
    <div class="parametro">
        <p>${pesovalue}</p>
        <p>${alturavalue}</p>
        <p>${imc}</p>
        <p>obesidade grau II (severa)</p>
</div>`}

else if(imc >= 40) {res.innerHTML= `<div class="status">
        <p>Peso</p>
        <p>Altura</p>
        <p>IMC</p>
        <p>Resultado</p>
    </div>
    <div class="parametro">
        <p>${pesovalue}</p>
        <p>${alturavalue}</p>
        <p>${imc}</p>
        <p> obesidade grau III (morbida)</p>
</div>`}



peso.value = ""
altura.value = ""
btnCalcular.value= "refazer"


}
btnCalcular.addEventListener("click", calcular) 