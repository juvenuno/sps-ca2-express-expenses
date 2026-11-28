const request = require('supertest');
const app = require('../server');

describe('Authorization Security Test', () => {

  test('Unauthenticated users are redirected to login', async () => {

    const response = await request(app)
      .get('/claim/1');

    expect(response.status).toBe(302);
    expect(response.headers.location).toBe('/login');

  });

});