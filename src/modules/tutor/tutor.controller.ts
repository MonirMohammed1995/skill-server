import { Request, Response } from "express";
import { tutorService } from "./tutor.service";

const createTutor = async(req:Request,res:Response)=>{
    try {
        const tutor = await tutorService.createTutor(req.body);
        res.status(201).json(tutor);
      } catch (error) {
        res.status(500).json({ error: 'Failed to create booking' });
      }
}
export const tutorController={
    createTutor
}