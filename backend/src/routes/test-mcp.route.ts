import express from "express";
import { testMcbController } from "../controller/mcb.controller";

const mcpRouter = express.Router();

mcpRouter.get("/test-mcp", testMcbController);

export default mcpRouter;
