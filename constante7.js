let valor = Number(prompt("Digite o valor da compra: "));
if (valor > 100) {
    let desconto = valor * 0.10;
    let total = valor - desconto;
    console.log("Desconto de 10%: R$ " + desconto);
    console.log("Valor total com desconto: R$ " + total);
} else {
    console.log("Valor da compra: R$ " + valor);

}