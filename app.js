const express = require('express');
const app = express();
const PORT = 3000;

// ----------------------------------------------------------------------------------
// MIDDLEWARE OBLIGATORIO: Necesario para que req.body lea objetos JSON
// ----------------------------------------------------------------------------------
app.use(express.json());

// ----------------------------------------------------------------------------------
// 1. req.params (Parámetros de Ruta / URL dinámica)
// Probar en navegador o Postman: GET http://localhost:3000/usuarios/101
// ----------------------------------------------------------------------------------
app.get('/usuarios/:id', (req, res) => {
    const { id } = req.params;

    res.json({
        origen: 'req.params',
        mensaje: `Obteniendo información del usuario con ID: ${id}`,
        idRecibido: id
    });
});
// ----------------------------------------------------------------------------------
// 2. req.query (Parámetros de Consulta / Query Params tras el "?")
// Probar en navegador o Postman: GET http://localhost:3000/productos?categoria=electronica&limite=5
// ----------------------------------------------------------------------------------
app.get('/productos', (req, res) => {
    const { categoria, limite } = req.query;

    res.json({
        origen: 'req.query',
        categoria: categoria || 'todas las categorias',
        limite: parseInt(limite) || 10
    });
});

// ----------------------------------------------------------------------------------
// 3. req.body (Cuerpo de la Petición JSON)
// Probar en Postman: POST http://localhost:3000/usuarios
// Body (raw JSON): { "nombre": "Carlos", "email": "carlos@example.com" }
// ----------------------------------------------------------------------------------
app.post('/usuarios', (req, res) => {
    const { nombre, email, rol } = req.body;

    if (!nombre || !email) {
        return res.status(400).json({ error: 'Nombre y Email son requeridos' });
    }

    res.status(201).json({
        origen: 'req.body',
        mensaje: 'Usuario creado exitosamente',
        usuarioCreado: {
            nombre,
            email,
            rol: rol || 'cliente'
        }
    });
});
// ----------------------------------------------------------------------------------
// 4. req.headers (Encabezados HTTP)
// Probar en Postman: GET http://localhost:3000/perfil
// Header: Authorization: Bearer token123456
// ----------------------------------------------------------------------------------
app.get('/perfil', (req, res) => {
    const token = req.headers['authorization'];
    const userAgent = req.headers['user-agent'];

    if (!token) {
        return res.status(401).json({ error: 'Falta el encabezado "authorization"' });
    }

    res.json({
        origen: 'req.headers',
        mensaje: 'Acceso permitido al perfil',
        tokenRecibido: token,
        navegadorOCliente: userAgent
    });
});

// Iniciar servidor
app.listen(PORT, () => {
    console.log(`Servidor Express corriendo en: http://localhost:${PORT}`);
});