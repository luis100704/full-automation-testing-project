import { test, expect } from '@playwright/test';

const BASE_URL = 'https://jsonplaceholder.typicode.com';

test('Validar pertenencia de publicaciones', async ({ request }) => {
    const response = await request.get(`${BASE_URL}/posts?userId=3`);

    expect(response.status()).toBe(200);

    const posts = await response.json();

    expect(Array.isArray(posts)).toBe(true);
    expect(posts.length).toBeGreaterThan(0);

    for (const post of posts) {
    expect(post.userId).toBe(3);
}
});


test('Comparar dos endpoints', async ({ request }) => {

    const firstResponse = await request.get(`${BASE_URL}/posts/5`);

    expect(firstResponse.status()).toBe(200);

    const firstEndpoint = await firstResponse.json();

    const secondResponse = await request.get(`${BASE_URL}/posts`, {
        params: {
            userId: 1,
            id: 5
        }
    });

    expect(secondResponse.status()).toBe(200);

    const secondEndpoint = await secondResponse.json();

    expect(secondEndpoint).toHaveLength(1);

    expect(secondEndpoint[0].id).toBe(firstEndpoint.id);
    expect(secondEndpoint[0].title).toBe(firstEndpoint.title);
    expect(secondEndpoint[0].body).toBe(firstEndpoint.body);
});


test('Validar reglas de negocio', async ({ request }) => {
    const response = await request.get(`${BASE_URL}/users/4`);

    expect(response.status()).toBe(200);

    const user = await response.json();

    expect(user.id).toBe(4);
    expect(user.email).toContain('@');
    expect(user.name).toBeTruthy();
    expect(user.company).toBeTruthy();
    expect(user.company.name).toBeTruthy();
});