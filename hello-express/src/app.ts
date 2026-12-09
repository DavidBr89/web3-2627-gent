// const express = require("express");

import express from "express";
import cors from "cors";
import eventsRouter from "./features/events/event.routes.ts";
import authRouter from "./features/auth/auth.routes.ts";

const app = express();

// Code

// app.get("/", (request, response) => {
//   response.sendStatus(204);
// });

app.use("/api/events", eventsRouter);
app.use("/auth", authRouter);

app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  }),
);

export default app;

// module.exports = app;
