const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/user');
const router = express.Router();

/**
 * @swagger
 * /api/auth/login:
 *   post:
 *     tags: [Auth]
 *     summary: Login de un usuario
 *     description: Realiza el login de un usuario con su email y contraseña.
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               email:
 *                 type: string
 *                 example: user@example.com
 *               contrasenya:
 *                 type: string
 *                 example: contraseña123
 *     responses:
 *       200:
 *         description: Login exitoso, devuelve un token JWT.
 *       400:
 *         description: Error en la autenticación.
 *       404:
 *         description: Usuario no encontrado.
 */
router.post('/login', async (req, res) => {
    const { email, contrasenya } = req.body;

    try {
        const user = await User.findOne({ where: { email } });

        if (!user) {
            return res.status(404).json({ message: 'Usuario no encontrado' });
        }

        const isMatch = await bcrypt.compare(contrasenya, user.contrasenya);
        if (!isMatch) {
            return res.status(400).json({ message: 'Contraseña incorrecta' });
        }

        const token = jwt.sign({ userId: user.id, rol: user.rol }, process.env.JWT_SECRET, { expiresIn: '1h' });

        res.json({ token });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Error en el servidor' });
    }
});

/**
 * @swagger
 * /api/auth/register:
 *   post:
 *     tags: [Auth]
 *     summary: Registrar un nuevo usuario
 *     description: Registra un nuevo usuario proporcionando su nombre, email, contraseña y rol.
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               nombre:
 *                 type: string
 *                 example: Juan Pérez
 *               email:
 *                 type: string
 *                 example: juan@example.com
 *               contrasenya:
 *                 type: string
 *                 example: contraseña123
 *               rol:
 *                 type: string
 *                 enum: [ADMIN, USUARI]
 *                 example: USUARI
 *     responses:
 *       201:
 *         description: Usuario registrado correctamente.
 *       400:
 *         description: Error al registrar el usuario.
 */
router.post('/register', async (req, res) => {
    const { nombre, email, contrasenya, rol } = req.body;

    try {
        // Verificar si el usuario ya existe
        const existingUser = await User.findOne({ where: { email } });
        if (existingUser) {
            return res.status(400).json({ message: 'El usuario ya existe' });
        }

        // Hashear la contraseña antes de almacenarla
        const hashedPassword = await bcrypt.hash(contrasenya, 10);

        const newUser = await User.create({
            nombre,
            email,
            contrasenya: hashedPassword,
            rol
        });

        res.status(201).json({ message: 'Usuario registrado correctamente', userId: newUser.id });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Error en el servidor' });
    }
});

module.exports = router;
