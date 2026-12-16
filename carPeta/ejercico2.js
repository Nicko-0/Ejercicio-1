let persona= {
    nombre : "gato" ,
    Apellido : "cat",
    Edad: 1,
    rut : 24,
    sexo : false,
    carrera : "gatologia",
    gato    : null
};

console.log(persona);

let array = [1,1,2,3,45,6,789,67];
console.log(array);

console.log(persona.carrera);

let fechactual = new Date();

console.log(fechactual);   

function sumar(a,b){
    return a+""+b;
}
console.log(sumar(1,1));
/*
function estu(a){
    let j = a.nombre+"\n"+a.Edad
   return (j);
};
*/



function estudiante(a){
    return `Nombre es ${a.nombre}, Apellido es ${a.Apellido}, Edad es ${a.Edad}, Rut es ${a.rut}`;
}

console.log(estudiante(persona));



//Expresion regular

let Expresionregular = /^[^\s@]+@[^\s@]+.[^\s@]+$/;

console.log(Expresionregular.test("nicolas@gmail.cl"));

console.log(Expresionregular.test("nicolasgmail.cl"));

console.log(Expresionregular.test(estudiante.nombre));


// For each -> of (Mira adentro de la lista) 
for(let a of array){
console.log(a);
}

for(let i = 0 ; i<=10 ; i++){
console.log(i);
}


// For each -> in (Mira la cantidad dentro de la lista) 
for(let a in array){
    if (a==3){
        continue;
    }
console.log(a);
}

for(let a in array){
    if (a==3){
        break;
    }
console.log(a);
}


// continue skkipea el num tanto , el break sale del for
