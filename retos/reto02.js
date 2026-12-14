// Parte A
const cantidad = 12;
//const cantidad = 7;
//const cantidad = 3;
let porcentaje;

if (cantidad >= 10) {
    porcentaje = 15;
} else if (cantidad >= 5) {
    porcentaje = 10;
} else {
    porcentaje = 0;
}

const tipo = cantidad >= 10 ? "mayorista" : "al detal";

console.log(`Cantidad: ${cantidad} | Descuento: ${porcentaje}% | Compra ${tipo}`);

// Parte B

let stock = 50;
const ventaDiaria = 8;
let totalVendido = 0;

for (let dia = 1; dia <= 7; dia++) {

    if (stock < ventaDiaria) {
        console.log(`Día: ${dia} stock insuficiente (${stock}). !Hay que reabastecer!`);
        break;
    }else{
        stock -= ventaDiaria;
        totalVendido += ventaDiaria;
        console.log(`Día: ${dia} se vendieron ${ventaDiaria}, quedan: ${stock}`);
    }
}
console.log(`Total vendido: ${totalVendido}`);
