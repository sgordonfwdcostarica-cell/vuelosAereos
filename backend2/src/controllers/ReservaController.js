const Reserva = require('../models/Reserva');
const Vuelo = require('../models/Vuelo');
const Aeropuerto = require('../models/Aeropuerto');

const ReservaController = {
    getAll: async (req, res) => {
        try {
            const reservas = await Reserva.findAll({
                include: [
                    { 
                        model: Vuelo, 
                        include: [
                            { model: Aeropuerto, as: 'origen' },
                            { model: Aeropuerto, as: 'destino' }
                        ]
                    }
                ]
            });
            res.json(reservas);
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    },
    getByUsuario: async (req, res) => {
        try {
            const reservas = await Reserva.findAll({
                where: { usuarioId: req.params.usuarioId },
                include: [
                    { 
                        model: Vuelo, 
                        include: [
                            { model: Aeropuerto, as: 'origen' },
                            { model: Aeropuerto, as: 'destino' }
                        ]
                    }
                ]
            });
            res.json(reservas);
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    },
    create: async (req, res) => {
        try {
            const { usuarioId, vueloId, precioFinal } = req.body;
            const nueva = await Reserva.create({ usuarioId, vueloId, precioFinal });
            res.status(201).json(nueva);
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    },
    cancel: async (req, res) => {
        try {
            await Reserva.update({ estado: 'cancelada' }, { where: { id: req.params.id } });
            res.json({ mensaje: 'Reserva cancelada' });
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    }
};

module.exports = ReservaController;
