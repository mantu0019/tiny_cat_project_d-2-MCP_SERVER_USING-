import express from "express";
import { aiRecommendController } from "../controller/ai.recommend";

const aiRecommenedRouter = express.Router();

aiRecommenedRouter.post("/recommendedByAi",aiRecommendController);

export default aiRecommenedRouter;
