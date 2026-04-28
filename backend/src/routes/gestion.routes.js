"use strict";
import { Router } from "express";
import { tomarAsistencia, crearAsignacion, marcarDevolucion } from "../controllers/gestion.controller.js";
import { authenticateJwt } from "../middlewares/authentication.middleware.js";
import { isAdminOrJefeCuadrilla } from "../middlewares/authorization.middleware.js";

const router = Router();
router.use(authenticateJwt);
router.use(isAdminOrJefeCuadrilla);

router.post("/asistencia", tomarAsistencia);
router.post("/herramientas/entrega", crearAsignacion);
router.patch("/herramientas/devolucion/:id", marcarDevolucion);

export default router;