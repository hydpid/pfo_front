/*
Ejercicios de strings y arrays en JavaScript

1. Calcular el área de un rectángulo
2. Contar palabras en una cadena
3. Contar vocales en una cadena
4. Encontrar el palíndromo
5. Convertir la edad de un perro a años humanos
6. Convertir la primera letra de cada palabra en mayúscula
7. Generar los primeros N números de la sucesión de Fibonacci
8. Lista de Productos
9. Estudiantes y Calificaciones
10. Películas
*/

// ===================================================
// 1. Calcular el área de un rectángulo
// ===================================================
function calcularAreaRectangulo(base, altura) {
  return base * altura;
}

console.log("1) Área rectángulo (5 x 3):", calcularAreaRectangulo(5, 3)); // 15

// ===================================================
// 2. Contar palabras en una cadena
// ===================================================
function contarPalabras(texto) {
  texto = texto.trim();
  if (texto === "") return 0;
  const palabras = texto.split(/\s+/);
  return palabras.length;
}

console.log(
  "2) Cantidad de palabras:",
  contarPalabras("Humahuaca es un lugar copado")
); // 5

// ===================================================
// 3. Contar vocales en una cadena
// ===================================================
function contarVocales(texto) {
  const vocales = "aeiouAEIOU";
  let contador = 0;

  for (let i = 0; i < texto.length; i++) {
    if (vocales.includes(texto[i])) {
      contador++;
    }
  }

  return contador;
}

console.log("3) Vocales en 'JavaScript':", contarVocales("JavaScript")); // 3

// ===================================================
// 4. Encontrar el palíndromo
// ===================================================
function esPalindromo(texto) {
  const limpio = texto.toLowerCase();
  const invertido = limpio.split("").reverse().join("");
  return limpio === invertido;
}

console.log("4) 'neuquen' es palíndromo:", esPalindromo("neuquen")); // true

// ===================================================
// 5. Convertir la edad de un perro a años humanos
// ===================================================
function edadCanina(edadPerro) {
  if (edadPerro === undefined && typeof prompt !== "undefined") {
    const valor = prompt("Ingresa la edad de tu perro en años:");
    edadPerro = Number(valor);
  }

  const edadHumana = edadPerro * 7;
  console.log(`5) Tu perro tiene ${edadHumana} años humanos`);
}

if (typeof prompt !== "undefined") {
  edadCanina(7);
} else {
  console.log(
    "5) Tu perro tiene",
    7 * 7,
    "años humanos (prompt solo funciona en el navegador)"
  );
}

// ===================================================
// 6. Convertir la primera letra de cada palabra en mayúscula
// ===================================================
function capitalizarPalabras(texto) {
  return texto
    .split(" ")
    .map((palabra) => {
      if (palabra.length === 0) return palabra;
      return palabra[0].toUpperCase() + palabra.slice(1).toLowerCase();
    })
    .join(" ");
}

console.log(
  "6) Capitalizar:",
  capitalizarPalabras("hola mundo desde javascript")
);

// ===================================================
// 7. Generar los primeros N números de la sucesión de Fibonacci
// ===================================================
function fibonacci(n) {
  if (n <= 0) return [];
  if (n === 1) return [0];

  const serie = [0, 1];

  for (let i = 2; i < n; i++) {
    const siguiente = serie[i - 1] + serie[i - 2];
    serie.push(siguiente);
  }

  return serie;
}

console.log("7) Fibonacci 5:", fibonacci(5));

// ===================================================
// 8. Lista de Productos
// ===================================================
const productos = [
  { id: 1, nombre: "Laptop", precio: 1200, stock: 15, categoria: "electrónica" },
  { id: 2, nombre: "Mouse", precio: 25, stock: 50, categoria: "electrónica" },
  { id: 3, nombre: "Teclado", precio: 45, stock: 30, categoria: "electrónica" },
  { id: 4, nombre: "Monitor", precio: 300, stock: 20, categoria: "electrónica" },
  { id: 5, nombre: "Libro", precio: 15, stock: 100, categoria: "libros" },
];

