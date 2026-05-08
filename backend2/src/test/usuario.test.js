const request = require('supertest');
const app = require('../../app');

describe('Testing Usuario Controller', () => {

    test('Debe obtener todos los usuarios', async () => {

        const response = await request(app)
            .get('/api/usuarios');

        expect(response.statusCode).toBe(200);

    });

    test('Debe crear un nuevo usuario', async () => {

        const response = await request(app)
            .post('/api/usuarios/crear')
            .send({
                nombre: 'Stacy',
                email: 'stacy@gmail.com',
                password: '123456',
                telefono: '88888888',
                rol: 'cliente'
            });

        expect(response.statusCode).toBe(201);

    });

    test('Debe iniciar sesión correctamente', async () => {

        const response = await request(app)
            .post('/api/usuarios/login')
            .send({
                email: 'stacy@gmail.com',
                password: '123456'
            });

        expect(response.statusCode).toBe(200);

    });

    test('Debe rechazar credenciales inválidas', async () => {

        const response = await request(app)
            .post('/api/usuarios/login')
            .send({
                email: 'incorrecto@gmail.com',
                password: '000000'
            });

        expect(response.statusCode).toBe(400);

    });

});