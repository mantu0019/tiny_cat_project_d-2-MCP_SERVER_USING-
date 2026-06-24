import express, { type Request, type Response } from "express";
import catRouter from "./routes/cat.route";
import aiRouter from "./routes/ai.route";
import aiRecommenedRouter from "./routes/aiRecommend.route";

const app = express();

app.use(express.json());



app.get("/", (req: Request, res: Response) => {
  res.status(200).json({
    success: true,
    message: "datafatched successfully",
    data: {
      name: "mantu kumar",
      age: "21",
    },
  });
});


app.use("/api/cats", catRouter);
app.use("/api/ai",aiRouter)
app.use("/api/recommend",aiRecommenedRouter) 
 


export default app;

