const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const Aeropuerto = sequelize.define('Aeropuerto', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    nombre: {
        type: DataTypes.STRING,
        allowNull: false
    },
    ciudad: {
        type: DataTypes.STRING,
        allowNull: false
    },
    pais: {
        type: DataTypes.STRING,
        allowNull: false
    },
    codigo_iata: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true
    }
}, {
    tableName: 'aeropuertos',
    timestamps: true
});

module.exports = Aeropuerto;
