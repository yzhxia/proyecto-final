const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const Usuario = require('../models/usuario');

// registramos un nuevo usuario
const registrarUsuario = async (req, res) => {
    try {
        const { username, password } = req.body;
        if (!username || !password) {
            return res.status(400).json({ error: 'Faltan datos' });
        }
        const usuarioExiste = await Usuario.findOne({ username });
        if (usuarioExiste) {
            return res.status(400).json({
                error: 'El usuario ya existe'
            });
        }
        const passwordEncriptada = await bcrypt.hash(password, 10);
        const usuario = await Usuario.create({
            username,
            password: passwordEncriptada
        });
        res.status(201).json({
            mensaje: 'Usuario registrado correctamente',
            id: usuario._id
        });
    } catch (error) {
        res.status(500).json({
            error: 'Error al registrar usuario'
        });
    }
};

// y el inicio de sesión
const iniciarSesion = async (req, res) => {
    try {
        const { username, password } = req.body;
        if (!username || !password) {
            return res.status(400).json({ error: 'Faltan datos' });
        }
        const usuario = await Usuario.findOne({ username });

        console.log('Base de datos:', Usuario.db.name);
        console.log('Colección:', Usuario.collection.name);
        console.log('Usuario buscado:', username);

        console.log('¿Usuario encontrado?', Boolean(usuario));

        if (!usuario) {
            return res.status(401).json({
                error: 'Usuario o contraseña incorrectos'
            });
        }
        const passwordCorrecta = await bcrypt.compare(
            password,
            usuario.password
        );
        console.log('¿Contraseña correcta?', passwordCorrecta);
        if (!passwordCorrecta) {
            return res.status(401).json({
                error: 'Usuario o contraseña incorrectos'
            });
        }
        const token = jwt.sign(
            {
                id: usuario._id,
                rol: usuario.rol
            },
            process.env.JWT_SECRET,
            {
                expiresIn: process.env.JWT_EXPIRES_IN
            }
        );
        res.json({
            mensaje: 'Inicio de sesion correcto',
            token: token,
            usuario: {
                id: usuario._id,
                username: usuario.username,
                rol: usuario.rol
            }
        });
    } catch (error) {
        res.status(500).json({
            error: 'Error al iniciar sesion'
        });
    }
};
module.exports = {
    registrarUsuario,
    iniciarSesion
};