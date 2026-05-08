const Aeropuerto = require('../models/Aeropuerto');

const AeropuertoController = {
    getAll: async (req, res) => {
        try {
            const aeropuertos = await Aeropuerto.findAll();
            res.json(aeropuertos);
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    },
    create: async (req, res) => {
        try {
            const nuevo = await Aeropuerto.create(req.body);
            res.status(201).json(nuevo);
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    }
};

module.exports = AeropuertoController;
