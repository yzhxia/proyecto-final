const express = require('express');
const Producto = require('../models/producto');
const verificarToken = require('../middleware/auth');
const validarProducto = require('../middleware/validarProducto');
const router = express.Router();
const verificarAdmin = require('../middleware/autorizarAdmin');

// la creación de algún producto
router.post('/', verificarToken, verificarAdmin, validarProducto, async (req, res) => {
    try {
        const producto = await Producto.create(req.body);
        res.status(201).json(producto);
    } catch (error) {
        res.status(400).json({
            error: 'No se pudo crear el producto'
        });
    }
});

// la consulta de todos los productos
router.get('/', async (req, res) => {
    try {
        const productos = await Producto.find();
        res.json(productos);
    } catch (error) {
        res.status(500).json({
            error: 'Error al consultar productos'
        });
    }
});

// la consulta de un producto por ID
router.get('/:id', async (req, res) => {
    try {
        const producto = await Producto.findById(req.params.id);
        if (!producto) {
            return res.status(404).json({
                error: 'Producto no encontrado'
            });
        }
        res.json(producto);
    } catch (error) {
        res.status(400).json({
            error: 'ID no valido'
        });
    }
});

// la actualización de algún producto
router.put('/:id', verificarToken, verificarAdmin, validarProducto, async (req, res) => {
    try {
        const producto = await Producto.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );
        if (!producto) {
            return res.status(404).json({
                error: 'Producto no encontrado'
            });
        }
        res.json(producto);
    } catch (error) {
        res.status(400).json({
            error: 'No se pudo actualizar el producto'
        });
    }
});

// la eliminación de algún producto
router.delete('/:id', verificarToken, verificarAdmin, async (req, res) => {
    try {
        const producto = await Producto.findByIdAndDelete(req.params.id);

        if (!producto) {
            return res.status(404).json({
                error: 'Producto no encontrado'
            });
        }
        res.json({
            mensaje: 'Producto eliminado correctamente'
        });
    } catch (error) {
        res.status(400).json({
            error: 'No se pudo eliminar el producto'
        });
    }
});
module.exports = router;