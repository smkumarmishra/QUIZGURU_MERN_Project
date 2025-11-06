import express from "express";
import cors from "cors";
import "dotenv/config";
import { connect } from "mongoose";
import { connectDB } from "./Config/db.js";

import userRouter from "./Routes/userRoutes.js";
import resultRouter from "./Routes/resultRoutes.js";

import path from "path";

const app = express();
const port = 4500;

const _dirname = path.resolve();

//middleware define

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// DB define here

connectDB();

// Routes Define Here-----------
app.use("/api/auth", userRouter);

app.use("/api/results", resultRouter);

app.use(express.static(path.join(_dirname, "/Frontend/dist")));
app.get("*"),
  (_,res) => {
    res.sendFile(path.resolve(_dirname, "Frontend", "dist", "index.html"));
  };

app.get("/", (req, res) => {
  res.send("API WORKING");
});

app.listen(port, () => {
  console.log(`Sever started on http://localhost:${port}`);
});
