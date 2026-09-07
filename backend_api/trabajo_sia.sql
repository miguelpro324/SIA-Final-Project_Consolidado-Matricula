--
-- PostgreSQL database dump
--

\restrict 6CmcDYPrERY7odkjc9RqbdOdR06OlZ06BktFX1O570HoenxsM22q4mtseE6kUkG

-- Dumped from database version 18.4
-- Dumped by pg_dump version 18.4

-- Started on 2026-06-13 22:53:46

SET statement_timeout = 0;
SET lock_timeout = 0;
SET idle_in_transaction_session_timeout = 0;
SET transaction_timeout = 0;
SET client_encoding = 'UTF8';
SET standard_conforming_strings = on;
SELECT pg_catalog.set_config('search_path', '', false);
SET check_function_bodies = false;
SET xmloption = content;
SET client_min_messages = warning;
SET row_security = off;

--
-- TOC entry 236 (class 1255 OID 16963)
-- Name: fn_asignar_fecha_vencimiento(); Type: FUNCTION; Schema: public; Owner: postgres
--

CREATE FUNCTION public.fn_asignar_fecha_vencimiento() RETURNS trigger
    LANGUAGE plpgsql
    AS $$
BEGIN
    IF NEW.fecha_vencimiento IS NULL THEN
        SELECT c.fecha_vencimiento
        INTO NEW.fecha_vencimiento
        FROM cfgCalendarioPagos c
        WHERE c.id_semestre = NEW.id_semestre
          AND c.nro_cuota = NEW.nro_cuota;
    END IF;

    IF NEW.fecha_vencimiento IS NULL THEN
        NEW.fecha_vencimiento := CURRENT_DATE;
    END IF;

    RETURN NEW;
END;
$$;


ALTER FUNCTION public.fn_asignar_fecha_vencimiento() OWNER TO postgres;

--
-- TOC entry 235 (class 1255 OID 16961)
-- Name: fn_generar_apellidos_nombres(); Type: FUNCTION; Schema: public; Owner: postgres
--

CREATE FUNCTION public.fn_generar_apellidos_nombres() RETURNS trigger
    LANGUAGE plpgsql
    AS $$
BEGIN
    IF NEW.apellidos_nombres IS NULL THEN
        NEW.apellidos_nombres :=
            CONCAT_WS(' ', NEW.apellido_paterno, NEW.apellido_materno)
            || ', ' ||
            COALESCE(NEW.nombres, '');
    END IF;

    RETURN NEW;
END;
$$;


ALTER FUNCTION public.fn_generar_apellidos_nombres() OWNER TO postgres;

SET default_tablespace = '';

SET default_table_access_method = heap;

--
-- TOC entry 234 (class 1259 OID 16859)
-- Name: cfgcalendariopagos; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.cfgcalendariopagos (
    id_semestre integer NOT NULL,
    nro_cuota integer NOT NULL,
    fecha_vencimiento date NOT NULL
);


ALTER TABLE public.cfgcalendariopagos OWNER TO postgres;

--
-- TOC entry 230 (class 1259 OID 16823)
-- Name: maeareaacademica; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.maeareaacademica (
    id_area integer NOT NULL,
    nombre_area character varying(255) NOT NULL
);


ALTER TABLE public.maeareaacademica OWNER TO postgres;

--
-- TOC entry 223 (class 1259 OID 16688)
-- Name: maeasignatura; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.maeasignatura (
    cod_asignatura integer NOT NULL,
    nombre character varying(255) NOT NULL,
    creditos_teo numeric(4,2) NOT NULL,
    creditos_pra numeric(4,2) NOT NULL
);


ALTER TABLE public.maeasignatura OWNER TO postgres;

--
-- TOC entry 220 (class 1259 OID 16667)
-- Name: maecategoria; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.maecategoria (
    cod_categoria integer NOT NULL,
    nombre_categoria character varying(255) NOT NULL
);


ALTER TABLE public.maecategoria OWNER TO postgres;

