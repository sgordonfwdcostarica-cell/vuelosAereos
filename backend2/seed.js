const sequelize = require('./src/config/db');
const { Aeropuerto, Vuelo, Usuario } = require('./index');
const bcrypt = require('bcryptjs');

const seed = async () => {
  try {
    await sequelize.sync({ force: true });
    console.log('Base de datos reseteada');

    const a1 = await Aeropuerto.create({ nombre: 'Ministro Pistarini', ciudad: 'Buenos Aires', pais: 'Argentina', codigo_iata: 'EZE' });
    const a2 = await Aeropuerto.create({ nombre: 'Barajas', ciudad: 'Madrid', pais: 'España', codigo_iata: 'MAD' });
    const a3 = await Aeropuerto.create({ nombre: 'John F. Kennedy', ciudad: 'Nueva York', pais: 'EE.UU.', codigo_iata: 'JFK' });

    await Vuelo.create({ numero_vuelo: 'AV101', origenId: a1.id, destinoId: a2.id, fecha_salida: new Date(Date.now() + 86400000 * 2), precio: 1200.50 });
    await Vuelo.create({ numero_vuelo: 'AV202', origenId: a2.id, destinoId: a3.id, fecha_salida: new Date(Date.now() + 86400000 * 5), precio: 950.00 });
    await Vuelo.create({ numero_vuelo: 'AV303', origenId: a3.id, destinoId: a1.id, fecha_salida: new Date(Date.now() + 86400000 * 7), precio: 1500.00 });

    const hashedAdmin = await bcrypt.hash('admin123', 10);
    const hashedUser = await bcrypt.hash('cliente123', 10);
    
    await Usuario.create({ nombre: 'Admin Sistema', email: 'admin@aerovuelos.com', password: hashedAdmin, rol: 'admin' });
    await Usuario.create({ nombre: 'Juan Cliente', email: 'cliente@aerovuelos.com', password: hashedUser, rol: 'cliente' });
    
    console.log('Seed finalizado con éxito');
    process.exit(0);
  } catch (error) {
    console.error('Error en seed:', error);
    process.exit(1);
  }
};

seed();
