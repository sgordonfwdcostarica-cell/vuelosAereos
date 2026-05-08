const request = require('supertest');
const app = require('../../app');

describe('Testing Pago Controller', () => {

    // Test 1 -> Obtener todos los pagos
    test('Debe obtener todos los pagos', async () => {

        const response = await request(app)
            .get('/api/pagos');

        expect(response.statusCode).toBe(200);

    });

    // Test 2 -> Crear un pago correctamente
    test('Debe crear un pago correctamente', async () => {

        const response = await request(app)
            .post('/api/pagos/crear')
            .send({
                reservaId: 1,
                monto: 250.00,
                metodo_pago: 'Tarjeta',
                estado: 'Pagado'
            });

        expect(response.statusCode).toBe(201);

    });

    // Test 3 -> Error si la reserva no existe
    test('Debe fallar si la reserva no existe', async () => {

        const response = await request(app)
            .post('/api/pagos/crear')
            .send({
                reservaId: 9999,
                monto: 100,
                metodo_pago: 'Efectivo',
                estado: 'Pendiente'
            });

        expect(response.statusCode).toBe(404);

    });

});