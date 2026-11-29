const path = require('path');
require('dotenv').config({
    path: path.join(__dirname, '.env')
});

const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const authRoutes = require('./routes/auth');
const productosRoutes = require('./routes/productos');
const apiExternaRoutes = require('./routes/apiExterna');
const app = express();

// nuestros middlewares generales
app.use(cors());
app.use(express.json());

// la rutita principal
app.get('/', (req, res) => {
    res.send('Servidor funcionando correctamente');
});

app.use(express.static(path.join(__dirname, '../public')));

// las rutas de la aplicación
app.use('/api', authRoutes);
app.use('/api/productos', productosRoutes);
app.use('/api/externa', apiExternaRoutes);

// el middleware para manejar errores
app.use((error, req, res, next) => {
    console.log(error);
    res.status(500).json({
        error: 'Ocurrio un error interno en el servidor'
    });
});

// iniciamos el servidor y conectamos MongoDB
const iniciarServidor = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI);
        console.log('Conectado a MongoDB');
        const PORT = process.env.PORT || 3000;
        app.listen(PORT, () => {
            console.log(`Servidor iniciado en http://localhost:${PORT}`);
        });
    } catch (error) {
        console.log('Error de conexion:', error);
    }
};

// solo iniciamos el servidor cuando ejecutamos este archivo directamente
if (require.main === module) {
    iniciarServidor();
}

module.exports = app;
