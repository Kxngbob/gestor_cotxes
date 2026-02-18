const express = require('express');
const router = express.Router();
const Cotxe = require('../models/cotxe'); // Importa el modelo
const { auth } = require('../middleware/auth'); // Middleware de autenticación

/**
 * @swagger
 * /api/cotxes:
 *   get:
 *     summary: Obtener todos los cotxes (sin autenticación)
 *     tags: [Cotxes]
 *     responses:
 *       200:
 *         description: Lista de cotxes
 */
router.get('/', async (req, res) => {
    try {
        const cotxes = await Cotxe.findAll();
        res.json(cotxes);
    } catch (error) {
        res.status(500).json({ error: 'Error al obtener los cotxes' });
    }
});

/**
 * @swagger
 * /api/cotxes:
 *   post:
 *     summary: Agregar un nuevo cotxe (requiere autenticación)
 *     security:
 *       - BearerAuth: []
 *     tags: [Cotxes]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - marca
 *               - model
 *               - any
 *               - matricula
 *               - estat
 *             properties:
 *               marca:
 *                 type: string
 *               model:
 *                 type: string
 *               any:
 *                 type: integer
 *               matricula:
 *                 type: string
 *               estat:
 *                 type: string
 *                 enum: [DISPONIBLE, NO DISPONIBLE]
 *     responses:
 *       201:
 *         description: Cotxe creado con éxito
 *       401:
 *         description: Se requiere autenticación con token
 */
router.post('/', auth, async (req, res) => {
    const { marca, model, any, matricula, estat } = req.body;

    if (!marca || !model || !any || !matricula || !estat) {
        return res.status(400).json({ error: 'Todos los campos son obligatorios' });
    }

    try {
        const nuevoCotxe = await Cotxe.create({ marca, model, any, matricula, estat });
        res.status(201).json(nuevoCotxe);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Error al agregar el cotxe' });
    }
});

module.exports = router;
