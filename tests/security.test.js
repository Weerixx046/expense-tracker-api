const request = require('supertest');
const app = require('../src/app');

describe('API Security - Auth Middleware', () => {
  test('GET /api/transactions without token should return 401', async () => {
    // Act: ยิง API แบบไม่แนบ Token
    const res = await request(app).get('/api/transactions');

    // Assert: ต้องได้ 401 และมีข้อความ error
    expect(res.statusCode).toBe(401);
    expect(res.body).toHaveProperty('message');
  });

  test('GET /api/transactions with invalid token should return 401', async()=>{
    const res = await request(app).get('/api/transactions').set('Authorization','Bearer fake-invalid-token');
    expect(res.statusCode).toBe(401);
  });

  test('GET /api/categories without token should return 401',async () =>{
      const res = await request(app).get('/api/categories');
      expect(res.statusCode).toBe(401);
      expect(res.body).toHaveProperty('message');
  });

  test('GET /api/auth/me without token should return 401',async ()=>{
    const res  = await request(app).get('/api/auth/me');
    expect(res.statusCode).toBe(401);
    expect(res.body).toHaveProperty('message');
  });

  test('GET /api/auth/me invalid header format (does not start with Bearer) should return 401',async ()=>{
    const res = await request(app)
    .get('/api/auth/me')
    .set('Authorization', 'fake-invalid-token');
    expect(res.statusCode).toBe(401);
    expect(res.body).toHaveProperty('message');
  })
});