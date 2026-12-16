const grpc = require('@grpc/grpc-js');
const ServicioHeroes = require('./servicio');

const ClienteHeroes = grpc.makeGenericClientConstructor(ServicioHeroes, 'ServicioHeroes');
const cliente = new ClienteHeroes('localhost:3000', grpc.credentials.createInsecure());

function mostrar(heroe) {
    console.log('--- Heroe recibido desde el servidor ---');
    console.log(`ID: ${heroe.id}`);
    console.log(`Nombre: ${heroe.nombre}`);
    console.log(`Nombre real: ${heroe.nombreReal}`);
    console.log(`Editorial: ${heroe.editorial}`);
    console.log(`Inteligencia: ${heroe.inteligencia}`);
    console.log(`Fuerza: ${heroe.fuerza}`);
}

function responder(error, heroe) {
    if (error) {
        console.log('Error:', error.details);
    } else {
        mostrar(heroe);
    }
    console.log('\nEscribe otro ID o nombre (o "salir" para terminar):');
}

console.log('Escribe el ID (ej. 70) o el nombre (ej. Batman) del heroe:');

process.stdin.on('data', entrada => {
    const texto = entrada.toString().trim();

    if (texto.toLowerCase() === 'salir') {
        cliente.close();
        process.exit();
    }

    if (texto === '') return;

    if (!isNaN(texto)) {
        cliente.ObtenerHeroe({ id: Number(texto) }, responder);
    } else {
        cliente.BuscarHeroe({ nombre: texto }, responder);
    }
});