--
-- TOC entry 232 (class 1259 OID 16838)
-- Name: maeconceptopago; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.maeconceptopago (
    id_concepto integer NOT NULL,
    descripcion character varying(255) NOT NULL,
    tipo_calculo character varying(50) NOT NULL
);


ALTER TABLE public.maeconceptopago OWNER TO postgres;

--
-- TOC entry 219 (class 1259 OID 16660)
-- Name: maeescuelaprofesional; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.maeescuelaprofesional (
    cod_ep integer NOT NULL,
    nombre_escuela character varying(255) NOT NULL,
    id_area integer
);


ALTER TABLE public.maeescuelaprofesional OWNER TO postgres;

--
-- TOC entry 224 (class 1259 OID 16697)
-- Name: maeestudiante; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.maeestudiante (
    cod_estudiante integer NOT NULL,
    cod_ep integer NOT NULL,
    cod_categoria integer NOT NULL,
    apellidos_nombres character varying(255),
    apellido_paterno character varying(100),
    apellido_materno character varying(100),
    nombres character varying(150)
);


ALTER TABLE public.maeestudiante OWNER TO postgres;

--
-- TOC entry 231 (class 1259 OID 16830)
-- Name: maeplantarifario; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.maeplantarifario (
    id_plan integer NOT NULL,
    denominacion character varying(255) NOT NULL,
    estado_activo boolean NOT NULL
);


ALTER TABLE public.maeplantarifario OWNER TO postgres;

--
-- TOC entry 222 (class 1259 OID 16681)
-- Name: maesede; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.maesede (
    id_sede integer NOT NULL,
    nombre_sede character varying(255) NOT NULL
);


ALTER TABLE public.maesede OWNER TO postgres;

--
-- TOC entry 221 (class 1259 OID 16674)
-- Name: maesemestre; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.maesemestre (
    id_semestre integer NOT NULL,
    denominacion character varying(100) NOT NULL
);


ALTER TABLE public.maesemestre OWNER TO postgres;

--
-- TOC entry 227 (class 1259 OID 16760)
-- Name: trsmatricula_cabecera; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.trsmatricula_cabecera (
    id_matricula integer NOT NULL,
    cod_estudiante integer NOT NULL,
    id_semestre integer NOT NULL,
    tipo_mat character varying(50) NOT NULL,
    semestre_base integer NOT NULL,
    total_creditos numeric(5,2) DEFAULT 13.00 NOT NULL
);


ALTER TABLE public.trsmatricula_cabecera OWNER TO postgres;

--
-- TOC entry 228 (class 1259 OID 16781)
-- Name: trsmatricula_detalle; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.trsmatricula_detalle (
    id_detalle integer NOT NULL,
    id_matricula integer NOT NULL,
    id_oferta integer NOT NULL,
    vez integer DEFAULT 1 NOT NULL,
    convalidacion boolean NOT NULL
);


ALTER TABLE public.trsmatricula_detalle OWNER TO postgres;

--
-- TOC entry 233 (class 1259 OID 16846)
-- Name: trsmatriztarifaria; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.trsmatriztarifaria (
    id_tarifa integer NOT NULL,
    id_semestre integer NOT NULL,
    id_plan integer NOT NULL,
    id_concepto integer NOT NULL,
    cod_ep integer NOT NULL,
    cod_categoria integer NOT NULL,
    monto numeric(10,2) NOT NULL,
    moneda character varying(10) NOT NULL
);


ALTER TABLE public.trsmatriztarifaria OWNER TO postgres;

--
-- TOC entry 229 (class 1259 OID 16801)
-- Name: trsobligacionfinanciera; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.trsobligacionfinanciera (
    id_obligacion integer NOT NULL,
    cod_estudiante integer NOT NULL,
    id_semestre integer NOT NULL,
    nro_cuota integer NOT NULL,
    fecha_vencimiento date NOT NULL,
    monto_mora numeric(10,2) NOT NULL,
    estado_pago character varying(50) NOT NULL
);


ALTER TABLE public.trsobligacionfinanciera OWNER TO postgres;

