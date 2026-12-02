// const express = require("express");

import express from "express";

const app = express();

// Code

app.get("/", (request, response) => {
  response.sendStatus(204);
});

export default app;

// module.exports = app;
