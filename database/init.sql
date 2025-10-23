-- Script de inicialización para la base de datos
-- Base de datos: db_carlos_ramos
-- Autor: Carlos Rafael Ramos Molina

-- Crear la base de datos si no existe
CREATE DATABASE IF NOT EXISTS db_carlos_ramos;

-- Usar la base de datos
USE db_carlos_ramos;

-- Crear tabla de estudiantes
CREATE TABLE IF NOT EXISTS students (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  age INT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Insertar datos de prueba
INSERT INTO students (name, age) VALUES 
  ('Juan Pérez', 20),
  ('María García', 22),
  ('Pedro Martínez', 19);

-- Mostrar mensaje de confirmación
SELECT 'Base de datos inicializada correctamente' AS message;