--
-- TOC entry 226 (class 1259 OID 16734)
-- Name: trsofertaacademica; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.trsofertaacademica (
    id_oferta integer NOT NULL,
    cod_asignatura integer NOT NULL,
    id_semestre integer NOT NULL,
    id_sede integer NOT NULL,
    seccion character varying(50) NOT NULL,
    grupo character varying(50) NOT NULL
);


ALTER TABLE public.trsofertaacademica OWNER TO postgres;

--
-- TOC entry 225 (class 1259 OID 16716)
-- Name: trstarifario; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.trstarifario (
    cod_categoria integer NOT NULL,
    id_semestre integer NOT NULL,
    precio_cuota numeric(10,2) NOT NULL
);


ALTER TABLE public.trstarifario OWNER TO postgres;

--
-- TOC entry 4950 (class 2606 OID 16866)
-- Name: cfgcalendariopagos cfgcalendariopagos_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.cfgcalendariopagos
    ADD CONSTRAINT cfgcalendariopagos_pkey PRIMARY KEY (id_semestre, nro_cuota);


--
-- TOC entry 4942 (class 2606 OID 16829)
-- Name: maeareaacademica maeareaacademica_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.maeareaacademica
    ADD CONSTRAINT maeareaacademica_pkey PRIMARY KEY (id_area);


--
-- TOC entry 4928 (class 2606 OID 16696)
-- Name: maeasignatura maeasignatura_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.maeasignatura
    ADD CONSTRAINT maeasignatura_pkey PRIMARY KEY (cod_asignatura);


--
-- TOC entry 4922 (class 2606 OID 16673)
-- Name: maecategoria maecategoria_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.maecategoria
    ADD CONSTRAINT maecategoria_pkey PRIMARY KEY (cod_categoria);


--
-- TOC entry 4946 (class 2606 OID 16845)
-- Name: maeconceptopago maeconceptopago_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.maeconceptopago
    ADD CONSTRAINT maeconceptopago_pkey PRIMARY KEY (id_concepto);


--
-- TOC entry 4920 (class 2606 OID 16666)
-- Name: maeescuelaprofesional maeescuelaprofesional_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.maeescuelaprofesional
    ADD CONSTRAINT maeescuelaprofesional_pkey PRIMARY KEY (cod_ep);


--
-- TOC entry 4930 (class 2606 OID 16705)
-- Name: maeestudiante maeestudiante_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.maeestudiante
    ADD CONSTRAINT maeestudiante_pkey PRIMARY KEY (cod_estudiante);


--
-- TOC entry 4944 (class 2606 OID 16837)
-- Name: maeplantarifario maeplantarifario_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.maeplantarifario
    ADD CONSTRAINT maeplantarifario_pkey PRIMARY KEY (id_plan);


--
-- TOC entry 4926 (class 2606 OID 16687)
-- Name: maesede maesede_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.maesede
    ADD CONSTRAINT maesede_pkey PRIMARY KEY (id_sede);


--
-- TOC entry 4924 (class 2606 OID 16680)
-- Name: maesemestre maesemestre_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.maesemestre
    ADD CONSTRAINT maesemestre_pkey PRIMARY KEY (id_semestre);


--
-- TOC entry 4936 (class 2606 OID 16770)
-- Name: trsmatricula_cabecera trsmatricula_cabecera_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.trsmatricula_cabecera
    ADD CONSTRAINT trsmatricula_cabecera_pkey PRIMARY KEY (id_matricula);


--
-- TOC entry 4938 (class 2606 OID 16790)
-- Name: trsmatricula_detalle trsmatricula_detalle_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.trsmatricula_detalle
    ADD CONSTRAINT trsmatricula_detalle_pkey PRIMARY KEY (id_detalle);


--
-- TOC entry 4948 (class 2606 OID 16858)
-- Name: trsmatriztarifaria trsmatriztarifaria_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.trsmatriztarifaria
    ADD CONSTRAINT trsmatriztarifaria_pkey PRIMARY KEY (id_tarifa);


