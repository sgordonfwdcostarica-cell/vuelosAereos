const request = require('supertest');
const app = require('../../app');

describe('Testing Reserva Controller', () => {

    // Test 1 -> Obtener todas las reservas
    test('Debe obtener todas las reservas', async () => {

        const response = await request(app)
            .get('/api/reservas');

        expect(response.statusCode).toBe(200);

    });

    // Test 2 -> Crear una reserva correctamente
    test('Debe crear una reserva correctamente', async () => {

        const response = await request(app)
            .post('/api/reservas/crear')
            .send({
                usuarioId: 1,
                vueloId: 1,
                precioFinal: 350.00
            });

        expect(response.statusCode).toBe(201);

    });

    // Test 3 -> Cancelar una reserva
    test('Debe cancelar una reserva correctamente', async () => {

        const response = await request(app)
            .put('/api/reservas/cancelar/1');

        expect(response.statusCode).toBe(200);

    });

});