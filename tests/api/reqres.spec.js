const { test, expect } = require('@playwright/test');

const BASE_URL = 'https://reqres.in/api';

test.describe('ReqRes API Testing', () => {
  test('GET single user returns 200 and expected user body shape', async ({ request }) => {
    const res = await request.get(`${BASE_URL}/users/2`);
    expect(res.status()).toBe(200);

    const body = await res.json();
    expect(body).toHaveProperty('data');
    expect(body.data).toMatchObject({
      id: 2,
      email: 'janet.weaver@reqres.in',
      first_name: 'Janet',
      last_name: 'Weaver',
    });
    expect(typeof body.data.avatar).toBe('string');
  });

  test('POST create user returns 201 and created fields', async ({ request }) => {
    const payload = {
      name: 'Gaurav Singh',
      job: 'QA Engineer',
    };
    const res = await request.post(`${BASE_URL}/users`, { data: payload });
    expect(res.status()).toBe(201);

    const body = await res.json();
    expect(body).toMatchObject({
      name: payload.name,
      job: payload.job,
    });
    expect(typeof body.id).toBe('string');
    expect(typeof body.createdAt).toBe('string');
  });

  test('POST login with missing password returns 400 and error field', async ({ request }) => {
    const res = await request.post(`${BASE_URL}/login`, {
      data: { email: 'eve.holt@reqres.in' },
    });
    expect(res.status()).toBe(400);

    const body = await res.json();
    expect(body).toHaveProperty('error');
    expect(typeof body.error).toBe('string');
  });

  test('GET non-existent user returns 404 and empty object', async ({ request }) => {
    const res = await request.get(`${BASE_URL}/users/99999`);
    expect(res.status()).toBe(404);

    const body = await res.json();
    expect(body).toEqual({});
  });
});