--
-- TOC entry 4940 (class 2606 OID 16812)
-- Name: trsobligacionfinanciera trsobligacionfinanciera_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.trsobligacionfinanciera
    ADD CONSTRAINT trsobligacionfinanciera_pkey PRIMARY KEY (id_obligacion);


--
-- TOC entry 4934 (class 2606 OID 16744)
-- Name: trsofertaacademica trsofertaacademica_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.trsofertaacademica
    ADD CONSTRAINT trsofertaacademica_pkey PRIMARY KEY (id_oferta);


--
-- TOC entry 4932 (class 2606 OID 16723)
-- Name: trstarifario trstarifario_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.trstarifario
    ADD CONSTRAINT trstarifario_pkey PRIMARY KEY (cod_categoria, id_semestre);


--
-- TOC entry 4983 (class 2620 OID 16968)
-- Name: trsobligacionfinanciera trg_asignar_fecha_vencimiento; Type: TRIGGER; Schema: public; Owner: postgres
--

CREATE TRIGGER trg_asignar_fecha_vencimiento BEFORE INSERT OR UPDATE ON public.trsobligacionfinanciera FOR EACH ROW EXECUTE FUNCTION public.fn_asignar_fecha_vencimiento();


--
-- TOC entry 4982 (class 2620 OID 16967)
-- Name: maeestudiante trg_generar_apellidos_nombres; Type: TRIGGER; Schema: public; Owner: postgres
--

CREATE TRIGGER trg_generar_apellidos_nombres BEFORE INSERT OR UPDATE ON public.maeestudiante FOR EACH ROW EXECUTE FUNCTION public.fn_generar_apellidos_nombres();


--
-- TOC entry 4981 (class 2606 OID 16911)
-- Name: cfgcalendariopagos fk_calendario_semestre; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.cfgcalendariopagos
    ADD CONSTRAINT fk_calendario_semestre FOREIGN KEY (id_semestre) REFERENCES public.maesemestre(id_semestre);


--
-- TOC entry 4968 (class 2606 OID 16941)
-- Name: trsmatricula_detalle fk_detalle_matricula; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.trsmatricula_detalle
    ADD CONSTRAINT fk_detalle_matricula FOREIGN KEY (id_matricula) REFERENCES public.trsmatricula_cabecera(id_matricula);


--
-- TOC entry 4969 (class 2606 OID 16946)
-- Name: trsmatricula_detalle fk_detalle_oferta; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.trsmatricula_detalle
    ADD CONSTRAINT fk_detalle_oferta FOREIGN KEY (id_oferta) REFERENCES public.trsofertaacademica(id_oferta);


--
-- TOC entry 4951 (class 2606 OID 16871)
-- Name: maeescuelaprofesional fk_escuela_area; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.maeescuelaprofesional
    ADD CONSTRAINT fk_escuela_area FOREIGN KEY (id_area) REFERENCES public.maeareaacademica(id_area);


--
-- TOC entry 4952 (class 2606 OID 16881)
-- Name: maeestudiante fk_estudiante_categoria; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.maeestudiante
    ADD CONSTRAINT fk_estudiante_categoria FOREIGN KEY (cod_categoria) REFERENCES public.maecategoria(cod_categoria);


--
-- TOC entry 4953 (class 2606 OID 16876)
-- Name: maeestudiante fk_estudiante_escuela; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.maeestudiante
    ADD CONSTRAINT fk_estudiante_escuela FOREIGN KEY (cod_ep) REFERENCES public.maeescuelaprofesional(cod_ep);


--
-- TOC entry 4964 (class 2606 OID 16931)
-- Name: trsmatricula_cabecera fk_matricula_estudiante; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.trsmatricula_cabecera
    ADD CONSTRAINT fk_matricula_estudiante FOREIGN KEY (cod_estudiante) REFERENCES public.maeestudiante(cod_estudiante);


--
-- TOC entry 4965 (class 2606 OID 16936)
-- Name: trsmatricula_cabecera fk_matricula_semestre; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.trsmatricula_cabecera
    ADD CONSTRAINT fk_matricula_semestre FOREIGN KEY (id_semestre) REFERENCES public.maesemestre(id_semestre);


