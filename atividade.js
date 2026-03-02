"use strict"

function obterDados(){
    let nome = "rodrigo"
    let idade = 80
    let valor = 30

    validarDados(nome, valor, idade)
}

function validarDados(nome, valor, idade){
     let carro = 100
    let resultado 
    
    console.log(nome)
    console.log(idade)
    console.log(carro)
    console.log(valor)


    //compara se o valor do cliente é maior ou igual ao valor do carro
    //verifica se a idade do cliente é maior ou igual a 18
    if(idade >= 18 && valor >= carro){
        return resultado = "tudo certo para comprar seu carro"
    }else{
        return resultado = "não é possivel realizar a compra"
    }


}

console.log(obterDados())