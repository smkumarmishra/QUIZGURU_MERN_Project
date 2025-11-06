import express from "express";
import { register } from "../controller/userController.js";
import { login } from "../controller/userController.js";


const userRouter = express.Router();

userRouter.post("/register", register);
userRouter.post("/login", login);

export default userRouter;
