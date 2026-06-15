import { describe, test, expect } from '@jest/globals';
import request from 'supertest';
import { app } from '../src/index.js';
describe('API Integration Tests (Q2)', () => {
    test('GET /health returns UP status', async () => {
        const response = await request(app).get('/health');
        expect(response.status).toBe(200);
        expect(response.body.status).toBe('UP');
    });
    test('POST /calculate add operation', async () => {
        const response = await request(app)
            .post('/calculate')
            .send({ a: 5, b: 3, operation: 'add' });
        expect(response.status).toBe(200);
        expect(response.body.result).toBe(8);
    });
});
//# sourceMappingURL=api.test.js.map