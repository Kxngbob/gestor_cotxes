const jwt = require('jsonwebtoken');
const User = require('../models/user');

const auth = async (req, res, next) => {
    try {
        // Tomar token del header Authorization
        const token = req.header('Authorization')?.replace('Bearer ', '');
        if (!token) {
            return res.status(401).json({ error: 'Please authenticate' });
        }

        // Verificar token
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        const user = await User.findByPk(decoded.userId); // Coincide con userId del token

        if (!user) {
            return res.status(401).json({ error: 'Please authenticate' });
        }

        // Guardar usuario en la request
        req.user = user;
        next();
    } catch (error) {
        res.status(401).json({ error: 'Please authenticate' });
    }
};

// Middleware opcional para solo admins
const isAdmin = async (req, res, next) => {
    if (req.user.rol !== 'ADMIN') {
        return res.status(403).json({ error: 'Access denied' });
    }
    next();
};

module.exports = { auth, isAdmin };