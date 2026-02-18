const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/user');

exports.register = async (req, res) => {
    try {
        const { nombre, email, contraseña, rol } = req.body;

        const hash = await bcrypt.hash(contraseña, 10);

        const user = await User.create({
            name: nombre,
            email,
            password: hash,
            role: rol
        });

        res.status(201).json({ message: 'Usuario creado exitosamente', user });
    } catch (error) {
        res.status(500).json({ message: 'Error al registrar el usuario', error });
    }
};

exports.login = async (req, res) => {
    try {
        const { email, contraseña } = req.body;

        const user = await User.findOne({ where: { email } });

        if (!user) {
            return res.status(400).json({ message: 'Usuario no encontrado' });
        }

        const validPassword = await bcrypt.compare(contrasenya, user.contrasenya);

        if (!validPassword) {
            return res.status(400).json({ message: 'Contraseña incorrecta' });
        }

        const token = jwt.sign({ id: user.id, rol: user.role }, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRATION });

        res.json({ message: 'Inicio de sesión exitoso', token });
    } catch (error) {
        res.status(500).json({ message: 'Error en el login', error });
    }
};
