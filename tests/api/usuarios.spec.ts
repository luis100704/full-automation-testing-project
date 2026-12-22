import { test, expect } from '@playwright/test';

const BASE_URL = 'https://jsonplaceholder.typicode.com';

interface User {
    id: number;
    name: string;
    username: string;
    email: string;
    phone: string;
}


test('Consultar todos los usuarios', async ({ request }) => {

    const response = await request.get(`${BASE_URL}/users`);

    expect(response.status()).toBe(200);

    const users = await response.json();

    expect(users.length).toBeGreaterThan(0);

});


test('Consultar usuario por ID', async ({ request }) => {

    const userId = 1;
    
    const response = await request.get(`${BASE_URL}/users/${userId}`);

    expect(response.status()).toBe(200);

    const user = await response.json();

    expect(user.id).toBe(userId);

});


test('Consultar todas las publicaciones', async ({ request }) => {

    const response = await request.get(`${BASE_URL}/posts`);

    expect(response.status()).toBe(200);

    const posts = await response.json();

    expect(posts.length).toBeGreaterThan(0);

    expect(Array.isArray(posts)).toBe(true);

});


test('Consultar publicaciones usuario 2', async ({ request }) => {

    const response = await request.get(`${BASE_URL}/posts`, {
        params: {
            userId: 2
        }
    });

    expect(response.status()).toBe(200);

    const posts = await response.json();

    expect(posts.length).toBeGreaterThan(0);

    for (const post of posts) {
        expect(post.userId).toBe(2);
    }

});


test('Validar respuesta HTTP de un usuario', async ({ request }) => {
    const response = await request.get(`${BASE_URL}/users/1`);

    // Comprobar código HTTP
    expect(response.status()).toBe(200);

    // Comprobar que la respuesta es satisfactoria
    expect(response.ok()).toBe(true);

    // Comprobar cabeceras
    const headers = response.headers();
    expect(headers['content-type']).toContain('application/json');

    // Analizar el cuerpo JSON
    const user = await response.json();

    expect(user.id).toBe(1);
    expect(user.name).toBeTruthy();
    expect(user.email).toBeTruthy();
});


test('Crear un nuevo usuario', async ({ request }) => {
    const newUser = {
        name: 'Luis',
        username: 'betroy',
        email: 'luis@test.com'
    };

    const response = await request.post(`${BASE_URL}/users`, {
        data: newUser
    });

    // Comprobar código HTTP
    expect(response.status()).toBe(201);

    // Comprobar respuesta satisfactoria
    expect(response.ok()).toBe(true);

    // Obtener respuesta JSON
    const createdUser = await response.json();

    // Validar datos devueltos
    expect(createdUser.name).toBe(newUser.name);
    expect(createdUser.username).toBe(newUser.username);
    expect(createdUser.email).toBe(newUser.email);

    // Comprobar que devuelve un ID
    expect(createdUser.id).toBeTruthy();
});


test('Actualizar usuario mediante PUT', async ({ request }) => {
    const updatedUser = {
        id: 1,
        name: 'Luis Actualizado',
        username: 'betroy',
        email: 'actualizado@test.com'
    };

    const response = await request.put(`${BASE_URL}/users/1`, {
        data: updatedUser
    });

    expect(response.status()).toBe(200);
    expect(response.ok()).toBe(true);

    const user = await response.json();

    expect(user.id).toBe(1);
    expect(user.name).toBe(updatedUser.name);
    expect(user.username).toBe(updatedUser.username);
    expect(user.email).toBe(updatedUser.email);
});


test('Actualizar email mediante PATCH', async ({ request }) => {
    const updatedData = {
        email: 'nuevoemail@test.com'
    };

    const response = await request.patch(`${BASE_URL}/users/1`, {
        data: updatedData
    });

    expect(response.status()).toBe(200);
    expect(response.ok()).toBe(true);

    const user = await response.json();

    expect(user.email).toBe(updatedData.email);
    expect(user.id).toBe(1);
});


