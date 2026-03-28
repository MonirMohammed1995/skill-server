import { Request, Response } from "express";
import { reviewService } from "./review.service";

const createReview = async (req: Request, res: Response) => {
  try {
    const user = req.user;

    if (!user || !user.id) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized! User ID missing.",
      });
    }

    // Body theke review info ebong auth theke user.id service-e pathano hocche
    const result = await reviewService.createReview(req.body, user.id);

    return res.status(201).json({
      success: true,
      message: "Review submitted successfully!",
      data: result,
    });
  } catch (error: any) {
    return res.status(500).json({
      success: false,
      message: error.message || "Failed to create Review",
    });
  }
};

export const reviewController = {
  createReview,
};