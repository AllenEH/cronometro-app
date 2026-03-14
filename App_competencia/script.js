let inicio = 0
let intervalo
let corriendo = false
let tiempos = []

function iniciar(){

if(!corriendo){

inicio = Date.now() - inicio
intervalo = setInterval(actualizar,10)
corriendo = true

}

}

function pausar(){

clearInterval(intervalo)
corriendo = false

}

function reiniciar(){

clearInterval(intervalo)

inicio = 0

document.getElementById("reloj").innerText = "0.00"

corriendo = false

}

function actualizar(){

let tiempo = (Date.now() - inicio)/1000

document.getElementById("reloj").innerText = tiempo.toFixed(2)

}

function capturar(){

let tiempo = document.getElementById("reloj").innerText

tiempos.push(tiempo)

let lista = document.getElementById("lista")

let item = document.createElement("li")

item.innerText = "Registro " + tiempos.length + ": " + tiempo + " s"

lista.appendChild(item)

}