test('Eliminar usuario mediante DELETE', async ({ request }) => {
    const response = await request.delete(`${BASE_URL}/users/1`);

    expect(response.status()).toBe(200);
    expect(response.ok()).toBe(true);
});


test('Consultar usuario mediante Path Params', async ({ request }) => {
    const userId = 5;

    const response = await request.get(`${BASE_URL}/users/${userId}`);

    expect(response.status()).toBe(200);

    const user = await response.json();

    expect(user.id).toBe(userId);
});


test('Filtrar publicaciones mediante Query Params', async ({ request }) => {
    const response = await request.get(`${BASE_URL}/posts`, {
        params: {
            userId: 2,
            id: 11
        }
    });

    expect(response.status()).toBe(200);

    const posts = await response.json();

    expect(posts.length).toBe(1);
    expect(posts[0].userId).toBe(2);
    expect(posts[0].id).toBe(11);
});


test('Consultar usuario enviando Headers', async ({ request }) => {
    const response = await request.get(`${BASE_URL}/users/1`, {
        headers: {
            'Accept': 'application/json'
        }
    });

    expect(response.status()).toBe(200);

    const user = await response.json();

    expect(user.id).toBe(1);
    expect(response.headers()['content-type']).toContain('application/json');
});


test('Validar estructura completa de respuesta de usuario', async ({ request }) => {
    const response = await request.get(`${BASE_URL}/users/1`);

    // Validar estado HTTP
    expect(response.status()).toBe(200);
    expect(response.ok()).toBe(true);

    // Validar cabeceras
    const headers = response.headers();
    expect(headers['content-type']).toContain('application/json');

    // Obtener el cuerpo JSON
    const user = await response.json();

    // Validar estructura
    expect(user).toHaveProperty('id');
    expect(user).toHaveProperty('name');
    expect(user).toHaveProperty('username');
    expect(user).toHaveProperty('email');

    // Validar valores
    expect(user.id).toBe(1);
    expect(user.name).toBeTruthy();
    expect(user.email).toContain('@');
});


test('Validar datos de usuario con assertions avanzadas', async ({ request }) => {
    const response = await request.get(`${BASE_URL}/users/1`);

    expect(response.status()).toBe(200);

    const user = await response.json();

    // Comparación exacta
    expect(user.id).toBe(1);

    // Comparación parcial del objeto
    expect(user).toMatchObject({
        id: 1,
        name: 'Leanne Graham'
    });

    // Comprobar contenido
    expect(user.email).toContain('@');

    // Comprobar que los valores existen
    expect(user.name).toBeTruthy();

    // Comprobar que el email no está vacío
    expect(user.email).not.toBe('');

    // Comprobar propiedades
    expect(user).toHaveProperty('username');
});


test('Validar publicaciones con assertions de arrays', async ({ request }) => {
    const response = await request.get(`${BASE_URL}/posts`);

    expect(response.status()).toBe(200);

    const posts = await response.json();

    // Comprobar que es un array
    expect(Array.isArray(posts)).toBe(true);

    // Comprobar que contiene elementos
    expect(posts.length).toBeGreaterThan(0);

    // Comprobar que existe una publicación concreta
    expect(posts).toContainEqual(
        expect.objectContaining({
            id: 1,
            userId: 1
        })
    );
});


test('Validar respuesta completa de usuario', async ({ request }) => {
    const userId = 1;

    const response = await request.get(`${BASE_URL}/users/${userId}`);

    expect(response.status()).toBe(200);

    const user = await response.json();

    expect(user).toMatchObject({
        id: 1,
        name: 'Leanne Graham',
        username: 'Bret'
    });

    expect(user.email).toContain('@');
    expect(user.address).toBeTruthy();
    expect(user.company).toBeTruthy();
});


test('Validar usuario existente', async ({ request }) => {
    const userId = 3;

    const response = await request.get(`${BASE_URL}/users/${userId}`);

    expect(response.status()).toBe(200);
    expect(response.ok()).toBe(true);

    const user = await response.json();

    expect(user.id).toBe(3);
});


