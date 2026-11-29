const jwt = require('jsonwebtoken');
function verificarToken(req, res, next) {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
        return res.status(401).json({
            error: 'No autorizado'
        });
    }
    const token = authHeader.split(' ')[1];
    try {
        const usuario = jwt.verify(token, process.env.JWT_SECRET);
        req.usuario = usuario;
        next();
    } catch (error) {
        return res.status(401).json({
            error: 'Token invalido'
            // como el token de fortnite jej
        });
    }
}
module.exports = verificarToken;