--
-- TOC entry 4976 (class 2606 OID 16906)
-- Name: trsmatriztarifaria fk_matriz_categoria; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.trsmatriztarifaria
    ADD CONSTRAINT fk_matriz_categoria FOREIGN KEY (cod_categoria) REFERENCES public.maecategoria(cod_categoria);


--
-- TOC entry 4977 (class 2606 OID 16896)
-- Name: trsmatriztarifaria fk_matriz_concepto; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.trsmatriztarifaria
    ADD CONSTRAINT fk_matriz_concepto FOREIGN KEY (id_concepto) REFERENCES public.maeconceptopago(id_concepto);


--
-- TOC entry 4978 (class 2606 OID 16901)
-- Name: trsmatriztarifaria fk_matriz_escuela; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.trsmatriztarifaria
    ADD CONSTRAINT fk_matriz_escuela FOREIGN KEY (cod_ep) REFERENCES public.maeescuelaprofesional(cod_ep);


--
-- TOC entry 4979 (class 2606 OID 16891)
-- Name: trsmatriztarifaria fk_matriz_plan; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.trsmatriztarifaria
    ADD CONSTRAINT fk_matriz_plan FOREIGN KEY (id_plan) REFERENCES public.maeplantarifario(id_plan);


--
-- TOC entry 4980 (class 2606 OID 16886)
-- Name: trsmatriztarifaria fk_matriz_semestre; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.trsmatriztarifaria
    ADD CONSTRAINT fk_matriz_semestre FOREIGN KEY (id_semestre) REFERENCES public.maesemestre(id_semestre);


--
-- TOC entry 4972 (class 2606 OID 16951)
-- Name: trsobligacionfinanciera fk_obligacion_estudiante; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.trsobligacionfinanciera
    ADD CONSTRAINT fk_obligacion_estudiante FOREIGN KEY (cod_estudiante) REFERENCES public.maeestudiante(cod_estudiante);


--
-- TOC entry 4973 (class 2606 OID 16956)
-- Name: trsobligacionfinanciera fk_obligacion_semestre; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.trsobligacionfinanciera
    ADD CONSTRAINT fk_obligacion_semestre FOREIGN KEY (id_semestre) REFERENCES public.maesemestre(id_semestre);


--
-- TOC entry 4958 (class 2606 OID 16916)
-- Name: trsofertaacademica fk_oferta_asignatura; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.trsofertaacademica
    ADD CONSTRAINT fk_oferta_asignatura FOREIGN KEY (cod_asignatura) REFERENCES public.maeasignatura(cod_asignatura);


--
-- TOC entry 4959 (class 2606 OID 16926)
-- Name: trsofertaacademica fk_oferta_sede; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.trsofertaacademica
    ADD CONSTRAINT fk_oferta_sede FOREIGN KEY (id_sede) REFERENCES public.maesede(id_sede);


--
-- TOC entry 4960 (class 2606 OID 16921)
-- Name: trsofertaacademica fk_oferta_semestre; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.trsofertaacademica
    ADD CONSTRAINT fk_oferta_semestre FOREIGN KEY (id_semestre) REFERENCES public.maesemestre(id_semestre);


--
-- TOC entry 4954 (class 2606 OID 16711)
-- Name: maeestudiante maeestudiante_cod_categoria_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.maeestudiante
    ADD CONSTRAINT maeestudiante_cod_categoria_fkey FOREIGN KEY (cod_categoria) REFERENCES public.maecategoria(cod_categoria);


--
-- TOC entry 4955 (class 2606 OID 16706)
-- Name: maeestudiante maeestudiante_cod_ep_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.maeestudiante
    ADD CONSTRAINT maeestudiante_cod_ep_fkey FOREIGN KEY (cod_ep) REFERENCES public.maeescuelaprofesional(cod_ep);


