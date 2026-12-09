import type { RequestHandler } from "express";

import * as EventService from "./event.service.ts";

export const getAll: RequestHandler = async (req, res) => {
  try {
    const events = await EventService.getAll();
    res.status(200).json(events);
  } catch (error) {
    res.status(500).json({ msg: "Internal server error" });
  }
};
