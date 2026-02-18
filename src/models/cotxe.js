const { DataTypes } = require('sequelize');
const db = require('../config/db.config');

const Cotxe = db.define('Cotxe', {
    id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true
    },
    marca: {
        type: DataTypes.STRING,
        allowNull: false
    },
    model: {
        type: DataTypes.STRING,
        allowNull: false
    },
    any: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    matricula: {
        type: DataTypes.STRING,
        unique: true,
        allowNull: false
    },
    estat: {
        type: DataTypes.ENUM('DISPONIBLE', 'NO DISPONIBLE'),
        allowNull: false
    },
    fecha_creacion: {
        type: DataTypes.DATE,
        defaultValue: DataTypes.NOW
    }
}, {
    timestamps: false
});

module.exports = Cotxe;
