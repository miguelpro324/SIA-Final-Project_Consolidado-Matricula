-- ==========================================
-- 1. BASE DIMENSIONS (LEVEL 1)
-- ==========================================
INSERT INTO maeareaacademica (id_area, nombre_area) VALUES
  (1, 'CIENCIAS E INGENIERIAS');

INSERT INTO maesede (id_sede, nombre_sede) VALUES
  (1, 'Campus Central');

INSERT INTO maesemestre (id_semestre, denominacion) VALUES
  (1, '2026-I'),
  (20261, '2026-I'),
  (20262, '2026-II');

INSERT INTO maecategoria (cod_categoria, nombre_categoria) VALUES
  (1, 'Escala A'),
  (2, 'Escala B'),
  (3, 'Escala C'),
  (4, 'Escala D'),
  (5, 'Escala E'),
  (6, 'Escala F');

INSERT INTO maeplantarifario (id_plan, denominacion, estado_activo) VALUES
  (1, 'Ingresantes 2026', TRUE);

INSERT INTO maeconceptopago (id_concepto, descripcion, tipo_calculo) VALUES
  (1, 'Pensión Regular Escala', 'MONTO_FIJO'),
  (2, 'Matrícula Especial por Crédito', 'POR_CREDITO');

-- ==========================================
-- 2. ACADEMIC INFRASTRUCTURE
-- ==========================================
INSERT INTO maeasignatura (cod_asignatura, nombre, creditos_teo, creditos_pra) VALUES
  (1, 'Base de Datos Intro', 3.00, 3.00),
  (2, 'Programación Intro', 4.00, 3.00),
  (101, 'Taller de Lectura y Redacción', 2.00, 2.00),
  (102, 'Matemática Básica', 3.00, 2.00),
  (103, 'Pensamiento Computacional', 2.00, 2.00),
  (104, 'Desarrollo Personal', 2.00, 0.00),
  (105, 'Metodología del Trabajo Universitario', 2.00, 2.00),
  (201, 'Cálculo I', 3.00, 2.00),
  (202, 'Física General', 3.00, 2.00),
  (203, 'Programación Orientada a Objetos', 2.00, 4.00),
  (204, 'Arquitectura del Computador', 2.00, 2.00),
  (205, 'Ética y Ciudadanía', 2.00, 0.00),
  (301, 'Cálculo II', 3.00, 2.00),
  (302, 'Estructuras de Datos', 2.00, 4.00),
  (303, 'Base de Datos I', 2.00, 4.00),
  (304, 'Estadística y Probabilidades', 3.00, 2.00),
  (305, 'Sistemas Operativos', 2.00, 2.00),
  (401, 'Ecuaciones Diferenciales', 3.00, 2.00),
  (402, 'Base de Datos II', 2.00, 4.00),
  (403, 'Ingeniería de Software I', 3.00, 2.00),
  (404, 'Redes y Comunicaciones I', 2.00, 4.00),
  (405, 'Investigación de Operaciones I', 3.00, 2.00);

-- ==========================================
-- 3. DEPENDENT DIMENSIONS
-- ==========================================
INSERT INTO maeescuelaprofesional (cod_ep, id_area, nombre_escuela) VALUES
  (1, 1, 'Ingeniería de Sistemas Demo'),
  (50, 1, 'Ingeniería de Sistemas');

INSERT INTO maeestudiante (cod_estudiante, cod_ep, cod_categoria, apellido_paterno, apellido_materno, nombres) VALUES
  (1, 1, 1, 'Perez', 'Lopez', 'Juan'),
  (2026001, 50, 2, 'Perez', 'Gomez', 'Juan Carlos'),
  (2026002, 50, 3, 'Andia', 'Saenz', 'Matias');

-- ==========================================
-- 4. CONFIGURATIONS
-- ==========================================
INSERT INTO trsmatriztarifaria (id_tarifa, id_semestre, id_plan, id_concepto, cod_ep, cod_categoria, monto, moneda) VALUES
  (1, 20261, 1, 1, 50, 1, 1605.00, 'PEN'),
  (2, 20261, 1, 1, 50, 2, 1485.00, 'PEN'),
  (3, 20261, 1, 1, 50, 3, 1365.00, 'PEN'),
  (4, 20261, 1, 1, 50, 4, 1245.00, 'PEN'),
  (5, 20261, 1, 1, 50, 5, 1125.00, 'PEN'),
  (6, 20261, 1, 1, 50, 6, 1005.00, 'PEN');

INSERT INTO cfgcalendariopagos (id_semestre, nro_cuota, fecha_vencimiento) VALUES
  (20261, 1, '2026-04-15'),
  (20261, 2, '2026-05-15'),
  (20261, 3, '2026-06-15'),
  (20261, 4, '2026-07-15');

-- ==========================================
-- 5. ACADEMIC OFFERING
-- ==========================================
INSERT INTO trsofertaacademica (id_oferta, cod_asignatura, id_semestre, id_sede, seccion, grupo) VALUES
  (1, 1, 1, 1, 'A', 'TEO-A'),
  (2, 2, 1, 1, 'A', 'TEO-A'),
  (1001, 101, 20261, 1, 'A', 'TEO-A'),
  (1002, 102, 20261, 1, 'A', 'TEO-A'),
  (1003, 103, 20261, 1, 'A', 'LAB-A'),
  (1004, 104, 20261, 1, 'A', 'TEO-A'),
  (1005, 105, 20261, 1, 'B', 'TEO-B'),
  (1006, 201, 20261, 1, 'A', 'TEO-A'),
  (1007, 202, 20261, 1, 'A', 'LAB-A'),
  (1008, 203, 20261, 1, 'A', 'LAB-A'),
  (1009, 203, 20261, 1, 'A', 'LAB-B'),
  (1010, 204, 20261, 1, 'A', 'TEO-A'),
  (1011, 205, 20261, 1, 'C', 'TEO-C'),
  (1012, 301, 20261, 1, 'A', 'TEO-A'),
  (1013, 302, 20261, 1, 'A', 'LAB-A'),
  (1014, 303, 20261, 1, 'A', 'LAB-A'),
  (1015, 304, 20261, 1, 'A', 'TEO-A'),
  (1016, 305, 20261, 1, 'A', 'LAB-A'),
  (1017, 401, 20261, 1, 'A', 'TEO-A'),
  (1018, 402, 20261, 1, 'A', 'LAB-A'),
  (1019, 403, 20261, 1, 'A', 'TEO-A'),
  (1020, 404, 20261, 1, 'A', 'LAB-A'),
  (1021, 405, 20261, 1, 'A', 'TEO-A');

INSERT INTO trsmatricula_cabecera (id_matricula, cod_estudiante, id_semestre, tipo_mat, semestre_base, total_creditos) VALUES
  (1, 2026001, 20261, 'REGULAR', 1, 11.00);

INSERT INTO trsmatricula_detalle (id_detalle, id_matricula, id_oferta, vez, convalidacion) VALUES
  (1, 1, 1001, 1, FALSE),
  (2, 1, 1002, 1, FALSE),
  (3, 1, 1004, 1, FALSE);
