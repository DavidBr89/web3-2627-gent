import { Router } from "express";

import * as AuthController from "./auth.controller.ts";

const router = Router();

router.post("/login", AuthController.login);

export default router;
