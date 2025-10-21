// 1- Obtener el primer elemento del array

let array = ["perro", 4, false, 10, "casa"];

console.log(array[0]);

//2. Obtener el último elemento del array

console.log(array[4]);

//3. Agregar un elemento al inicio del array

let tienda = ["cubo", "martillo","cesta"];

tienda.unshift("pala");
console.log(tienda);

//4. Eliminar el primer elemento del array
let ropa = ["camiseta", "pantalon", "vestido"];

let primero = ropa.shift();
console.log(primero); 
console.log(ropa);  // ya no sale camiseta

//5. Agregar un elemento al final del array

let frutas = ["pera", "banana"];
frutas.push("naranja");
console.log(frutas);

//6. Eliminar el último elemento del array   .pop()

let comida = ["tortilla", "chuleta", "arroz"];

let ultimo = comida.pop();
console.log(ultimo); // Imprime: arroz
console.log(comida); // Imprime: [tortilla , chuleta]

// 7. Combinar dos arrays  .log()

let alumnos =["sara" , "pepe" , "maria" , "luis"];
let ciudad = ["bilbao", "madrid"];

let combinar = alumnos.concat(ciudad);
console.log(combinar);

//8. Encontrar si un array incluye un elemento    .includes()

let ventas = ["tv", "nevera", "movil"];

console.log(ventas.includes("coche")); // Imprime: false
console.log(ventas.includes("nevera")); // Imprime: true

// 9. Buscar el índice de un elemento

console.log(ventas.indexOf("movil")); // devuelve 2

//10. Reemplazar un elemento en un array

let armario = ["pantalon", "vestido"];

armario[0] = "jersey"  // cambia pantalon por jersey
console.log(armario);

// 11. Sumar todos los elementos del array y devuelve el resultado.

let numeros = [10, 5, 1, 3];

let suma = numeros.reduce((acumulador, numero) => acumulador + numero, 0);
console.log(suma); // .reduce() recorre el array; uso una funcion flecha: el acumulador va guardando la suma y  0 es el valor inicial


//12. Multiplica cada elemento del array por un valor específico y devuelve el nuevo array.







//13. Filtrar números mayores a un valor. Dado un array de números y un valor, devuelve un nuevo array con los números que sean mayores a ese valor.





//14. Verificar si todos los elementos son mayores a un número. Dado un array de números y un valor, verifica si todos los elementos del array son mayores a ese valor.

//15. Obtener el primer elemento que cumple una condición. Dado un array de números y un valor, encuentra el primer número que sea mayor al valor dado.

//16. Imprimir cada elemento del array. Dado un array de números, recorre el array e imprime cada uno de sus elementos en la consola.

//17. Crear un array con el doble de cada número. Dado un array de números, genera un nuevo array en el que cada número sea el doble de su valor original.

//18. Convertir un array de nombres en mayúsculas. 