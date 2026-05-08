const Usuario = require('../models/Usuario');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const UsuarioController = {
    getAll: async (req, res) => {
        try {
            const usuarios = await Usuario.findAll();
            res.json(usuarios);
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    },

    create: async (req, res) => {
        try {
            const { nombre, email, password, telefono, rol } = req.body;
            
            // Check if user exists
            const userExists = await Usuario.findOne({ where: { email } });
            if (userExists) {
                return res.status(400).json({ mensaje: 'El usuario ya existe' });
            }

            // Hash password
            const salt = await bcrypt.genSalt(10);
            const hashedPassword = await bcrypt.hash(password, salt);

            const nuevoUsuario = await Usuario.create({
                nombre,
                email,
                password: hashedPassword,
                telefono,
                rol: rol || 'cliente'
            });
            res.status(201).json(nuevoUsuario);
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    },

    login: async (req, res) => {
        try {
            const { email, password } = req.body;

            const usuario = await Usuario.findOne({ where: { email } });
            if (!usuario) {
                return res.status(400).json({ mensaje: 'Credenciales inválidas' });
            }

            const isMatch = await bcrypt.compare(password, usuario.password);
            if (!isMatch) {
                return res.status(400).json({ mensaje: 'Credenciales inválidas' });
            }

            const token = jwt.sign(
                { id: usuario.id, rol: usuario.rol },
                'secret_key_vuelos',
                { expiresIn: '24h' }
            );

            res.json({
                token,
                usuario: {
                    id: usuario.id,
                    nombre: usuario.nombre,
                    email: usuario.email,
                    rol: usuario.rol
                }
            });
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    }
};

module.exports = UsuarioController;
