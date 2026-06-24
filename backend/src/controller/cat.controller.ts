import { Request, Response } from "express";
import {
  createCatService,
  getAllService,
  getSingleCatService,
  recommendedService,
  searchCatService,
} from "../services/cat.service";

export const createCatController = async (req: Request, res: Response) => {
  const result = await createCatService(req.body);

  res.status(201).json({
    success: true,
    message: "create cat created ...",
    result,
  });
};

export const getAllController = async (req: Request, res: Response) => {
  const result = await getAllService();

  res.status(200).json({
    success: true,
    message: "all data fateched successfully",
    result,
  });
};

export const getSingleCatController = async (req: Request, res: Response) => {
   const   id = req.params.id as string;

  const result = await getSingleCatService(id);
  res.status(200).json({
    success: true,
    message: "get single cat fatched successfully",
    result,
  });
};

export const searchCatControlller = async (req: Request, res: Response) => {
 const q = req.query.q as string
  const result = await searchCatService(q);

  res.status(200).json({
    success: true,
    message: "searched finished....",
    result,
  });
};

export const recommendedController = async (req: Request, res: Response) => {
  const { kidsFriendly, apartmentFriendly } = req.body;

  const result = await recommendedService(kidsFriendly, apartmentFriendly);

  res.status(200).json({
    success: true,
    message: "recommended cat finded successfully",
    result,
  });
};
