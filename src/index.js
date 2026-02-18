require('dotenv').config();
const express = require('express');
const cors = require('cors');
const swaggerUi = require('swagger-ui-express');
const swaggerJSDoc = require('swagger-jsdoc');
const authRoutes = require('./routes/authRoutes');
const cotxeRoutes = require('./routes/cotxeRoutes');
const userRoutes = require('./routes/userRoutes');
const reservaRoutes = require('./routes/reservasRoutes');
const sequelize = require('./config/db.config');

const app = express();

// Configuración de Swagger JSDoc
const swaggerOptions = {
    definition: {
        openapi: "3.0.0",
        info: {
            title: "Gestor de Cotxes API",
            version: "1.0.0",
            description: "API para gestionar cotxes, reservas y usuarios"
        },
        servers: [{ url: "http://localhost:3000" }],
        components: {
            securitySchemes: {
                BearerAuth: {
                    type: "http",
                    scheme: "bearer",
                    bearerFormat: "JWT"
                }
            }
        }
    },
    apis: ["./routes/*.js"]  
};

const swaggerSpec = swaggerJSDoc(swaggerOptions);

// Middlewares
app.use(cors());
app.use(express.json());
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

// Rutas
app.use('/api/auth', authRoutes);
app.use('/api/cotxes', cotxeRoutes);
app.use('/api/users', userRoutes);
app.use('/api/reservas', reservaRoutes);

// Conexión con la base de datos
sequelize.sync({ force: false })
    .then(() => {
        console.log('Base de datos conectada');
        app.listen(3000, () => {
            console.log('Servidor en puerto 3000');
        });
    })
    .catch((error) => {
        console.error('Error en la conexión a la base de datos:', error);
    });

// Middleware para manejo de errores
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).send('Algo salió mal');
});