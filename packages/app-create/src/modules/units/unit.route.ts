import { Router } from "express";
import { getUnitController } from "./unit.controller.js";

const router = Router();

router.get("/:id", getUnitController);

export default router;
