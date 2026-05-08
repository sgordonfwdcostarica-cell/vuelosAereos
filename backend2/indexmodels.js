const Usuario = require("./src/models/Usuario");
const Aeropuerto = require("./src/models/Aeropuerto");
const Vuelo = require("./src/models/Vuelo");
const Reserva = require("./src/models/Reserva");
const Pago = require("./src/models/Pago");

// Relaciones Vuelo
Vuelo.belongsTo(Aeropuerto, {
    as: "origen",
    foreignKey: "origenId"
});

Vuelo.belongsTo(Aeropuerto, {
    as: "destino",
    foreignKey: "destinoId"
});

// Relaciones Reserva
Reserva.belongsTo(Usuario, {
    foreignKey: "usuarioId"
});

Reserva.belongsTo(Vuelo, {
    foreignKey: "vueloId"
});

// Relaciones Pago
Pago.belongsTo(Reserva, {
    foreignKey: "reservaId"
});

Reserva.hasOne(Pago, {
    foreignKey: "reservaId"
});

Usuario.hasMany(Reserva, {
    foreignKey: "usuarioId"
});

Vuelo.hasMany(Reserva, {
    foreignKey: "vueloId"
});