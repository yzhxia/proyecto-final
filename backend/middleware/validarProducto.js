function validarProducto(req, res, next) {
    const { nombre, precio, cantidad } = req.body;
    if (!nombre || typeof nombre !== 'string' || !nombre.trim()) {
        return res.status(400).json({
            error: 'El nombre del producto es obligatorio'
        });
    }
    if (precio === undefined || typeof precio !== 'number' || precio < 0) {
        return res.status(400).json({
            error: 'El precio debe ser un numero valido'
        });
    }
    if (!Number.isInteger(cantidad) || cantidad < 0) {
        return res.status(400).json({
            error: 'La cantidad debe ser un numero entero valido'
        });
    }
    next();
}
module.exports = validarProducto;