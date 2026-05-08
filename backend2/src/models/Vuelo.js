const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const Vuelo = sequelize.define('Vuelo', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    numero_vuelo: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true
    },
    origenId: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    destinoId: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    fecha_salida: {
        type: DataTypes.DATE,
        allowNull: false
    },
    precio: {
        type: DataTypes.DECIMAL(10, 2),
        allowNull: false
    },
    asientos_disponibles: {
        type: DataTypes.INTEGER,
        allowNull: false,
        defaultValue: 100
    }
}, {
    tableName: 'vuelos',
    timestamps: true
});

module.exports = Vuelo;