--
-- TOC entry 4966 (class 2606 OID 16771)
-- Name: trsmatricula_cabecera trsmatricula_cabecera_cod_estudiante_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.trsmatricula_cabecera
    ADD CONSTRAINT trsmatricula_cabecera_cod_estudiante_fkey FOREIGN KEY (cod_estudiante) REFERENCES public.maeestudiante(cod_estudiante);


--
-- TOC entry 4967 (class 2606 OID 16776)
-- Name: trsmatricula_cabecera trsmatricula_cabecera_id_semestre_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.trsmatricula_cabecera
    ADD CONSTRAINT trsmatricula_cabecera_id_semestre_fkey FOREIGN KEY (id_semestre) REFERENCES public.maesemestre(id_semestre);


--
-- TOC entry 4970 (class 2606 OID 16791)
-- Name: trsmatricula_detalle trsmatricula_detalle_id_matricula_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.trsmatricula_detalle
    ADD CONSTRAINT trsmatricula_detalle_id_matricula_fkey FOREIGN KEY (id_matricula) REFERENCES public.trsmatricula_cabecera(id_matricula);


--
-- TOC entry 4971 (class 2606 OID 16796)
-- Name: trsmatricula_detalle trsmatricula_detalle_id_oferta_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.trsmatricula_detalle
    ADD CONSTRAINT trsmatricula_detalle_id_oferta_fkey FOREIGN KEY (id_oferta) REFERENCES public.trsofertaacademica(id_oferta);


--
-- TOC entry 4974 (class 2606 OID 16813)
-- Name: trsobligacionfinanciera trsobligacionfinanciera_cod_estudiante_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.trsobligacionfinanciera
    ADD CONSTRAINT trsobligacionfinanciera_cod_estudiante_fkey FOREIGN KEY (cod_estudiante) REFERENCES public.maeestudiante(cod_estudiante);


--
-- TOC entry 4975 (class 2606 OID 16818)
-- Name: trsobligacionfinanciera trsobligacionfinanciera_id_semestre_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.trsobligacionfinanciera
    ADD CONSTRAINT trsobligacionfinanciera_id_semestre_fkey FOREIGN KEY (id_semestre) REFERENCES public.maesemestre(id_semestre);


--
-- TOC entry 4961 (class 2606 OID 16745)
-- Name: trsofertaacademica trsofertaacademica_cod_asignatura_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.trsofertaacademica
    ADD CONSTRAINT trsofertaacademica_cod_asignatura_fkey FOREIGN KEY (cod_asignatura) REFERENCES public.maeasignatura(cod_asignatura);


--
-- TOC entry 4962 (class 2606 OID 16755)
-- Name: trsofertaacademica trsofertaacademica_id_sede_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.trsofertaacademica
    ADD CONSTRAINT trsofertaacademica_id_sede_fkey FOREIGN KEY (id_sede) REFERENCES public.maesede(id_sede);


--
-- TOC entry 4963 (class 2606 OID 16750)
-- Name: trsofertaacademica trsofertaacademica_id_semestre_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.trsofertaacademica
    ADD CONSTRAINT trsofertaacademica_id_semestre_fkey FOREIGN KEY (id_semestre) REFERENCES public.maesemestre(id_semestre);


--
-- TOC entry 4956 (class 2606 OID 16724)
-- Name: trstarifario trstarifario_cod_categoria_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.trstarifario
    ADD CONSTRAINT trstarifario_cod_categoria_fkey FOREIGN KEY (cod_categoria) REFERENCES public.maecategoria(cod_categoria);


--
-- TOC entry 4957 (class 2606 OID 16729)
-- Name: trstarifario trstarifario_id_semestre_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.trstarifario
    ADD CONSTRAINT trstarifario_id_semestre_fkey FOREIGN KEY (id_semestre) REFERENCES public.maesemestre(id_semestre);


-- Completed on 2026-06-13 22:53:46

--
-- PostgreSQL database dump complete
--

\unrestrict 6CmcDYPrERY7odkjc9RqbdOdR06OlZ06BktFX1O570HoenxsM22q4mtseE6kUkG

