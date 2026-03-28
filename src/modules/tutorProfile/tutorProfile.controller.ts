import { Request, Response } from "express";
import { TutorProfileService } from "./tutorProfile.service";

const createTutorProfile = async (req: Request, res: Response) => {
  try {
    const user = req.user;

    if (!user || !user.id) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized! User ID not found.",
      });
    }

    // Service-e body data ebong userId pathano holo
    const result = await TutorProfileService.createTutorProfile(req.body, user.id);

    return res.status(201).json({
      success: true,
      message: "Tutor profile created successfully!",
      data: result,
    });
  } catch (error: any) {
    return res.status(500).json({
      success: false,
      message: error.message || "Failed to create tutor profile",
    });
  }
};

export const tutorProfileController = {
  createTutorProfile
};