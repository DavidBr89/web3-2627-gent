import type { RequestHandler } from "express";

import * as AuthService from "./auth.service.ts";
import type { LoginCredentials } from "./auth.types.ts";

export const login: RequestHandler = (req, res) => {
  const inputData: LoginCredentials = req.body;

  try {
    AuthService.login(inputData);
  } catch (error) {}
};
