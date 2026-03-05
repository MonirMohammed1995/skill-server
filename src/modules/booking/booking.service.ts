import { Booking } from "../../../generated/prisma/client";
import { prisma } from "../../lib/prisma";

const createBooking = async(data: Omit<Booking, 'id'|"createdAt">)=>{
    const result = await prisma.booking.create({
        data
    });
    return result;
}
export const bookingService = {
    createBooking
}