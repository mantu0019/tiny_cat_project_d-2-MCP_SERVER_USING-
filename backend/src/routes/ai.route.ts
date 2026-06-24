import express from "express";
import { aiResponse } from "../controller/ai.controller";

const aiRouter = express.Router();

aiRouter.post("/response",aiResponse);

export default aiRouter;