console.log("8.1) Productos (nombre y precio):");
productos.forEach((producto) => {
  console.log(` - ${producto.nombre} ($${producto.precio})`);
});

const nombresProductos = productos.map((p) => p.nombre);
console.log("8.2) Nombres de productos:", nombresProductos);

const electronicosConStock = productos.filter(
  (p) => p.categoria === "electrónica" && p.stock > 20
);
console.log("8.3) Electrónicos con stock > 20:", electronicosConStock);

const productoId3 = productos.find((p) => p.id === 3);
console.log("8.4) Producto con id 3:", productoId3);

const valorTotalInventario = productos.reduce(
  (acum, p) => acum + p.precio * p.stock,
  0
);
console.log("8.5) Valor total inventario:", valorTotalInventario);

// ===================================================
// 9. Estudiantes y Calificaciones
// ===================================================
const estudiantes = [
  { id: 1, nombre: "Ana", edad: 20, calificaciones: [8, 9, 7, 8] },
  { id: 2, nombre: "Carlos", edad: 22, calificaciones: [6, 7, 8, 7] },
  { id: 3, nombre: "María", edad: 21, calificaciones: [9, 9, 8, 10] },
  { id: 4, nombre: "Juan", edad: 19, calificaciones: [7, 6, 5, 8] },
];

function promedio(numeros) {
  const suma = numeros.reduce((acum, n) => acum + n, 0);
  return suma / numeros.length;
}

console.log("9.1) Estudiantes (nombre y edad):");
estudiantes.forEach((e) => {
  console.log(` - ${e.nombre}, ${e.edad} años`);
});

const estudiantesConPromedio = estudiantes.map((e) => ({
  nombre: e.nombre,
  promedio: promedio(e.calificaciones),
}));
console.log("9.2) Estudiantes con promedio:", estudiantesConPromedio);

const estudiantesDestacados = estudiantesConPromedio.filter(
  (e) => e.promedio > 7.5
);
console.log("9.3) Estudiantes con promedio > 7.5:", estudiantesDestacados);

const estudianteMaria = estudiantes.find((e) => e.nombre === "María");
console.log("9.4) Estudiante 'María':", estudianteMaria);

const edadPromedio =
  estudiantes.reduce((acum, e) => acum + e.edad, 0) / estudiantes.length;
console.log("9.5) Edad promedio estudiantes:", edadPromedio);

// ===================================================
// 10. Películas
// ===================================================
const peliculas = [
  { id: 1, titulo: "El Padrino", año: 1972, duracion: 175, genero: "drama", rating: 9.2 },
  { id: 2, titulo: "Pulp Fiction", año: 1994, duracion: 154, genero: "crimen", rating: 8.9 },
  { id: 3, titulo: "El Señor de los Anillos", año: 2001, duracion: 178, genero: "fantasía", rating: 8.8 },
  { id: 4, titulo: "Interestelar", año: 2014, duracion: 169, genero: "ciencia ficción", rating: 8.6 },
  { id: 5, titulo: "Parásitos", año: 2019, duracion: 132, genero: "drama", rating: 8.6 },
];

console.log("10.1) Películas (título y año):");
peliculas.forEach((p) => {
  console.log(` - ${p.titulo} (${p.año})`);
});

const titulosMayus = peliculas.map((p) => p.titulo.toUpperCase());
console.log("10.2) Títulos en mayúsculas:", titulosMayus);

const dramasTop = peliculas.filter(
  (p) => p.genero === "drama" && p.rating > 8.5
);
console.log("10.3) Dramas con rating > 8.5:", dramasTop);

const pelicula2014 = peliculas.find((p) => p.año === 2014);
console.log("10.4) Película de 2014:", pelicula2014);

const duracionTotal = peliculas.reduce((acum, p) => acum + p.duracion, 0);
console.log("10.5) Duración total de todas las películas:", duracionTotal);
