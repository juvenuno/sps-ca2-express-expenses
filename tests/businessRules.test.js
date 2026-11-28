const request = require('supertest');
const app = require('../server');

describe('Business Rule Validation', () => {

  test('claim amount should not be negative', async () => {

    const response = await request(app)
      .post('/claim/new')
      .send({
        merchant: 'Laptop Store',
        amount: -500,
        note: 'Negative expense'
      });

    expect(response.status).not.toBe(200);

  });

});