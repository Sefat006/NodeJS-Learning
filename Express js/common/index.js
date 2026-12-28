// const express = require("express");

import express from "express";

const app = express();

app.get("/about", (req, res) =>{
    res.send("<h1>This is About Page</h1>")
});

app.listen(3200);