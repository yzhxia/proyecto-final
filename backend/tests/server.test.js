const request = require('supertest');
const assert = require('node:assert/strict');
const { test } = require('node:test');
const jwt = require('jsonwebtoken');

const app = require('../server');

// comprobamos que el servidor responda correctamente
test('GET / debe mostrar el mensaje del servidor', async () => {
    const respuesta = await request(app).get('/');
    assert.equal(respuesta.status, 200);
    assert.equal(respuesta.text, 'Servidor funcionando correctamente');
});

// comprobamos la validación de la API externa
test('La búsqueda externa debe rechazar una consulta vacía', async () => {
    const respuesta = await request(app).get('/api/externa/buscar');
    assert.equal(respuesta.status, 400);
    assert.equal(respuesta.body.error, 'Debes escribir un producto para buscar');
});

// comprobamos que no se pueda crear un producto sin token
test('No debe permitir crear productos sin autenticación', async () => {
    const respuesta = await request(app)
        .post('/api/productos')
        .send({
            nombre: 'Producto de prueba',
            precio: 100,
            cantidad: 5
        });
    assert.equal(respuesta.status, 401);
    assert.equal(respuesta.body.error, 'No autorizado');
});

// comprobamos que un usuario normal no pueda crear productos
test('No debe permitir que un usuario normal cree productos', async () => {
    const token = jwt.sign(
        { id: 'usuario-prueba', rol: 'usuario' },
        process.env.JWT_SECRET
    );
    const respuesta = await request(app)
        .post('/api/productos')
        .set('Authorization', `Bearer ${token}`)
        .send({
            nombre: 'Producto de prueba',
            precio: 100,
            cantidad: 5
        });
    assert.equal(respuesta.status, 403);
});

// comprobamos la validación de los datos de un administrador
test('Debe rechazar productos sin nombre', async () => {
    const token = jwt.sign(
        { id: 'admin-prueba', rol: 'admin' },
        process.env.JWT_SECRET
    );
    const respuesta = await request(app)
        .post('/api/productos')
        .set('Authorization', `Bearer ${token}`)
        .send({
            nombre: '',
            precio: 100,
            cantidad: 5
        });
    assert.equal(respuesta.status, 400);
    assert.equal(
        respuesta.body.error,
        'El nombre del producto es obligatorio'
    );
});

// comprobamos que no se acepte un precio inválido
test('Debe rechazar productos con precio inválido', async () => {
    const token = jwt.sign(
        { id: 'admin-prueba', rol: 'admin' },
        process.env.JWT_SECRET
    );
    const respuesta = await request(app)
        .post('/api/productos')
        .set('Authorization', `Bearer ${token}`)
        .send({
            nombre: 'Producto de prueba',
            precio: -10,
            cantidad: 5
        });
    assert.equal(respuesta.status, 400);
    assert.equal(
        respuesta.body.error,
        'El precio debe ser un numero valido'
    );
});

// comprobamos que la cantidad sea un número entero válido
test('Debe rechazar productos con cantidad inválida', async () => {
    const token = jwt.sign(
        { id: 'admin-prueba', rol: 'admin' },
        process.env.JWT_SECRET
    );
    const respuesta = await request(app)
        .post('/api/productos')
        .set('Authorization', `Bearer ${token}`)
        .send({
            nombre: 'Producto de prueba',
            precio: 100,
            cantidad: 2.5
        });
    assert.equal(respuesta.status, 400);
    assert.equal(
        respuesta.body.error,
        'La cantidad debe ser un numero entero valido'
    );
});


// comprobamos que un token inválido no permita crear productos
test('No debe permitir crear productos con un token inválido', async () => {
    const respuesta = await request(app)
        .post('/api/productos')
        .set('Authorization', 'Bearer token-falso')
        .send({
            nombre: 'Producto de prueba',
            precio: 100,
            cantidad: 5
        });

    assert.equal(respuesta.status, 401);
    assert.equal(respuesta.body.error, 'Token invalido');
});

// comprobamos que un usuario normal no pueda editar productos
test('No debe permitir que un usuario normal edite productos', async () => {
    const token = jwt.sign(
        { id: 'usuario-prueba', rol: 'usuario' },
        process.env.JWT_SECRET
    );

    const respuesta = await request(app)
        .put('/api/productos/507f1f77bcf86cd799439011')
        .set('Authorization', `Bearer ${token}`)
        .send({
            nombre: 'Producto modificado',
            precio: 200,
            cantidad: 10
        });

    assert.equal(respuesta.status, 403);
});

// comprobamos que un usuario normal no pueda eliminar productos
test('No debe permitir que un usuario normal elimine productos', async () => {
    const token = jwt.sign(
        { id: 'usuario-prueba', rol: 'usuario' },
        process.env.JWT_SECRET
    );

    const respuesta = await request(app)
        .delete('/api/productos/507f1f77bcf86cd799439011')
        .set('Authorization', `Bearer ${token}`);

    assert.equal(respuesta.status, 403);
});