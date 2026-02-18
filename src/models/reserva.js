const { Sequelize, DataTypes } = require('sequelize');
const sequelize = require('../config/db.config');
const User = require('./user');
const Cotxe = require('./cotxe');

const Reserva = sequelize.define('Reserva', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    usuario_id: {  // Debe coincidir exactamente con la base de datos
        type: DataTypes.INTEGER,
        allowNull: false
    },
    cotxe_id: {  // Debe coincidir exactamente con la base de datos
        type: DataTypes.INTEGER,
        allowNull: false
    },
    fecha_reserva: {
        type: DataTypes.DATEONLY,  // La base de datos usa DATE, no DATETIME
        allowNull: false
    },
    estat_reserva: {
        type: DataTypes.ENUM('PENDENT', 'CONFIRMADA', 'CANCEL·LADA'),
        allowNull: false
    },
    fecha_creacion: {
        type: DataTypes.DATE,
        defaultValue: Sequelize.literal('CURRENT_TIMESTAMP')
    }
}, {
    tableName: 'Reserves', // Asegura que use el nombre correcto de la tabla
    timestamps: false // Si no usas createdAt y updatedAt en la DB
});

// Definir relaciones
Reserva.belongsTo(User, { foreignKey: 'usuario_id' });
Reserva.belongsTo(Cotxe, { foreignKey: 'cotxe_id' });

module.exports = Reserva;
