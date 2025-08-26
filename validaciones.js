function validarEdad(edad){
    if (edad < 18) {
        return console.log("El usuario tiene " + edad + ", por lo tanto, es menor de edad");
    } else {
        return console.log("El usuario tiene " + edad + ", por lo tanto, es mayor de edad");
    }
}

validarEdad(12);
validarEdad(30);