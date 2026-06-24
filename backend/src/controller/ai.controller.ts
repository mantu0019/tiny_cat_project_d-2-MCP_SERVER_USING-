import { Request, Response } from "express";
import { generateAiResponse } from "../services/gemini.service";

export const aiResponse = async (req: Request, res: Response) => {
  const promt = req.body.promt;

  const result = await generateAiResponse(promt);

  res.status(201).json({
    success: true,
    message: "ai responsed",
    data: result,
  });
};
