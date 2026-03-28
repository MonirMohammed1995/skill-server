
import { Booking } from "../../../generated/prisma/client";
import { prisma } from "../../lib/prisma";

const createBooking = async (
  data: Omit<Booking, "id"|"createdAt"|"updatedAt">,
    userId: string
) => {
  // Prisma create call-e userId explicitly add kora holo
  const result = await prisma.booking.create({
    data: {
      ...data,
        // userId: userId, // Ensure userId is included in the data
    },
  });
  return result;
};

export const bookingService = {
  createBooking,
};