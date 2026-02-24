let nota_um =Number(prompt("Digite sua nota"))
let nota_dois =Number(prompt("Digite sua nota"))
let nota_tres =Number(prompt("Digite sua nota"))
let nota_quatro =Number(prompt("digite dua nota"))

let media = (nota_um + nota_dois + nota_tres + nota_quatro) / 4

  if (media >=7){
    alert(`sua nota é: ${media} por isso está aprovado`)
  }else if (media < 7){
    alert(`sua nota é: ${media} por isso está reprovado`)
 }else{
    alert ("valor não encontrado")
 }
 