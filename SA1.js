const readline = require("readline-sync")

let nome = readline.question ("Informe o nome: ")
let cargo = readline.question ("Informe seu cargo: ")
let salariobase = readline.questionFloat ("Informe salario base: ")
let resultado = readline.questionFloat ("Informe o resultado atingido: ")


let metaMensal = 10000
let desempenho = (resultado/metaMensal) * 100
console.log("=======Meta=======")

if(resultado >= metaMensal){
console.log("Meta alcançada")
}else{
    console.log("Meta não alcançada")
    console.log(`Faltam ${metaMensal-resultado}`)
    console.log(`Faltam ${((metaMensal-resultado)/metaMensal*100)}`)
}

console.log("=======Classificacao do desempenho======")

if(desempenho < 70) {
    console.log("Voce não atingiu a meta. seu desempenho foi insuficiente")
    console.log(`Seu salario final é ${salariobase}`)
} else if (desempenho <100){
    console.log("voce atingiu um resultado satisfatorio")
     console.log(`Seu salario final é ${salariobase*1.05}`)
}
else {
    console.log("voce atinigiu um resultado excelente")
     console.log(`Seu salario final é ${salariobase*1.1}`)
}