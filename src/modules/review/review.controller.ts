import { Request, Response } from "express";
import { reviewService } from "./review.service";

const createReview = async(req:Request,res:Response)=>{
    try {
        const review = await reviewService.createReview(req.body);
        res.status(201).json(review);
      } catch (error) {
        res.status(500).json({ error: 'Failed to create Review' });
      }
}
export const reviewController={
    createReview
}