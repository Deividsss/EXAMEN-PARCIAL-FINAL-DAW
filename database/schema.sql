CREATE DATABASE IF NOT EXISTS eval_final
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE eval_final;

CREATE TABLE IF NOT EXISTS usuarios (
  id BIGINT NOT NULL AUTO_INCREMENT,
  username VARCHAR(50) NOT NULL,
  password_hash VARCHAR(60) NOT NULL,
  PRIMARY KEY (id),
  UNIQUE KEY uk_usuarios_username (username)
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS estudiantes (
  id BIGINT NOT NULL AUTO_INCREMENT,
  codigo VARCHAR(20) NOT NULL,
  dni VARCHAR(8) NOT NULL,
  nombres VARCHAR(100) NOT NULL,
  apellidos VARCHAR(100) NOT NULL,
  correo_electronico VARCHAR(150) NOT NULL,
  carrera_profesional VARCHAR(100) NOT NULL,
  PRIMARY KEY (id),
  UNIQUE KEY uk_estudiantes_codigo (codigo),
  UNIQUE KEY uk_estudiantes_dni (dni),
  UNIQUE KEY uk_estudiantes_correo (correo_electronico)
) ENGINE=InnoDB;
