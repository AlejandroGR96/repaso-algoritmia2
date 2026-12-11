// Paso 1
const nombre = "Cuaderno argollado";
const precio = 8500;
let stock = 12;
const disponible = true;

//Paso 2
console.log(`Producto: ${nombre}`);
console.log(`Precio: ${precio}`);
console.log(`Stock: ${stock}`)

//Paso 3
console.log('typeof nombre:', typeof(nombre));
console.log('typeof precio:', typeof(precio));
console.log('typeof disponible:', typeof(disponible));

// Paso 4
const cantidad = 3;
const subtotal = precio * cantidad;
const iva = Math.round(subtotal * 0.19);
const total = subtotal + iva;

console.log(`Subtotal: $${subtotal}`);
console.log(`Iva: $${iva}`);
console.log(`Total: $${total}`)

// Paso 5
stock -= cantidad;
console.log(`Stock despues de la venta: ${stock}`);

// Paso 6

const completas = Math.floor(stock/5);
const sueltos = stock % 5;
console.log(`Cajas completas: ${completas}`)
console.log(`Cuadernos sueltos: ${sueltos}`)

// Paso 7

const esClienteFrecuente = true;
const envioGratis = true;

if (esClienteFrecuente === true || total >= 50000) {
    console.log(`¿Envio gratis?: ${envioGratis}`)
}else{
    console.log('No tiene envio gratis')
}

// Paso 8 

// "5" + 3 = 53
// "5" * 3 = 15
// "8500" === 8500 = false

console.log("'5' + 3: ", ("5" + 3));
console.log("'5' * 3: ", ("5" * 3));
console.log("'8500' === 8500",("8500" === 8500))
