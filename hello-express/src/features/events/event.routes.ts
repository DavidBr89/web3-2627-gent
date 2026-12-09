import { Router } from "express";
import { getAll } from "./event.controller.ts";

const router = Router();

router.get("/", getAll);

export default router;
