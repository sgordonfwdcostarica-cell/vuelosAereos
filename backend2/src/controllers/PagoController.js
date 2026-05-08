
const Pago = require('../models/Pago');
const Reserva = require('../models/Reserva');

const PagoController = {

    // Obtener todos los pagos
    getAll: async (req, res) => {
        try {

            const pagos = await Pago.findAll({
                include: Reserva
            });

            res.json(pagos);

        } catch (error) {

            res.status(500).json({
                mensaje: 'Error al obtener pagos',
                error: error.message
            });

        }
    },

    // Obtener pago por ID
    getById: async (req, res) => {
        try {

            const pago = await Pago.findByPk(req.params.id, {
                include: Reserva
            });

            if (!pago) {
                return res.status(404).json({
                    mensaje: 'Pago no encontrado'
                });
            }

            res.json(pago);

        } catch (error) {

            res.status(500).json({
                mensaje: 'Error al obtener pago',
                error: error.message
            });

        }
    },

    // Crear pago
    create: async (req, res) => {
        try {

            const {
                reservaId,
                monto,
                metodo_pago,
                estado
            } = req.body;

            // Verificar si existe la reserva
            const reserva = await Reserva.findByPk(reservaId);

            if (!reserva) {
                return res.status(404).json({
                    mensaje: 'La reserva no existe'
                });
            }

            const nuevoPago = await Pago.create({
                reservaId,
                monto,
                metodo_pago,
                estado
            });

            res.status(201).json(nuevoPago);

        } catch (error) {

            res.status(500).json({
                mensaje: 'Error al crear pago',
                error: error.message
            });

        }
    },

    // Actualizar pago
    update: async (req, res) => {
        try {

            const pago = await Pago.findByPk(req.params.id);

            if (!pago) {
                return res.status(404).json({
                    mensaje: 'Pago no encontrado'
                });
            }

            await pago.update(req.body);

            res.json(pago);

        } catch (error) {

            res.status(500).json({
                mensaje: 'Error al actualizar pago',
                error: error.message
            });

        }
    },

    // Eliminar pago
    delete: async (req, res) => {
        try {

            const pago = await Pago.findByPk(req.params.id);

            if (!pago) {
                return res.status(404).json({
                    mensaje: 'Pago no encontrado'
                });
            }

            await pago.destroy();

            res.json({
                mensaje: 'Pago eliminado correctamente'
            });

        } catch (error) {

            res.status(500).json({
                mensaje: 'Error al eliminar pago',
                error: error.message
            });

        }
    }

};

module.exports = PagoController;

