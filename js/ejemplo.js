/*

  TALLER JAVASCRIPT

*/ 

//1. Calculadora basica
   alert(" todo la parte de la segunda parte del trabajo está explicado en el codigo de JS")
    let num1 = parseFloat(prompt("Ingrese el primer número:"));
    let num2 = parseFloat(prompt("Ingrese el segundo número:"));
    let operacion = prompt("Ingrese la operación (+, -, *, /):");
    let resultado;

    switch (operacion) {
    case "+":
    resultado = num1 + num2;
    reak;
    case "-":
    resultado = num1 - num2;
    break;
    case "*":
      resultado = num1 * num2;
    break;
    case "/":
    if (num2 !== 0) {
        resultado = num1 / num2;
    } else {
        resultado = "Error: División por cero";
    }
    break;
    default:
    resultado = "Operación no válida";
    }
    alert("El resultado es: " + resultado)



    //2. Promedio de notas
    
    let notas = [4.5, 3.8, 5.0, 4.0, 3.6];
    alert("Calculadora de promedios con notas predefinidas: " + notas.join(", "))
    function calcularPromedio(arrayNotas) {
    let suma = 0;
    for (let i = 0; i < arrayNotas.length; i++) {
        suma += arrayNotas[i];
    }
    let promedio = suma / arrayNotas.length;
      alert("el promedio es, " + promedio);
    }
    calcularPromedio(notas)

//3. Gestor de estudiantes
    const estudiante = {
    nombre: "Luis Alejandro",
    edad: 17,
    materias: [ "Inglés","Matemáticas", "Programación", "Algoritmia"],


    mostrarInfo: function() {
    alert("Información del estudiante:\n" +
      "Nombre: " + this.nombre + "\n" +
      "Edad: " + this.edad + " años \n" + 
      "Materias: " + this.materias.join(", ")
    );
    }
};

// 4. NUMERO MAYOR Y NUMERO MENOR EN ARRAY
function mostrarMaxMin(numeros) {
  let mayor = Math.max(...numeros);
  let menor = Math.min(...numeros);

  alert("Números: " + numeros.join(", "));
  alert("Mayor: " + mayor + " | Menor: " + menor);
}

let lista = [4, 9, 2, 10, 7];
mostrarMaxMin(lista);

/*

    TALLER PARTE 2

*/ 
// EJERCICIO 1

let a = "10" + 5;
alert("resultado " + a); // EL SISTEMA LO RECONOCE COMO STRING Y SE JUNTAN LOS NUMEROS Y MUESTRA "10"
alert("tipo de variable, " + typeof a); //TYPE OF SIRVE PARA MOSTRAR QUE TIPO DE VARIABLE ES Y EN ESTE CASO MUESTRA "STRING"

// EJERCICIO 2

let b1 = "20" - 5; // ahora el sistema si reconoce los numeros y convierte el numero que esta en string a numero y se restan dando el resultado "15"
let c1 = "10" * "5"; // se multiplican normal debido a que son 2 string mas no un string y numero
let d1 = "5" / "5"; // lo mismo del anterior ejeemplo
alert("resultado " + b1);
alert("resultado " + c1);
alert("resultado " + d1);

//conclusion: si tienen diferentes tipos de operadores como  / * - las variables que son Strings se convierten en variables de numeros, pero si su operador es +, el sistema lo reconoce como concatenado, osea, los convierte todos en string y se juntan los valores, mas no se suman. 


// EJERCICIO 3

alert(5 == "5"); // igualdad debil osea, al comparador no le importa su tipo de vaariable "true"
alert(5 === "5"); // igualdad estricta osea, al comparador SI le importa su tipo de variable "false"
alert(false == 0); // true se convierte a 1, false a 0 "true"
alert(false === 0);// como son tipos de variable distintos retorna falso "false"

// conclusion: es mas seguro el comparador estricto, debido a que el programa se puede llegar a confundir


// EJERCICIO 4

let x = "123";
let y = "45.6";
let z = "Hola";
alert(Number(x));// muestra el numero 
alert(parseInt(y)); // el numero 45.5 se aproxima a su numero entero [int] menor, osea 45
alert(parseFloat(y)); // muestra el numero exacto
alert(Number(z)); //en el codigo se pide que lo muestre en variable number por lo que muestra en el alert "NAN" osea que es nulo 


// EJERCICIO 5

let num = 250; 
alert(String(num)); //usando String() caundo los valores son null, undefined y boolean los muestra en tipo string sin errores
alert(num.toString()); //usuando toString() cuando los valores son null, undefined y boolean muestra error 

//conclusion: no dan el mismo resultados al mostrarlos 