import { Request, Response } from "express";
import { bookingService } from "./booking.service";

const createBooking = async (req: Request, res: Response) => {
  try {
    // Auth middleware theke req.user ashbe
    const user = req.user;

    if (!user || !user.id) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized! User ID not found.",
      });
    }

    // Body data ebong userId service-e pathano hocche
    const result = await bookingService.createBooking(req.body, user.id);

    return res.status(201).json({
      success: true,
      message: "Booking created successfully!",
      data: result,
    });
  } catch (error: any) {
    return res.status(500).json({
      success: false,
      message: error.message || "Failed to create booking",
    });
  }
};

export const bookingController = {
  createBooking,
};