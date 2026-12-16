const grpc = require('@grpc/grpc-js');
const ServicioHeroes = require('./servicio');

const API = 'https://akabab.github.io/superhero-api/api';

function convertir(datos) {
    return {
        id: datos.id,
        nombre: datos.name,
        nombreReal: datos.biography.fullName,
        editorial: datos.biography.publisher,
        inteligencia: datos.powerstats.intelligence,
        fuerza: datos.powerstats.strength
    };
}

async function ObtenerHeroe(llamada, callback) {
    console.log('Piden el heroe con id:', llamada.request.id);

    const respuesta = await fetch(`${API}/id/${llamada.request.id}.json`);

    if (!respuesta.ok) {
        return callback({ code: grpc.status.NOT_FOUND, message: 'Heroe no encontrado' });
    }

    const datos = await respuesta.json();

    callback(null, convertir(datos));
}

async function BuscarHeroe(llamada, callback) {
    console.log('Buscan el heroe:', llamada.request.nombre);

    const respuesta = await fetch(`${API}/all.json`);
    const todos = await respuesta.json();

    const heroe = todos.find(h => h.name.toLowerCase() === llamada.request.nombre.toLowerCase());

    if (!heroe) {
        return callback({ code: grpc.status.NOT_FOUND, message: 'Heroe no encontrado' });
    }

    callback(null, convertir(heroe));
}

const servidor = new grpc.Server();

servidor.addService(ServicioHeroes, { ObtenerHeroe, BuscarHeroe });

servidor.bindAsync('localhost:3000', grpc.ServerCredentials.createInsecure(), () => {
    console.log('Servidor gRPC de heroes activo en localhost:3000');
});