test('Validar usuario inexistente', async ({ request }) => {
    const userId = 999;

    const response = await request.get(`${BASE_URL}/users/${userId}`);

    expect(response.status()).toBe(404);
    expect(response.ok()).toBe(false);

});


test('Validación funcional', async ({ request }) => {
    const userId = 5;

    const response = await request.get(`${BASE_URL}/users/${userId}`);

    expect(response.status()).toBe(200);

    const user = await response.json();

    expect(user.id).toBe(5);
    expect(user.name).toBeTruthy();
    expect(user.username).toBeTruthy();
    expect(user.email).toBeTruthy();
    expect(user.phone).toBeTruthy();
    expect(user.email).toContain('@');
});


test('Validar tipos de datos de un usuario', async ({ request }) => {
    const response = await request.get(`${BASE_URL}/users/1`);

    expect(response.status()).toBe(200);

    const user: User = await response.json();

    expect(typeof user.id).toBe('number');
    expect(typeof user.name).toBe('string');
    expect(typeof user.username).toBe('string');
    expect(typeof user.email).toBe('string');
    expect(typeof user.phone).toBe('string');
});


test('Validar estructura de dirección del usuario', async ({ request }) => {
    const response = await request.get(`${BASE_URL}/users/1`);

    expect(response.status()).toBe(200);

    const user = await response.json();

    expect(typeof user.address).toBe('object');
    expect(user.address).not.toBeNull();

    expect(user.address).toHaveProperty('street');
    expect(user.address).toHaveProperty('city');
    expect(user.address).toHaveProperty('zipcode');

    expect(typeof user.address.city).toBe('string');
    expect(typeof user.address.geo.lat).toBe('string');
});


test('Validar estructura de publicaciones', async ({ request }) => {
    const response = await request.get(`${BASE_URL}/posts`);

    expect(response.status()).toBe(200);

    const posts = await response.json();

    expect(Array.isArray(posts)).toBe(true);
    expect(posts.length).toBeGreaterThan(0);

    expect(typeof posts[0].id).toBe('number');
    expect(typeof posts[0].userId).toBe('number');
    expect(typeof posts[0].title).toBe('string');
    expect(typeof posts[0].body).toBe('string');
});


test('Validar headers de respuesta de usuario', async ({ request }) => {
    const response = await request.get(`${BASE_URL}/users/1`);

    expect(response.status()).toBe(200);

    const headers = response.headers();

    expect(headers['content-type']).toContain('application/json');
    expect(headers['content-type']).toBeTruthy();
});


test('Validar campos obligatorios de usuario', async ({ request }) => {
    const response = await request.get(`${BASE_URL}/users/1`);

    expect(response.status()).toBe(200);

    const user = await response.json();

    expect(user.name).not.toBe('');
    expect(user.username).not.toBe('');
    expect(user.email).not.toBe('');
    expect(user.phone).not.toBe('');

    expect(user.name).not.toBeNull();
    expect(user.email).not.toBeNull();
});


test('Validar datos esperados de usuario', async ({ request }) => {
    const userId = 2;

    const response = await request.get(`${BASE_URL}/users/${userId}`);

    expect(response.status()).toBe(200);

    const user = await response.json();

    expect(user.id).toBe(userId);
    expect(user.name).toBe('Ervin Howell');
    expect(user.username).toBe('Antonette');
    expect(user.email).toContain('@');
});


test('Consultar usuario existente correctamente', async ({ request }) => {
    const userId = 3;

    const response = await request.get(`${BASE_URL}/users/${userId}`);

    expect(response.status()).toBe(200);

    const user = await response.json();

    expect(user.id).toBe(userId);
    expect(user.name).toBeTruthy();
});


test('Rechazar consulta de usuario inexistente', async ({ request }) => {
    const userId = 999;

    const response = await request.get(`${BASE_URL}/users/${userId}`);

    expect(response.status()).toBe(404);
    expect(response.ok()).toBe(false);
});


test('Consultar usuario con identificador cero', async ({ request }) => {
    const userId = 0;

    const response = await request.get(`${BASE_URL}/users/${userId}`);

    expect(response.status()).toBe(404);
    expect(response.ok()).toBe(false);
});