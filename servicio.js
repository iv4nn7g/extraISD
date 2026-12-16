const aJSON = objeto => Buffer.from(JSON.stringify(objeto));
const deJSON = buffer => JSON.parse(buffer.toString());

function crearProcedimiento(nombre) {
    return {
        path: `/ServicioHeroes/${nombre}`,
        requestStream: false,
        responseStream: false,
        requestSerialize: aJSON,
        requestDeserialize: deJSON,
        responseSerialize: aJSON,
        responseDeserialize: deJSON
    };
}


const ServicioHeroes = {
    ObtenerHeroe: crearProcedimiento('ObtenerHeroe'),
    BuscarHeroe: crearProcedimiento('BuscarHeroe')
};

module.exports = ServicioHeroes;