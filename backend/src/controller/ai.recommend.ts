import { Request, Response } from "express";
import { aiRecommendService } from "../services/ai.recommend";
 
export const aiRecommendController = async (req: Request, res: Response) => {
  const { kidFriendly, apartmentFriendly } = req.body;

  const result = await aiRecommendService(kidFriendly, apartmentFriendly);

  res.status(201).json({
    success: true,
    count:result?.length || 0,
    message: "ai responsed",
    
    data: result,

  });
};
