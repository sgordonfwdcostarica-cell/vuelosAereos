const express = require("express");
const cors = require("cors");

const app = express();

// DB
require("./src/config/db");

// Relaciones
require("./indexModels");

// Middlewares
app.use(express.json());
app.use(cors());

// Routes
const usuarioRoutes = require("./src/routes/UsuarioRoutes");
const vueloRoutes = require("./src/routes/VueloRoutes");
const aeropuertoRoutes = require("./src/routes/AeropuertoRoutes");
const reservaRoutes = require("./src/routes/ReservaRoutes");

app.use("/api/usuarios", usuarioRoutes);
app.use("/api/vuelos", vueloRoutes);
app.use("/api/aeropuertos", aeropuertoRoutes);
app.use("/api/reservas", reservaRoutes);

// EXPORTAR APP
module.exports = app;
