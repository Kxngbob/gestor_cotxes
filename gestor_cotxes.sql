-- Crear la base de datos
drop database if exists gestor_cotxes;
CREATE DATABASE if not exists gestor_cotxes;
USE gestor_cotxes;

-- Crear la tabla de usuarios
CREATE TABLE usuarios (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(255) NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    contrasenya VARCHAR(255) NOT NULL,
    rol ENUM('ADMIN', 'USUARI') NOT NULL,
    fecha_creacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Crear la tabla de cotxes
CREATE TABLE cotxes (
    id INT AUTO_INCREMENT PRIMARY KEY,
    marca VARCHAR(100) NOT NULL,
    model VARCHAR(100) NOT NULL,
    any INT NOT NULL,
    matricula VARCHAR(50) UNIQUE NOT NULL,
    estat ENUM('DISPONIBLE', 'NO DISPONIBLE') NOT NULL,
    fecha_creacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Crear la tabla de reserves
CREATE TABLE reserves (
    id INT AUTO_INCREMENT PRIMARY KEY,
    usuario_id INT,
    cotxe_id INT,
    fecha_reserva DATE NOT NULL,
    estat_reserva ENUM('PENDENT', 'CONFIRMADA', 'CANCEL·LADA') NOT NULL,
    fecha_creacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (usuario_id) REFERENCES usuarios(id),
    FOREIGN KEY (cotxe_id) REFERENCES cotxes(id)
);

-- Insertar datos de ejemplo en la tabla de usuarios
INSERT INTO usuarios (nombre, email, contrasenya, rol)
VALUES
('Óscar Mezquita', 'oscar@example.com', 'contraseña_segura', 'ADMIN'),
('Miquel Àngel Molines', 'miquel@example.com', 'contraseña_segura', 'USUARI');

-- Insertar datos de ejemplo en la tabla de cotxes
INSERT INTO cotxes (marca, model, any, matricula, estat)
VALUES
('Toyota', 'Corolla', 2020, '1234XYZ', 'DISPONIBLE'),
('Honda', 'Civic', 2019, '5678ABC', 'NO DISPONIBLE');

-- Insertar datos de ejemplo en la tabla de reserves
INSERT INTO reserves (usuario_id, cotxe_id, fecha_reserva, estat_reserva)
VALUES
(2, 1, '2025-02-25', 'PENDENT');
