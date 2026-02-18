const express = require('express');
const Reserva = require('../models/reserva');
const { auth } = require('../middleware/auth');
const router = express.Router();

/**
 * @swagger
 * components:
 *   schemas:
 *     Reserva:
 *       type: object
 *       properties:
 *         id:
 *           type: integer
 *         fecha_reserva:
 *           type: string
 *           format: date
 *         estat_reserva:
 *           type: string
 *           enum: [PENDENT, CONFIRMADA, CANCEL·LADA]
 *         usuario_id:
 *           type: integer
 *         cotxe_id:
 *           type: integer
 *         fecha_creacion:
 *           type: string
 *           format: date-time
 */

/**
 * @swagger
 * /api/reservas:
 *   get:
 *     summary: Obtiene todas las reservas (sin autenticación)
 *     tags: [Reservas]
 *     responses:
 *       200:
 *         description: Lista de reservas
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Reserva'
 */
router.get('/', async (req, res) => {
    try {
        const reservas = await Reserva.findAll();
        res.status(200).json(reservas);
    } catch (error) {
        res.status(500).json({ message: 'Error al obtener las reservas', error });
    }
});

/**
 * @swagger
 * /api/reservas/{id}:
 *   get:
 *     summary: Obtiene una reserva por ID (sin autenticación)
 *     tags: [Reservas]
 *     parameters:
 *       - name: id
 *         in: path
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID de la reserva
 *     responses:
 *       200:
 *         description: Reserva encontrada
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Reserva'
 *       404:
 *         description: Reserva no encontrada
 */
router.get('/:id', async (req, res) => {
    try {
        const reserva = await Reserva.findByPk(req.params.id);
        if (reserva) {
            res.status(200).json(reserva);
        } else {
            res.status(404).json({ message: 'Reserva no encontrada' });
        }
    } catch (error) {
        res.status(500).json({ message: 'Error al obtener la reserva', error });
    }
});

/**
 * @swagger
 * /api/reservas:
 *   post:
 *     summary: Crea una nueva reserva (requiere token)
 *     tags: [Reservas]
 *     security:
 *       - BearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - fecha_reserva
 *               - estat_reserva
 *               - usuario_id
 *               - cotxe_id
 *             properties:
 *               fecha_reserva:
 *                 type: string
 *                 format: date
 *               estat_reserva:
 *                 type: string
 *                 enum: [PENDENT, CONFIRMADA, CANCEL·LADA]
 *               usuario_id:
 *                 type: integer
 *               cotxe_id:
 *                 type: integer
 *     responses:
 *       201:
 *         description: Reserva creada exitosamente
 *       401:
 *         description: No autorizado
 *       400:
 *         description: Error en los datos enviados
 */
router.post('/', auth, async (req, res) => {
    try {
        const { fecha_reserva, estat_reserva, usuario_id, cotxe_id } = req.body;
        const reserva = await Reserva.create({ fecha_reserva, estat_reserva, usuario_id, cotxe_id });
        res.status(201).json(reserva);
    } catch (error) {
        res.status(400).json({ message: 'Error al crear la reserva', error });
    }
});

/**
 * @swagger
 * /api/reservas/{id}:
 *   put:
 *     summary: Actualiza una reserva por ID (requiere token)
 *     tags: [Reservas]
 *     security:
 *       - BearerAuth: []
 *     parameters:
 *       - name: id
 *         in: path
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID de la reserva a actualizar
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Reserva'
 *     responses:
 *       200:
 *         description: Reserva actualizada exitosamente
 *       401:
 *         description: No autorizado
 *       404:
 *         description: Reserva no encontrada
 */
router.put('/:id', auth, async (req, res) => {
    try {
        const { fecha_reserva, estat_reserva, usuario_id, cotxe_id } = req.body;
        const reserva = await Reserva.findByPk(req.params.id);
        if (reserva) {
            reserva.fecha_reserva = fecha_reserva || reserva.fecha_reserva;
            reserva.estat_reserva = estat_reserva || reserva.estat_reserva;
            reserva.usuario_id = usuario_id || reserva.usuario_id;
            reserva.cotxe_id = cotxe_id || reserva.cotxe_id;
            await reserva.save();
            res.status(200).json(reserva);
        } else {
            res.status(404).json({ message: 'Reserva no encontrada' });
        }
    } catch (error) {
        res.status(500).json({ message: 'Error al actualizar la reserva', error });
    }
});

/**
 * @swagger
 * /api/reservas/{id}:
 *   delete:
 *     summary: Elimina una reserva por ID (requiere token)
 *     tags: [Reservas]
 *     security:
 *       - BearerAuth: []
 *     parameters:
 *       - name: id
 *         in: path
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID de la reserva a eliminar
 *     responses:
 *       200:
 *         description: Reserva eliminada
 *       401:
 *         description: No autorizado
 *       404:
 *         description: Reserva no encontrada
 */
router.delete('/:id', auth, async (req, res) => {
    try {
        const reserva = await Reserva.findByPk(req.params.id);
        if (reserva) {
            await reserva.destroy();
            res.status(200).json({ message: 'Reserva eliminada' });
        } else {
            res.status(404).json({ message: 'Reserva no encontrada' });
        }
    } catch (error) {
        res.status(500).json({ message: 'Error al eliminar la reserva', error });
    }
});

module.exports = router;