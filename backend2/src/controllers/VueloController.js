const Vuelo = require('../models/Vuelo');
const Aeropuerto = require('../models/Aeropuerto');

const VueloController = {
    getAll: async (req, res) => {
        try {
            const vuelos = await Vuelo.findAll({
                include: [
                    { model: Aeropuerto, as: 'origen' },
                    { model: Aeropuerto, as: 'destino' }
                ]
            });
            res.json(vuelos);
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    },
    getById: async (req, res) => {
        try {
            const vuelo = await Vuelo.findByPk(req.params.id, {
                include: [
                    { model: Aeropuerto, as: 'origen' },
                    { model: Aeropuerto, as: 'destino' }
                ]
            });
            if (!vuelo) return res.status(404).json({ mensaje: 'Vuelo no encontrado' });
            res.json(vuelo);
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    },
    create: async (req, res) => {
        try {
            const nuevo = await Vuelo.create(req.body);
            res.status(201).json(nuevo);
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    },
    update: async (req, res) => {
        try {
            await Vuelo.update(req.body, { where: { id: req.params.id } });
            res.json({ mensaje: 'Vuelo actualizado' });
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    },
    delete: async (req, res) => {
        try {
            await Vuelo.destroy({ where: { id: req.params.id } });
            res.json({ mensaje: 'Vuelo eliminado' });
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    }
};

module.exports = VueloController;
