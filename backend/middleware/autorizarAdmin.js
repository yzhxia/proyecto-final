function verificarAdmin(req, res, next) {
    if (!req.usuario || req.usuario.rol !== 'admin') {
        return res.status(403).json({
            error: 'No tienes permisos para realizar esta operación'
        });
    }
    next();
}
module.exports = verificarAdmin;