const express = require('express');
const router = express.Router();

// buscamos productos en una API externa
router.get('/buscar', async (req, res) => {
    try {
        const busqueda = req.query.q;

        if (!busqueda || !busqueda.trim()) {
            return res.status(400).json({
                error: 'Debes escribir un producto para buscar'
            });
        }
        const respuesta = await fetch(
            `https://dummyjson.com/products/search?q=${encodeURIComponent(busqueda)}`
        );
        if (!respuesta.ok) {
            return res.status(502).json({
                error: 'No se pudo consultar la API externa'
            });
        }
        const datos = await respuesta.json();
        res.json(datos);
    } catch (error) {
        console.error('Error al consultar la API externa:', error);
        res.status(500).json({
            error: 'Ocurrió un error al buscar productos externos'
        });
    }
});

module.exports = router;