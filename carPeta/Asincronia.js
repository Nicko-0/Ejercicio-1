//callback
//funcion q se da de argumento a otra funcion
// el argumento es el call back (llama a otra func de nuevo)

function ejecutar2segdsp(callback){
    setTimeout(function(){
        callback();


    },2000)
}
// llama a una funcion con timer 2000 = 2seg
// Estructura e clave , callback solo es un nombre de func


function choripan(){
    console.log("pan con choripan");
}

//Choripan es lo q se ejecuta en ejecutar2segdsp (osea se usa en la funcion con timer ;v)

//ejecutar2segdsp(choripan);


// pa dsp Callback - Promesas - Async Await

var I = 5000;

function func(callback){
    while(I<=10000){
        setTimeout(function(){
            callback();
        },I)
        I = I + 1000;   
    }
}

function saludos(){
    console.log("muybuenascriaturitasdelseñor");
}

//func(saludos);



// Promesa

const mipromesa = new Promise((resolve, reject) => {
    setTimeout(() => {
        const exito = false;
        if(exito){
            resolve("la tarea se cumplio exitosamente");
        }else{
            reject("nose cumplio");
        }
        
    }, 2000);
});

mipromesa
    .then((mensaje) => {
        console.log(mensaje);

    })
    .catch((error) => {
        console.log (error);
    })



// Asinc Await

// Son el corazon del code asincronico
// Asinc es una palabra q declara una func como asincronica.
// Cuando una funcion se declara con Asinc, Automaticamente devuelve una promesa

// Await es una palabra clave q se usa dentro de Asinc par pausar la ejecucion hasta q se devuelva la promesa.


function espera1seg(){
    return new Promise((resolve) => {
        setTimeout(()=>{
            resolve("completado!");
        },1000);
    });
}

async function ejecutar() {
    console.log("Inicio la Ejecucion");
    const resultado = await mipromesa();
    console.log(resultado);
    console.log("acabo la operacion")
}
ejecutar();

// Falta cambiar la promise de arriba por func, ya q asinc trabja con promise pero pide una func
//func (){ 
//promise......}

