import { Request, Response } from "express";
import { getMcpServer } from "../services/test-mcb-service";
import { generateAiResponse } from "../services/gemini.service";

export const testMcbController = async (req: Request, res: Response) => {
  const client = await getMcpServer();

  const tool = await client.listTools();
  const result = await client.callTool({
    name: "recommend_cat",
    arguments: {
      apartmentFriendly: true,
      kidFriendly: true,
    },
  });

  if (Array.isArray(result.content)) {
    const catData = result.content[0].text;

    const promt = `available cats
       ${catData} 
       recommend best cats from data`;

    const aiResult = await generateAiResponse(promt);

    return res.json({
      success: true,
      message: "everything is fine",
      data:aiResult,
    });
  }
};
