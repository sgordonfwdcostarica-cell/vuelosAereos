const app = require("./app");
const sequelize = require("./src/config/db");

sequelize.sync({ alter: true })
    .then(() => {

        console.log("Base de datos sincronizada");

        app.listen(3000, () => {
            console.log("Servidor corriendo en http://localhost:3000");
        });

    })
    .catch(err => {
        console.error("Error al sincronizar base de datos:", err);
    });
