let pan = ['🥐']
let pansito = pan;

pansito.push('🥖');   //Como ambos apuntan a ala misma direccion, al pushear en uno tmb se agreaga en el otro.

console.log(pan);


console.log(pansito);


let palabra = "ola,nik";
console.log(palabra.length);
console.log(palabra[0]+palabra[1]);

console.log(palabra.includes("ola"));

console.log(palabra.includes("NIKO"));

console.log(palabra.indexOf("ola"))
console.log(palabra.includes("NIKO")); 

console.log(palabra.startsWith("o")); //empieza con?
console.log(palabra.endsWith("a"));  //termina con ?

console.log(palabra.slice(2)); // lo parte desde esa posicion
console.log(palabra.slice(2,7)); //Te muetra lo q esta entre esas posiciones

console.log(palabra.toUpperCase());     //Te lo cambia mayus
console.log(palabra.toLowerCase());   //Te lo deja en minus

console.log(palabra.replace("ola","Chau")); // ("1","2") 1 es el q quieres reemplazar y 2 es el q reemplazas  


console.log(palabra.repeat(4));  //Repite cuantas veces quieras

console.log(palabra.trim()); //Quita espacios
console.log(palabra.split(" "));  //Devuelve una lista


const persona = {
    nombre: "cato" ,
    edad: 5 ,
    saludar: function(){
        console.log("Hola, soy "+this.nombre+" tengo estos años"+this.edad);
    }
    ,
    direccion: {ciudad:"Nacimiento" ,
        Pais: "Chile"
    }
}
persona.saludar();
console.log(persona.direccion);
console.log(persona.direccion.Pais);