//callback
//funcion q se da de argumento a otra funcion
// el argumento es el call back (llama a otra func de nuevo)

function ejecutar2segdsp(callback){
    setTimeout(function(){
        callback();

    },2000)
}
function choripan(){
    console.log("pan con choripan");
}

ejecutar2segdsp(choripan);