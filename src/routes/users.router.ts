import express from "express";
import * as user from "../controller/users.controller";

export const router = express.Router();

router.post("/register", user.register);