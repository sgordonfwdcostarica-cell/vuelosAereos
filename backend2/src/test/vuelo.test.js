const request = require('supertest');
const app = require('../../app');

describe('Testing Vuelo Controller', () => {

    // Test 1 -> Obtener todos los vuelos
    test('Debe obtener todos los vuelos', async () => {

        const response = await request(app)
            .get('/api/vuelos');

        expect(response.statusCode).toBe(200);

    });

    // Test 2 -> Crear un vuelo correctamente
    test('Debe crear un vuelo correctamente', async () => {

        const response = await request(app)
            .post('/api/vuelos/crear')
            .send({
                numero_vuelo: 'CR2025',
                origenId: 1,
                destinoId: 2,
                fecha_salida: '2026-05-10 10:00:00',
                precio: 450.00,
                asientos_disponibles: 120
            });

        expect(response.statusCode).toBe(201);

    });

    // Test 3 -> Eliminar un vuelo
    test('Debe eliminar un vuelo correctamente', async () => {

        const response = await request(app)
            .delete('/api/vuelos/eliminar/1');

        expect(response.statusCode).toBe(200);

    });

});