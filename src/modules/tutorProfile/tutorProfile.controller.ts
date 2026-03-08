import express, { Request, Response } from "express";
import { TutorProfileService } from "./tutorProfile.service";

const createTutorProfile = async(req:Request,res:Response)=>{
    try {
        const tutor = await TutorProfileService.createTutorProfile(req.body);
        res.status(201).json(tutor);
      } catch (error) {
        res.status(500).json({ error: 'Failed to create booking' });
      }
}
export const tutorProfileController={
    createTutorProfile
}