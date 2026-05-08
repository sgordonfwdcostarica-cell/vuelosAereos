const request = require('supertest');
const app = require('../../app');

describe('Testing Aeropuerto Controller', () => {

    // Test 1 -> Obtener todos los aeropuertos
    test('Debe obtener todos los aeropuertos', async () => {

        const response = await request(app)
            .get('/api/aeropuertos');

        expect(response.statusCode).toBe(200);

    });

    // Test 2 -> Crear aeropuerto correctamente
    test('Debe crear un aeropuerto correctamente', async () => {

        const response = await request(app)
            .post('/api/aeropuertos/crear')
            .send({
                nombre: 'Aeropuerto Juan Santamaría',
                ciudad: 'San José',
                pais: 'Costa Rica',
                codigo_iata: 'SJO'
            });

        expect(response.statusCode).toBe(201);

    });

    // Test 3 -> Error al crear aeropuerto sin datos
    test('Debe fallar si faltan datos', async () => {

        const response = await request(app)
            .post('/api/aeropuertos/crear')
            .send({});

        expect(response.statusCode).toBe(500);

    });

});