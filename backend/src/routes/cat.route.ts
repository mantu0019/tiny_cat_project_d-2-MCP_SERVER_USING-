import express from "express";
import {
  createCatController,
  getAllController,
  getSingleCatController,
  recommendedController,
  searchCatControlller,
} from "../controller/cat.controller";
const catRouter = express.Router();

catRouter.post("/create", createCatController);
catRouter.get("/search/all", searchCatControlller);
catRouter.get("/", getAllController);
catRouter.get("/:id/", getSingleCatController);
catRouter.post("/recommended", recommendedController);

export default catRouter;
