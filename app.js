"use strict"

function teste(){
   let nota = 100
   let periodo = "manhã"
   let resultado

   //a ultização do && só torna possivel entrar no bloco aprovado, caso todas as condições sejam verdadeiras
   if (nota >= 6 && nota <= 10 && periodo == "manhã"){
    return resultado = "aprovado"
   }else{
    return resultado = "reprovado"
   }
   
}

//a diferença entre || e &&
//o && só entra no bloco se todas as condições são verdadeiras
//já o || entra no bloco se uma das condições são verdadeiras

console.log(teste())

