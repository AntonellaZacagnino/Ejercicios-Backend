function validarTipo(variable) {
    return console.log("La variable es del tipo " + typeof(variable));
}

validarTipo(19);

function sinParamNiDevuelve() {
    console.log("Sin paramentros ni devuelve");
}

sinParamNiDevuelve();

function conParamNoDevuelve(param){
    console.log("Con parametros, el cual es: '" + param + "', pero no devuelve nada");
}

conParamNoDevuelve(40);

function sinParamDevuelve(){
    return console.log("Sin parametros pero devuelve");
}

sinParamDevuelve();

function conParamYDevuelve(param){
    return console.log("Con parametro el cual es: '" + param + "' y devuelve el mismo");
}

conParamYDevuelve("Hola mundo");

let alumno = {
    nombre: "Pepe",
    apellido: "Lopez",
    edad: 20,
    genero: "Masculino",
    materia: "Programacion"
}

console.log(alumno);